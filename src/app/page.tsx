'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ReelList from '@/components/ReelList'

interface Reel {
  scene_id: number
  prompt: string
  duration: number
  video_url: string
  preview_url: string
  created_at: string
}

interface Template {
  filename: string
  content: any
}

interface LogEvent {
  step: string
  status: string
  scene?: number
  message: string
  data?: any
}

export default function Home() {
  const [templates, setTemplates] = useState<Template[]>([])
  const [selectedTemplate, setSelectedTemplate] = useState<string>('')
  const [jsonInput, setJsonInput] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [reels, setReels] = useState<Reel[]>([])
  const [logs, setLogs] = useState<LogEvent[]>([])

  // Load templates on mount
  useEffect(() => {
    async function loadTemplates() {
      try {
        const response = await fetch('/api/roteiro')
        const data = await response.json()
        if (data.success && data.templates && data.templates.length > 0) {
          setTemplates(data.templates)
          // Set first template as default
          setSelectedTemplate(data.templates[0].filename)
          setJsonInput(JSON.stringify(data.templates[0].content, null, 2))
        } else {
          // Fallback if directory/files not present
          const fallback = {
            "veo3_config": {
              "aspect_ratio": "9:16",
              "resolution": "1080p",
              "lighting": "studio softbox, high contrast, rim light",
              "camera_motion": "slow dolly in, shallow depth of field",
              "scenes": [
                {
                  "id": 1,
                  "prompt": "A luxury dark glass bottle sitting on a highly reflective surface. Violet neon light hitting from behind. Slow camera rotation.",
                  "duration_seconds": 6
                }
              ]
            }
          }
          setJsonInput(JSON.stringify(fallback, null, 2))
        }
      } catch (err) {
        console.error('Falha ao carregar roteiros:', err)
      }
    }
    loadTemplates()
  }, [])

  // Handle template change
  const handleTemplateChange = (filename: string) => {
    setSelectedTemplate(filename)
    const template = templates.find((t) => t.filename === filename)
    if (template) {
      setJsonInput(JSON.stringify(template.content, null, 2))
    }
  }

  // Handle stream orchestration
  const handleGenerate = async () => {
    setLoading(true)
    setError(null)
    setLogs([])
    setReels([])

    try {
      // Basic client-side JSON check
      const parsed = JSON.parse(jsonInput)

      const response = await fetch('/api/veo3', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(parsed)
      })

      if (!response.ok) {
        throw new Error('Falha no processamento do servidor (Route Handler)')
      }

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      if (!reader) {
        throw new Error('Falha ao inicializar o stream de leitura do servidor.')
      }

      while (true) {
        const { value, done } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          if (!line.trim() || !line.startsWith('data: ')) continue
          try {
            const event: LogEvent = JSON.parse(line.replace('data: ', ''))
            setLogs((prev) => [...prev, event])

            if (event.step === 'scene_done' && event.data) {
              setReels((prev) => {
                const filtered = prev.filter((r) => r.scene_id !== event.data.scene_id)
                return [...filtered, event.data].sort((a, b) => a.scene_id - b.scene_id)
              })
            }

            if (event.step === 'error' || event.status === 'failed') {
              setError(event.message)
            }
          } catch (e) {
            console.error('Falha ao decodificar evento da stream:', e)
          }
        }
      }
    } catch (err: any) {
      setError(err.message || 'Erro inesperado durante a geração.')
    } finally {
      setLoading(false)
    }
  }

  // Helper to get step status color/icon
  const getStepBadge = (event: LogEvent) => {
    if (event.status === 'failed') {
      return <span className="text-red-400 font-mono">[FALHA]</span>
    }
    if (event.status === 'completed' || event.step === 'scene_done') {
      return <span className="text-green-400 font-mono">[OK]</span>
    }
    return <span className="text-blueAccent font-mono animate-pulse">[...]</span>
  }

  return (
    <main className="min-h-screen bg-[#040013] text-white px-6 py-12 max-w-7xl mx-auto flex flex-col justify-between">
      {/* Header */}
      <header className="mb-10 border-b border-[#1a1240]/40 pb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white flex items-center gap-3">
              <span className="text-blueAccent drop-shadow-[0_0_15px_rgba(79,230,255,0.4)]">👻</span>
              <span>GHOST VEO3 ORCHESTRATOR</span>
            </h1>
            <p className="text-gray-400 mt-2 text-sm max-w-xl">
              Painel cognitivo de orquestração de vídeo vertical para Instagram Reels utilizando a API Google VEO3.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-blueAccent animate-ping" />
            <span className="text-xs uppercase tracking-widest font-mono text-blueAccent">Ghost Era v3.0</span>
          </div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="std-grid gap-8 flex-1">
        {/* Left column: JSON Input */}
        <section className="col-span-12 lg:col-span-5 flex flex-col bg-[#0b0624]/60 border border-[#1a1240] rounded-2xl p-6 shadow-2xl backdrop-blur-md h-fit">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-white">Roteiro de Cenas (JSON)</h2>
            <span className="text-xs font-mono text-blueAccent uppercase">configuração mestre</span>
          </div>

          {/* Template Selector */}
          {templates.length > 0 && (
            <div className="mb-4">
              <label className="block text-xs font-mono text-gray-400 mb-2 uppercase">Selecionar Roteiro Local:</label>
              <select
                value={selectedTemplate}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className="w-full bg-black/60 border border-[#20184d] rounded-xl px-4 py-3 text-xs font-mono text-gray-300 focus:outline-none focus:border-bluePrimary transition-all duration-200"
              >
                {templates.map((t) => (
                  <option key={t.filename} value={t.filename}>
                    {t.filename}
                  </option>
                ))}
              </select>
            </div>
          )}

          <textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            className="w-full h-80 bg-black/60 border border-[#20184d] rounded-xl p-4 text-xs font-mono text-gray-300 focus:outline-none focus:border-bluePrimary resize-y transition-colors duration-200"
            spellCheck="false"
          />

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full mt-6 bg-bluePrimary hover:bg-bluePrimary/80 disabled:bg-[#1a1240] disabled:text-gray-500 font-semibold py-3.5 px-6 rounded-xl text-white transition-all duration-200 flex items-center justify-center gap-2 border border-transparent hover:border-blueAccent shadow-[0_0_15px_rgba(0,72,255,0.3)] hover:shadow-[0_0_20px_rgba(79,230,255,0.4)]"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Orquestrando Geração...
              </>
            ) : (
              'Orquestrar VEO3 Geração'
            )}
          </button>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4 p-4 bg-red-950/40 border border-red-900/60 rounded-xl text-xs text-red-300"
              >
                <strong>Erro:</strong> {error}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Right column: Generated output preview and step logs */}
        <section className="col-span-12 lg:col-span-7 flex flex-col gap-6">
          {/* Progress Logs */}
          <div className="bg-[#0b0624]/60 border border-[#1a1240] rounded-2xl p-6 shadow-2xl backdrop-blur-md flex flex-col h-72">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center justify-between">
              <span>Logs do Processamento</span>
              {loading && <span className="text-xs text-blueAccent animate-pulse font-mono font-normal">Executando loop...</span>}
            </h3>
            
            <div className="flex-1 overflow-y-auto bg-black/40 border border-[#20184d]/60 rounded-xl p-4 font-mono text-[10px] text-gray-400 space-y-2 h-full scrollbar-thin scrollbar-thumb-bluePrimary">
              {logs.length === 0 ? (
                <div className="text-gray-600 italic">Aguardando início do processo...</div>
              ) : (
                logs.map((log, index) => (
                  <div key={index} className="flex gap-2 items-start py-0.5 border-b border-[#1a1240]/10">
                    <span className="flex-shrink-0">{getStepBadge(log)}</span>
                    <span className="text-gray-300">{log.message}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Video Gallery */}
          <div className="bg-[#0b0624]/60 border border-[#1a1240] rounded-2xl p-6 shadow-2xl backdrop-blur-md flex flex-col flex-1 min-h-[400px]">
            <h2 className="text-lg font-semibold text-white mb-6">Galeria Reels Gerados</h2>
            
            <div className="flex-1">
              <ReelList reels={reels} />
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="mt-12 pt-6 border-t border-[#1a1240]/40 text-center">
        <p className="text-xs text-gray-500 font-mono">
          VINE Orchestration Framework v3.0 &copy; {new Date().getFullYear()} — Powered by Google Antigravity & VEO3
        </p>
      </footer>
    </main>
  )
}
