'use client'

import React, { useRef, useState, useEffect, useCallback } from 'react'

interface HomeEntityCarouselProps {
  children: React.ReactNode
  ariaLabel?: string
  aspectRatio?: '3/4' | '4/3' | '16/10' | '1/1' | '4/5' | 'auto'
  cardWidthClass?: string
  dark?: boolean
}

export default function HomeEntityCarousel({
  children,
  ariaLabel = 'Editorial card carousel',
  aspectRatio = 'auto',
  cardWidthClass = 'w-[clamp(270px,80vw,340px)] sm:w-[clamp(280px,43vw,350px)] lg:w-[clamp(290px,27vw,350px)] xl:w-[clamp(300px,22vw,360px)]',
  dark = false,
}: HomeEntityCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const isHoveredRef = useRef(false)
  const isInteractingRef = useRef(false)
  const interactionTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const posRef = useRef(0)
  const setWidthRef = useRef(0)
  const [isPaused, setIsPaused] = useState(false)

  // Filter valid children
  const rawChildren = React.Children.toArray(children).filter(Boolean)
  const itemCount = rawChildren.length
  const isInfinite = itemCount >= 4

  // Render 3 contiguous sets to guarantee infinite smooth glide
  const renderedItems = isInfinite
    ? [...rawChildren, ...rawChildren, ...rawChildren]
    : rawChildren

  // Calculate the exact pixel width of one complete set of cards including gaps
  const updateSetWidth = useCallback(() => {
    const el = containerRef.current
    if (!el || !isInfinite) return 0

    const items = el.querySelectorAll<HTMLElement>('.carousel-snap-item')
    if (items.length > itemCount && items[itemCount]) {
      const width = items[itemCount].offsetLeft - items[0].offsetLeft
      setWidthRef.current = width
      return width
    }

    const firstItem = items[0]
    const gap = window.innerWidth >= 1024 ? 28 : 16
    const estimated = ((firstItem?.offsetWidth || 300) + gap) * itemCount
    setWidthRef.current = estimated
    return estimated
  }, [itemCount, isInfinite])

  // Continuous smooth glide animation loop (Right-to-Left flow)
  useEffect(() => {
    if (!isInfinite) return
    const el = containerRef.current
    if (!el) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) return

    let animationFrameId: number

    // Calm, luxury editorial drift speed
    const speed = 0.52

    const tick = () => {
      const setWidth = setWidthRef.current

      if (
        setWidth > 0 &&
        !isHoveredRef.current &&
        !isInteractingRef.current &&
        !isPaused
      ) {
        posRef.current += speed

        if (posRef.current >= setWidth) {
          posRef.current -= setWidth
        }

        el.scrollLeft = posRef.current
      }

      animationFrameId = requestAnimationFrame(tick)
    }

    const measureTimer = setTimeout(() => {
      updateSetWidth()
      animationFrameId = requestAnimationFrame(tick)
    }, 60)

    const handleResize = () => {
      updateSetWidth()
    }

    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      clearTimeout(measureTimer)
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
    }
  }, [isInfinite, isPaused, updateSetWidth])

  // Track manual scrolling to keep posRef in sync
  const handleScroll = () => {
    const el = containerRef.current
    const setWidth = setWidthRef.current
    if (!el || setWidth <= 0) return

    if (isInteractingRef.current || isHoveredRef.current) {
      posRef.current = el.scrollLeft % setWidth
    }
  }

  // Touch handlers for seamless mobile swipe
  const handleTouchStart = () => {
    isInteractingRef.current = true
    if (interactionTimeoutRef.current) {
      clearTimeout(interactionTimeoutRef.current)
    }
  }

  const handleTouchEnd = () => {
    if (interactionTimeoutRef.current) {
      clearTimeout(interactionTimeoutRef.current)
    }
    interactionTimeoutRef.current = setTimeout(() => {
      const el = containerRef.current
      const setWidth = setWidthRef.current
      if (el && setWidth > 0) {
        posRef.current = el.scrollLeft % setWidth
      }
      isInteractingRef.current = false
    }, 1800)
  }

  // Manual arrow navigation
  const handleNav = (direction: 'left' | 'right') => {
    const el = containerRef.current
    const setWidth = setWidthRef.current
    if (!el || setWidth <= 0) return

    isInteractingRef.current = true
    if (interactionTimeoutRef.current) {
      clearTimeout(interactionTimeoutRef.current)
    }

    const item = el.querySelector<HTMLElement>('.carousel-snap-item')
    const cardWidth = item?.offsetWidth || 300
    const gap = window.innerWidth >= 1024 ? 28 : 16
    const delta = (cardWidth + gap) * (direction === 'left' ? -1 : 1)

    if (direction === 'left' && el.scrollLeft < Math.abs(delta)) {
      el.scrollLeft += setWidth
    }

    el.scrollBy({
      left: delta,
      behavior: 'smooth',
    })

    interactionTimeoutRef.current = setTimeout(() => {
      posRef.current = el.scrollLeft % setWidth
      isInteractingRef.current = false
    }, 1000)
  }

  const aspectClass =
    aspectRatio === '3/4'
      ? 'aspect-[3/4]'
      : aspectRatio === '4/3'
        ? 'aspect-[4/3]'
        : aspectRatio === '16/10'
          ? 'aspect-[16/10]'
          : aspectRatio === '1/1'
            ? 'aspect-square'
            : aspectRatio === '4/5'
              ? 'aspect-[4/5]'
              : 'h-auto'

  const buttonClass = dark
    ? 'flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#FAF9F6] transition-colors duration-300 hover:bg-[#C8A24A] hover:text-[#1A102B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] cursor-pointer'
    : 'flex h-10 w-10 items-center justify-center rounded-full bg-[#1A102B]/5 text-[#1A102B] transition-colors duration-300 hover:bg-[#1A102B] hover:text-[#FAF9F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A24A] cursor-pointer'

  return (
    <div
      className='carousel-viewport relative w-full'
      role='region'
      aria-label={ariaLabel}
      onMouseEnter={() => {
        isHoveredRef.current = true
      }}
      onMouseLeave={() => {
        const el = containerRef.current
        const setWidth = setWidthRef.current
        if (el && setWidth > 0) {
          posRef.current = el.scrollLeft % setWidth
        }
        isHoveredRef.current = false
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onFocusCapture={() => {
        isHoveredRef.current = true
      }}
      onBlurCapture={() => {
        const el = containerRef.current
        const setWidth = setWidthRef.current
        if (el && setWidth > 0) {
          posRef.current = el.scrollLeft % setWidth
        }
        isHoveredRef.current = false
      }}
    >
      {/* Desktop Controls */}
      <div className='flex items-center justify-end gap-2.5 mb-5'>
        <button
          type='button'
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? 'Resume carousel autoplay' : 'Pause carousel autoplay'}
          className='sr-only focus:not-sr-only focus:px-3 focus:py-1 focus:text-xs focus:rounded-full focus:bg-[#1A102B] focus:text-white'
        >
          {isPaused ? 'Play Autoplay' : 'Pause Autoplay'}
        </button>

        <div className='hidden md:flex items-center gap-2.5'>
          <button
            type='button'
            onClick={() => handleNav('left')}
            aria-label='Previous slide'
            className={buttonClass}
          >
            <span aria-hidden='true' className='text-sm leading-none'>
              ←
            </span>
          </button>

          <button
            type='button'
            onClick={() => handleNav('right')}
            aria-label='Next slide'
            className={buttonClass}
          >
            <span aria-hidden='true' className='text-sm leading-none'>
              →
            </span>
          </button>
        </div>
      </div>

      {/* Horizontal Continuous Smooth Track */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className='carousel-smooth-container flex items-start gap-4 sm:gap-5 lg:gap-7 pb-2 pt-1 select-none focus:outline-none'
        tabIndex={0}
      >
        {renderedItems.map((child, idx) => (
          <div
            key={`carousel-item-${idx}`}
            className={`carousel-snap-item ${cardWidthClass} ${aspectClass} min-h-0 shrink-0`}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  )
}
