import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VINE - VEO3 Reels Orchestrator',
  description: 'Control panel for generating and previewing vertical Reels with Google VEO3 API',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="antialiased min-h-screen bg-background text-white">
        {children}
      </body>
    </html>
  )
}
