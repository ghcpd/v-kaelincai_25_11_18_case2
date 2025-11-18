import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Baseline Image Viewer',
  description: 'Minimal image viewer for Art Asset Library',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

