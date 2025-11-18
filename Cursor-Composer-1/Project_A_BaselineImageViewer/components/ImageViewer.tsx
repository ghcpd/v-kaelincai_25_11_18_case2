'use client'

import { useState } from 'react'

interface ImageViewerProps {
  imageUrl: string | null
  metadata: {
    resolution: string
    fileSize: string
    colorSpace: string
  }
}

export default function ImageViewer({ imageUrl, metadata }: ImageViewerProps) {
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.9 : 1.1
    setScale(prev => Math.max(0.5, Math.min(3, prev * delta)))
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  return (
    <div style={{ marginTop: '20px' }}>
      <div style={{ marginBottom: '10px' }}>
        <div>Resolution: {metadata.resolution}</div>
        <div>File Size: {metadata.fileSize}</div>
        <div>Color Space: {metadata.colorSpace}</div>
      </div>
      <div
        style={{
          width: '100%',
          height: '600px',
          border: '1px solid #ccc',
          overflow: 'hidden',
          position: 'relative',
          cursor: isDragging ? 'grabbing' : 'grab'
        }}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Art asset"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px) scale(${scale})`,
              maxWidth: 'none',
              transition: isDragging ? 'none' : 'transform 0.1s'
            }}
          />
        )}
      </div>
      <div style={{ marginTop: '10px' }}>
        <button onClick={() => setScale(1)}>Reset Zoom</button>
        <span style={{ marginLeft: '10px' }}>Zoom: {Math.round(scale * 100)}%</span>
      </div>
    </div>
  )
}

