import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Improved Image Enhancement Viewer',
  description: 'Enhanced image viewer with A/B comparison for Art Asset Library',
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

