'use client'

import { useState, useEffect } from 'react'
import ImageViewer from '@/components/ImageViewer'

export default function Home() {
  const [imageData, setImageData] = useState<{
    original: string | null
    enhanced: string | null
    metadata: {
      resolution: string
      fileSize: string
      colorSpace: string
    }
  }>({
    original: null,
    enhanced: null,
    metadata: {
      resolution: '1920x1080',
      fileSize: '2.4 MB',
      colorSpace: 'sRGB'
    }
  })

  useEffect(() => {
    // Simulate loading original image
    setImageData({
      original: 'https://picsum.photos/1920/1080?random=1',
      enhanced: null,
      metadata: {
        resolution: '1920x1080',
        fileSize: '2.4 MB',
        colorSpace: 'sRGB'
      }
    })
  }, [])

  return (
    <main style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      <h1>Art Asset Library - Baseline Viewer</h1>
      <ImageViewer imageUrl={imageData.original} metadata={imageData.metadata} />
    </main>
  )
}

