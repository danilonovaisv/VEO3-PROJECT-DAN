'use client'

import { motion } from 'framer-motion'

interface ReelPreviewProps {
  reel: {
    scene_id: number
    prompt: string
    duration: number
    video_url: string
    preview_url: string
    created_at: string
  }
}

export default function ReelPreview({ reel }: ReelPreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="flex flex-col bg-[#0b0624] border border-[#1a1240] rounded-xl overflow-hidden shadow-2xl p-4 w-80 max-w-sm"
    >
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs uppercase tracking-widest text-blueAccent font-semibold">
          Cena #{reel.scene_id}
        </span>
        <span className="text-xs text-gray-400">{reel.duration}s</span>
      </div>

      {/* Viewport Vertical 9:16 para Reels */}
      <div className="relative aspect-[9/16] w-full bg-black rounded-lg overflow-hidden border border-[#20184d] group">
        <video
          src={reel.video_url}
          poster={reel.preview_url}
          className="w-full h-full object-cover"
          controls
          playsInline
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-xs text-gray-200 line-clamp-3">
            {reel.prompt}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs text-gray-400 font-mono text-right">
          {new Date(reel.created_at).toLocaleTimeString()}
        </p>
      </div>
    </motion.div>
  )
}
