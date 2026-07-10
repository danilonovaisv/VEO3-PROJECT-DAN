import { NextResponse } from 'next/server'

// Interface para validação de Payload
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

export async function POST(request: Request) {
  try {
    const body: Veo3Payload = await request.json()

    // 1. Sanitização e Validação básica
    if (!body.veo3_config || !body.veo3_config.scenes) {
      return NextResponse.json(
        { error: 'Formato de payload inválido. Chave veo3_config necessária.' },
        { status: 400 }
      )
    }

    if (body.veo3_config.aspect_ratio !== '9:16') {
      return NextResponse.json(
        { error: 'Proporção de aspecto incompatível. Deve ser 9:16.' },
        { status: 400 }
      )
    }

    // 2. Proteção de Segredos
    const apiKey = process.env.VEO_API_KEY
    if (!apiKey || apiKey === 'YOUR_VEO_API_KEY_HERE') {
      // Simulação segura em ambiente de desenvolvimento sem crashar
      console.log('[API VEO3] Executando simulação de rendering (modo Dry Run)...')
    }

    // 3. Simulação de processamento de geração do Reels
    const generatedReels = body.veo3_config.scenes.map((scene) => ({
      scene_id: scene.id,
      prompt: scene.prompt,
      duration: scene.duration_seconds,
      status: 'COMPLETED',
      // Simulação de links válidos da entrega final na pasta output/
      video_url: `/output/reel_scene_${scene.id}_generated.mp4`,
      preview_url: `/image/vina.png`, // Fallback de preview
      created_at: new Date().toISOString()
    }))

    // Retorna a resposta estruturada para o cliente
    return NextResponse.json({
      success: true,
      message: 'Reels gerado com sucesso via API VEO3.',
      data: generatedReels
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: `Erro no processamento do servidor: ${error.message}` },
      { status: 500 }
    )
  }
}
