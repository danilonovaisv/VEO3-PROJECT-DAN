'use client'

import { useState } from 'react'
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

export default function Home() {
  const [jsonInput, setJsonInput] = useState<string>(
    JSON.stringify(
      {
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
            },
            {
              "id": 2,
              "prompt": "Macro details on the texture of the bottle cap. Volumetric smoke rising slowly. High contrast studio setting.",
              "duration_seconds": 5
            }
          ]
        }
      },
      null,
      2
    )
  )

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [reels, setReels] = useState<Reel[]>([])

  const handleGenerate = async () => {
    setLoading(true)
    setError(null)
    try {
      // Validar JSON sintaticamente antes de enviar
      const parsed = JSON.parse(jsonInput)
      
      const response = await fetch('/api/veo3', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(parsed)
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Falha na geração dos Reels.')
      }

      setReels(result.data)
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro inesperado.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen px-6 py-12 max-w-7xl mx-auto flex flex-col justify-between">
      {/* Header */}
      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-white flex items-center gap-3">
          <span className="text-blueAccent font-mono">👻</span> VINE VEO3 Reels
        </h1>
        <p className="text-gray-400 mt-2 text-sm max-w-xl">
          Painel cognitivo de orquestração de vídeo vertical para Instagram Reels utilizando a API Google VEO3.
        </p>
      </header>

      {/* Main Grid Layout */}
      <div className="std-grid gap-8 flex-1">
        {/* Left column: JSON Input */}
        <section className="col-span-12 lg:col-span-5 flex flex-col bg-[#0b0624] border border-[#1a1240] rounded-2xl p-6 shadow-xl h-fit">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-white">Roteiro de Cenas (JSON)</h2>
            <span className="text-xs font-mono text-blueAccent uppercase">veo3_config</span>
          </div>

          <textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            className="w-full h-80 bg-black/60 border border-[#20184d] rounded-xl p-4 text-xs font-mono text-gray-300 focus:outline-none focus:border-bluePrimary resize-y transition-colors duration-200"
            spellCheck="false"
          />

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full mt-6 bg-bluePrimary hover:bg-bluePrimary/80 disabled:bg-[#1a1240] disabled:text-gray-500 font-semibold py-3 px-6 rounded-xl text-white transition-all duration-200 flex items-center justify-center gap-2"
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
              'Gerar Reels (VEO3)'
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

        {/* Right column: Generated output preview */}
        <section className="col-span-12 lg:col-span-7 flex flex-col bg-[#0b0624] border border-[#1a1240] rounded-2xl p-6 shadow-xl min-h-[500px]">
          <h2 className="text-lg font-semibold text-white mb-6">Galeria Reels Gerados</h2>
          
          <div className="flex-1">
            <ReelList reels={reels} />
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
