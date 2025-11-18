'use client'

import { useState, useEffect, useRef } from 'react'

type ViewMode = 'original' | 'enhanced' | 'comparison'
type EnhancementState = 'idle' | 'processing' | 'success' | 'error'

interface ImageEnhancementViewerProps {
  originalImage: string | null
  enhancedImage: string | null
  metadata: {
    resolution: string
    fileSize: string
    colorSpace: string
  }
  enhancementState: EnhancementState
  onEnhance: () => void
  onRetry: () => void
}

export default function ImageEnhancementViewer({
  originalImage,
  enhancedImage,
  metadata,
  enhancementState,
  onEnhance,
  onRetry
}: ImageEnhancementViewerProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('original')
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDraggingSlider, setIsDraggingSlider] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)

  // Sync zoom when in comparison mode
  useEffect(() => {
    if (viewMode === 'comparison') {
      // Ensure both images use the same scale
    }
  }, [viewMode, scale])

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.9 : 1.1
    setScale(prev => Math.max(0.5, Math.min(3, prev * delta)))
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (viewMode === 'comparison') return
    setIsDragging(true)
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && viewMode !== 'comparison') {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleSliderMouseDown = (e: React.MouseEvent) => {
    setIsDraggingSlider(true)
    updateSliderPosition(e.clientX)
  }

  const handleSliderMouseMove = (e: React.MouseEvent) => {
    if (isDraggingSlider) {
      updateSliderPosition(e.clientX)
    }
  }

  const handleSliderMouseUp = () => {
    setIsDraggingSlider(false)
  }

  const updateSliderPosition = (clientX: number) => {
    if (!sliderRef.current) return
    const rect = sliderRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (viewMode === 'comparison') {
      if (e.key === 'ArrowLeft') {
        setSliderPosition(prev => Math.max(0, prev - 5))
      } else if (e.key === 'ArrowRight') {
        setSliderPosition(prev => Math.min(100, prev + 5))
      }
    }
  }

  const resetView = () => {
    setScale(1)
    setPosition({ x: 0, y: 0 })
  }

  return (
    <div 
      style={{ marginTop: '20px' }}
      onMouseMove={handleSliderMouseMove}
      onMouseUp={handleSliderMouseUp}
      onMouseLeave={handleSliderMouseUp}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="application"
      aria-label="Image Enhancement Viewer"
    >
      {/* Metadata Display */}
      <div 
        style={{ 
          marginBottom: '20px',
          padding: '15px',
          backgroundColor: '#f5f5f5',
          borderRadius: '8px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '10px'
        }}
        role="region"
        aria-label="Image metadata"
      >
        <div>
          <strong>Resolution:</strong> <span aria-label={`Resolution ${metadata.resolution}`}>{metadata.resolution}</span>
        </div>
        <div>
          <strong>File Size:</strong> <span aria-label={`File size ${metadata.fileSize}`}>{metadata.fileSize}</span>
        </div>
        <div>
          <strong>Color Space:</strong> <span aria-label={`Color space ${metadata.colorSpace}`}>{metadata.colorSpace}</span>
        </div>
      </div>

      {/* View Mode Controls */}
      <div 
        style={{ 
          marginBottom: '15px',
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap'
        }}
        role="tablist"
        aria-label="View mode selection"
      >
        <button
          onClick={() => setViewMode('original')}
          disabled={enhancementState === 'processing'}
          style={{
            padding: '10px 20px',
            backgroundColor: viewMode === 'original' ? '#0066cc' : '#e0e0e0',
            color: viewMode === 'original' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: enhancementState === 'processing' ? 'not-allowed' : 'pointer',
            opacity: enhancementState === 'processing' ? 0.6 : 1
          }}
          role="tab"
          aria-selected={viewMode === 'original'}
          aria-label="View original image"
        >
          Original (A)
        </button>
        <button
          onClick={() => setViewMode('enhanced')}
          disabled={!enhancedImage || enhancementState === 'processing'}
          style={{
            padding: '10px 20px',
            backgroundColor: viewMode === 'enhanced' ? '#0066cc' : '#e0e0e0',
            color: viewMode === 'enhanced' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: (!enhancedImage || enhancementState === 'processing') ? 'not-allowed' : 'pointer',
            opacity: (!enhancedImage || enhancementState === 'processing') ? 0.6 : 1
          }}
          role="tab"
          aria-selected={viewMode === 'enhanced'}
          aria-label="View enhanced image"
        >
          Enhanced (B)
        </button>
        <button
          onClick={() => setViewMode('comparison')}
          disabled={!enhancedImage || enhancementState === 'processing'}
          style={{
            padding: '10px 20px',
            backgroundColor: viewMode === 'comparison' ? '#0066cc' : '#e0e0e0',
            color: viewMode === 'comparison' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: (!enhancedImage || enhancementState === 'processing') ? 'not-allowed' : 'pointer',
            opacity: (!enhancedImage || enhancementState === 'processing') ? 0.6 : 1
          }}
          role="tab"
          aria-selected={viewMode === 'comparison'}
          aria-label="A/B comparison mode"
        >
          A/B Comparison
        </button>
      </div>

      {/* Enhancement Controls */}
      <div 
        style={{ 
          marginBottom: '15px',
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}
      >
        {enhancementState === 'idle' && (
          <button
            onClick={onEnhance}
            style={{
              padding: '10px 20px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
            aria-label="Start AI enhancement"
          >
            Enhance Image
          </button>
        )}
        {enhancementState === 'processing' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div 
              style={{
                width: '20px',
                height: '20px',
                border: '3px solid #f3f3f3',
                borderTop: '3px solid #0066cc',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}
              aria-label="Processing"
              role="status"
            />
            <span>Enhancing image...</span>
          </div>
        )}
        {enhancementState === 'error' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#dc3545' }}>
            <span role="alert" aria-live="assertive">Enhancement failed. Please try again.</span>
            <button
              onClick={onRetry}
              style={{
                padding: '8px 16px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
              aria-label="Retry enhancement"
            >
              Retry
            </button>
          </div>
        )}
      </div>

      {/* Image Viewer */}
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '600px',
          border: '2px solid #ccc',
          borderRadius: '8px',
          overflow: 'hidden',
          position: 'relative',
          backgroundColor: '#f9f9f9',
          cursor: viewMode === 'comparison' ? 'default' : (isDragging ? 'grabbing' : 'grab')
        }}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        role="img"
        aria-label={viewMode === 'original' ? 'Original image viewer' : viewMode === 'enhanced' ? 'Enhanced image viewer' : 'A/B comparison viewer'}
      >
        {viewMode === 'comparison' && originalImage && enhancedImage ? (
          <div
            ref={sliderRef}
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              overflow: 'hidden'
            }}
          >
            {/* Original Image (Left) */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: `${sliderPosition}%`,
                height: '100%',
                overflow: 'hidden',
                clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
              }}
            >
              <img
                src={originalImage}
                alt="Original art asset"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px) scale(${scale})`,
                  maxWidth: 'none',
                  height: '100%',
                  objectFit: 'contain'
                }}
              />
            </div>
            {/* Enhanced Image (Right) */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: `${100 - sliderPosition}%`,
                height: '100%',
                overflow: 'hidden',
                clipPath: `inset(0 0 0 ${sliderPosition}%)`
              }}
            >
              <img
                src={enhancedImage}
                alt="AI-enhanced art asset"
                style={{
                  position: 'absolute',
                  top: '50%',
                  right: '50%',
                  transform: `translate(50%, -50%) translate(${-position.x}px, ${position.y}px) scale(${scale})`,
                  maxWidth: 'none',
                  height: '100%',
                  objectFit: 'contain'
                }}
              />
            </div>
            {/* Slider Handle */}
            <div
              style={{
                position: 'absolute',
                left: `${sliderPosition}%`,
                top: 0,
                bottom: 0,
                width: '4px',
                backgroundColor: '#0066cc',
                cursor: 'ew-resize',
                transform: 'translateX(-50%)',
                zIndex: 10
              }}
              onMouseDown={handleSliderMouseDown}
              role="slider"
              aria-valuenow={sliderPosition}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Comparison slider"
              tabIndex={0}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '30px',
                  height: '30px',
                  backgroundColor: '#0066cc',
                  borderRadius: '50%',
                  border: '2px solid white',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}
              />
            </div>
            {/* Labels */}
            <div
              style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                backgroundColor: 'rgba(0,0,0,0.7)',
                color: 'white',
                padding: '5px 10px',
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: 'bold'
              }}
            >
              Original
            </div>
            <div
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                backgroundColor: 'rgba(0,0,0,0.7)',
                color: 'white',
                padding: '5px 10px',
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: 'bold'
              }}
            >
              Enhanced
            </div>
          </div>
        ) : (
          <>
            {viewMode === 'original' && originalImage && (
              <img
                src={originalImage}
                alt="Original art asset"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px) scale(${scale})`,
                  maxWidth: 'none',
                  transition: isDragging ? 'none' : 'transform 0.1s',
                  height: '100%',
                  objectFit: 'contain'
                }}
              />
            )}
            {viewMode === 'enhanced' && enhancedImage ? (
              <img
                src={enhancedImage}
                alt="AI-enhanced art asset"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px) scale(${scale})`,
                  maxWidth: 'none',
                  transition: isDragging ? 'none' : 'transform 0.1s',
                  height: '100%',
                  objectFit: 'contain'
                }}
              />
            ) : viewMode === 'enhanced' && !enhancedImage ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  color: '#666'
                }}
                role="status"
                aria-live="polite"
              >
                Enhanced image not available. Please enhance the image first.
              </div>
            ) : null}
          </>
        )}
      </div>

      {/* Controls */}
      <div 
        style={{ 
          marginTop: '15px',
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}
      >
        <button
          onClick={resetView}
          style={{
            padding: '8px 16px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
          aria-label="Reset zoom and pan"
        >
          Reset View
        </button>
        <span style={{ marginLeft: '10px' }}>
          Zoom: <span aria-label={`Zoom level ${Math.round(scale * 100)} percent`}>{Math.round(scale * 100)}%</span>
        </span>
        {viewMode === 'comparison' && (
          <span style={{ marginLeft: '10px' }}>
            Slider: <span aria-label={`Slider position ${Math.round(sliderPosition)} percent`}>{Math.round(sliderPosition)}%</span>
          </span>
        )}
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

