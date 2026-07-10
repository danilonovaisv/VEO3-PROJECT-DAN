'use client'

import ReelPreview from './ReelPreview'

interface Reel {
  scene_id: number
  prompt: string
  duration: number
  video_url: string
  preview_url: string
  created_at: string
}

interface ReelListProps {
  reels: Reel[]
}

export default function ReelList({ reels }: ReelListProps) {
  if (reels.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 border border-dashed border-[#1a1240] rounded-2xl bg-[#0b0624]/30">
        <svg
          className="w-12 h-12 text-[#20184d] mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
        <p className="text-sm text-gray-400">Nenhum Reel gerado ainda.</p>
        <p className="text-xs text-gray-500 mt-1">Carregue um roteiro e clique em "Gerar" para começar.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap gap-6 justify-center md:justify-start">
      {reels.map((reel) => (
        <ReelPreview key={reel.scene_id} reel={reel} />
      ))}
    </div>
  )
}
