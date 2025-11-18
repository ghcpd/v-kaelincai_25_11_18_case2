'use client'

import { useState, useEffect } from 'react'
import ImageEnhancementViewer from '@/components/ImageEnhancementViewer'

type EnhancementState = 'idle' | 'processing' | 'success' | 'error'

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

  const [enhancementState, setEnhancementState] = useState<EnhancementState>('idle')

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

  const handleEnhance = async () => {
    setEnhancementState('processing')
    
    // Simulate AI enhancement delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Simulate success or failure (90% success rate for testing)
    const success = Math.random() > 0.1
    
    if (success) {
      setEnhancementState('success')
      setImageData(prev => ({
        ...prev,
        enhanced: 'https://picsum.photos/1920/1080?random=2'
      }))
    } else {
      setEnhancementState('error')
    }
  }

  const handleRetry = () => {
    setEnhancementState('idle')
    setImageData(prev => ({ ...prev, enhanced: null }))
  }

  return (
    <main style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      <h1>Art Asset Library - Enhanced Viewer</h1>
      <ImageEnhancementViewer
        originalImage={imageData.original}
        enhancedImage={imageData.enhanced}
        metadata={imageData.metadata}
        enhancementState={enhancementState}
        onEnhance={handleEnhance}
        onRetry={handleRetry}
      />
    </main>
  )
}

