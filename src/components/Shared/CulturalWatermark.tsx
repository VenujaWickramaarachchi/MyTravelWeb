'use client'

import { useState } from 'react'
import Image from 'next/image'

interface CulturalWatermarkProps {
  src: string
  alt?: string
  variant?: 'light' | 'violet'
  className?: string
}

export default function CulturalWatermark({
  src,
  alt = '',
  variant = 'light',
  className = '',
}: CulturalWatermarkProps) {
  const [hasError, setHasError] = useState(false)

  if (!src || hasError) {
    return null
  }

  const variantClasses =
    variant === 'violet'
      ? 'opacity-[0.07] grayscale invert contrast-150 mix-blend-screen'
      : 'opacity-[0.055] grayscale contrast-150 mix-blend-multiply'

  return (
    <div
      className={`pointer-events-none select-none absolute z-0 ${variantClasses} ${className}`}
      aria-hidden='true'
    >
      <Image
        src={src}
        alt={alt}
        width={480}
        height={600}
        unoptimized
        onError={() => setHasError(true)}
        className='w-full h-auto object-contain'
      />
    </div>
  )
}

