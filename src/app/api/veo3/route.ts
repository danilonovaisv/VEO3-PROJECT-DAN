import { NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'

// Structure of Scene in Payload
interface Scene {
  id: number
  prompt: string
  duration_seconds: number
}

interface Veo3Payload {
  veo3_config: {
    aspect_ratio: string
    resolution: string
    lighting: string
    camera_motion: string
    scenes: Scene[]
  }
}

// Supabase Connection details
const SUPABASE_URL = 'https://dpejskjpghoozbpfxkpf.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRwZWpza2pwZ2hvb3picGZ4a3BmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA4NDI1MDcsImV4cCI6MjA4NjQxODUwN30.JAmtNNp7XQFezMnE9KpeXPpKPK5t3F09oQ5pvE2maUA'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// Helper to check if a local image exists for the scene
function getLocalAnchorForScene(sceneId: number): string | null {
  const baseDir = process.cwd()
  
  // Specific mappings from files in image/
  const mappings: { [key: number]: string } = {
    1: 'vina.png',
    2: 'vine2.png',
    3: 'vina3.jpg',
    4: 'vine4.png',
    5: 'vine5.png',
  }

  const filename = mappings[sceneId] || 'vina.png'
  const fullPath = path.join(baseDir, 'image', filename)

  if (fs.existsSync(fullPath)) {
    return fullPath
  }
  return null
}

export async function POST(request: NextRequest) {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      const send = (data: any) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`))
      }

      try {
        const body: any = await request.json()

        // 1. Validation
        send({ step: 'validate', status: 'in_progress', message: 'Validando estrutura do roteiro (JSON)...' })
        
        let scenes: Scene[] = []
        let aspect_ratio = '9:16'

        if (body.veo3_config && body.veo3_config.scenes) {
          scenes = body.veo3_config.scenes
          aspect_ratio = body.veo3_config.aspect_ratio || '9:16'
        } else if (body.scenes && Array.isArray(body.scenes)) {
          scenes = body.scenes.map((s: any) => ({
            id: s.scene || s.id,
            prompt: s.prompt,
            duration_seconds: s.duration_seconds || 4
          }))
          if (body.project && body.project.format) {
            aspect_ratio = body.project.format.includes('9:16') ? '9:16' : '16:9'
          }
        }

        if (scenes.length === 0) {
          send({ step: 'validate', status: 'failed', message: 'Configuração veo3_config ou scenes ausente.' })
          controller.close()
          return
        }

        if (aspect_ratio !== '9:16') {
          send({ step: 'validate', status: 'failed', message: 'Aspect ratio deve ser 9:16 para Instagram Reels.' })
          controller.close()
          return
        }
        send({ step: 'validate', status: 'completed', message: 'Roteiro validado com sucesso!' })

        // 2. Secret Verification
        const apiKey = process.env.EACHLABS_API_KEY || process.env.VEO_API_KEY
        const isDryRun = !apiKey || apiKey === 'YOUR_VEO_API_KEY_HERE' || apiKey === ''

        if (isDryRun) {
          send({ step: 'auth', status: 'completed', message: 'API Key não configurada. Executando em MODO SIMULAÇÃO (Dry Run)...' })
        } else {
          send({ step: 'auth', status: 'completed', message: 'Conexão com API Eachlabs autenticada.' })
        }

        const generatedReels: any[] = []

        // Iterate through scenes
        for (const scene of scenes) {
          send({ step: 'scene_start', status: 'in_progress', scene: scene.id, message: `Iniciando orquestração da Cena #${scene.id}...` })

          // Check visual anchor frame
          const localAnchor = getLocalAnchorForScene(scene.id)
          let publicImageUrl: string | null = null

          if (localAnchor) {
            const basename = path.basename(localAnchor)
            send({ step: 'anchor_detection', status: 'in_progress', scene: scene.id, message: `Âncora visual local localizada: image/${basename}` })

            if (!isDryRun) {
              // Upload to Supabase Storage bucket 'HIGGSFIELD'
              try {
                send({ step: 'anchor_upload', status: 'in_progress', scene: scene.id, message: `Enviando âncora visual para o bucket HIGGSFIELD...` })
                const fileBuffer = await fs.promises.readFile(localAnchor)
                const storagePath = `anchors/scene_${scene.id}_${basename}`
                
                const { error: uploadError } = await supabase.storage
                  .from('HIGGSFIELD')
                  .upload(storagePath, fileBuffer, {
                    contentType: basename.endsWith('.jpg') ? 'image/jpeg' : 'image/png',
                    upsert: true
                  })

                if (uploadError) throw uploadError

                const { data: urlData } = supabase.storage
                  .from('HIGGSFIELD')
                  .getPublicUrl(storagePath)

                publicImageUrl = urlData.publicUrl
                send({ step: 'anchor_upload', status: 'completed', scene: scene.id, message: `Upload concluído. URL Pública: ${publicImageUrl}` })
              } catch (err: any) {
                send({ step: 'anchor_upload', status: 'failed', scene: scene.id, message: `Falha no upload do asset: ${err.message}` })
              }
            } else {
              // Mock public URL in simulation mode
              publicImageUrl = `https://dpejskjpghoozbpfxkpf.supabase.co/storage/v1/object/public/HIGGSFIELD/anchors/scene_${scene.id}_${basename}`
              send({ step: 'anchor_upload', status: 'completed', scene: scene.id, message: `[Simulação] Upload da âncora concluído.` })
            }
          } else {
            send({ step: 'anchor_detection', status: 'completed', scene: scene.id, message: `Nenhuma âncora visual específica. Geração será Text-To-Video.` })
          }

          if (isDryRun) {
            // Dry Run Simulation Loop
            send({ step: 'veo3_submit', status: 'in_progress', scene: scene.id, message: `[Simulação] Submetendo requisição para a API VEO3...` })
            await new Promise(r => setTimeout(r, 600))
            
            const states = ['queued', 'processing', 'completed']
            for (const state of states) {
              send({ step: 'veo3_poll', status: 'in_progress', scene: scene.id, message: `[Simulação] Status da geração: ${state}...` })
              await new Promise(r => setTimeout(r, 800))
            }

            // Copy sample video to output folder
            const outputFilename = `reel_scene_${scene.id}_generated.mp4`
            const outputPath = path.join(process.cwd(), 'output', outputFilename)
            const sampleVideoPath = path.join(process.cwd(), 'image', 'af4c7dc0-79da-4b80-a4a9-f2ee961977b9.mp4')

            if (fs.existsSync(sampleVideoPath)) {
              await fs.promises.copyFile(sampleVideoPath, outputPath)
              send({ step: 'save_video', status: 'completed', scene: scene.id, message: `Vídeo copiado da amostra para: output/${outputFilename}` })
            } else {
              // Create a dummy small file if sample video is missing
              await fs.promises.writeFile(outputPath, 'dummy mp4 video content')
              send({ step: 'save_video', status: 'completed', scene: scene.id, message: `Criado arquivo de simulação fallback em: output/${outputFilename}` })
            }

            const videoUrl = `/output/${outputFilename}`
            const previewUrl = publicImageUrl || `/image/vina.png`
            const record = {
              scene_id: scene.id,
              prompt: scene.prompt,
              duration: scene.duration_seconds,
              video_url: videoUrl,
              preview_url: previewUrl,
              created_at: new Date().toISOString()
            }

            // Log sync to public.media_assets
            try {
              const { error: dbErr } = await supabase
                .from('media_assets')
                .insert({
                  filename: outputFilename,
                  storage_url: `${SUPABASE_URL}/storage/v1/object/public/HIGGSFIELD/${outputFilename}`,
                  local_path: `output/${outputFilename}`
                })

              if (dbErr) throw dbErr
              send({ step: 'db_log', status: 'completed', scene: scene.id, message: `Metadados persistidos na tabela public.media_assets.` })
            } catch (err: any) {
              send({ step: 'db_log', status: 'failed', scene: scene.id, message: `Erro ao salvar no banco: ${err.message}` })
            }

            generatedReels.push(record)
            send({ step: 'scene_done', status: 'completed', scene: scene.id, data: record, message: `Orquestração da Cena #${scene.id} concluída!` })

          } else {
            // Real Prediction API Call to Eachlabs
            try {
              send({ step: 'veo3_submit', status: 'in_progress', scene: scene.id, message: `Iniciando predição na API Eachlabs...` })
              
              let model = 'veo-3'
              let inputPayload: any = {
                prompt: scene.prompt,
                aspect_ratio: '9:16',
                duration: `${scene.duration_seconds}s`,
                generate_audio: true,
                resolution: '1080p'
              }

              if (publicImageUrl) {
                model = 'veo3-1-first-last-frame-to-video'
                inputPayload = {
                  first_frame_url: publicImageUrl,
                  last_frame_url: publicImageUrl,
                  prompt: scene.prompt,
                  duration: scene.duration_seconds,
                  resolution: '1080p',
                  generate_audio: true
                }
              }

              const response = await fetch('https://api.eachlabs.ai/v1/prediction', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'X-API-Key': apiKey || ''
                },
                body: JSON.stringify({
                  model,
                  version: '0.0.1',
                  input: inputPayload
                })
              })

              const resJson = await response.json()
              if (!response.ok) {
                throw new Error(resJson.error || 'Erro ao submeter predição à API Eachlabs.')
              }

              const predictionID = resJson.predictionID || resJson.id || resJson.prediction_id
              if (!predictionID) {
                throw new Error('predictionID não retornado pela API.')
              }

              send({ step: 'veo3_submit', status: 'completed', scene: scene.id, message: `Job submetido. ID: ${predictionID}` })

              // Polling status
              let completedUrl = ''
              const maxRetries = 100
              let attempt = 0
              let isFinished = false

              while (attempt < maxRetries && !isFinished) {
                attempt++
                send({ step: 'veo3_poll', status: 'in_progress', scene: scene.id, message: `Verificando status (Tentativa ${attempt})...` })
                
                await new Promise(r => setTimeout(r, 3000))
                
                const pollRes = await fetch(`https://api.eachlabs.ai/v1/prediction/${predictionID}`, {
                  headers: { 'X-API-Key': apiKey || '' }
                })
                
                const pollData = await pollRes.json()
                
                if (['success', 'completed'].includes(pollData.status)) {
                  completedUrl = Array.isArray(pollData.output) ? pollData.output[0] : (pollData.output || '')
                  isFinished = true
                  send({ step: 'veo3_poll', status: 'completed', scene: scene.id, message: `Vídeo gerado pela API com sucesso!` })
                } else if (['failed', 'cancelled'].includes(pollData.status)) {
                  throw new Error(`A geração falhou ou foi cancelada pela API. Detalhes: ${pollData.error || pollData.logs || ''}`)
                }
              }

              if (!completedUrl) {
                throw new Error('Tempo limite atingido ou URL de saída indisponível.')
              }

              // Download and save generated video locally
              send({ step: 'download_video', status: 'in_progress', scene: scene.id, message: `Baixando vídeo renderizado...` })
              const videoBufferRes = await fetch(completedUrl)
              const videoBuffer = await videoBufferRes.arrayBuffer()

              const outputFilename = `reel_scene_${scene.id}_generated.mp4`
              const outputPath = path.join(process.cwd(), 'output', outputFilename)
              await fs.promises.writeFile(outputPath, Buffer.from(videoBuffer))
              send({ step: 'save_video', status: 'completed', scene: scene.id, message: `Vídeo salvo com sucesso em: output/${outputFilename}` })

              const videoUrl = `/output/${outputFilename}`
              const previewUrl = publicImageUrl || `/image/vina.png`
              const record = {
                scene_id: scene.id,
                prompt: scene.prompt,
                duration: scene.duration_seconds,
                video_url: videoUrl,
                preview_url: previewUrl,
                created_at: new Date().toISOString()
              }

              // Log sync to public.media_assets
              const { error: dbErr } = await supabase
                .from('media_assets')
                .insert({
                  filename: outputFilename,
                  storage_url: completedUrl,
                  local_path: `output/${outputFilename}`
                })

              if (dbErr) {
                send({ step: 'db_log', status: 'failed', scene: scene.id, message: `Aviso: Falha ao registrar no banco: ${dbErr.message}` })
              } else {
                send({ step: 'db_log', status: 'completed', scene: scene.id, message: `Metadados persistidos na tabela public.media_assets.` })
              }

              generatedReels.push(record)
              send({ step: 'scene_done', status: 'completed', scene: scene.id, data: record, message: `Orquestração da Cena #${scene.id} concluída!` })

            } catch (err: any) {
              send({ step: 'scene_error', status: 'failed', scene: scene.id, message: `Erro na geração da cena: ${err.message}` })
            }
          }
        }

        // Complete Orchestration
        send({ step: 'completed', status: 'success', data: generatedReels, message: 'Orquestração de Reels finalizada!' })
        controller.close()

      } catch (err: any) {
        send({ step: 'error', status: 'failed', message: `Erro geral no servidor: ${err.message}` })
        controller.close()
      }
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    }
  })
}
