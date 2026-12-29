import { useEffect, useRef, useState } from 'react'
import { useContent } from '../useContent'
import { Img } from './Img'
import { cn } from '@/lib/utils'

/**
 * Lightweight image crossfade (replaces the former WebGL particle morph).
 * Pauses when off-screen and respects prefers-reduced-motion.
 */
export function MichelShow({ className }: { className?: string }) {
  const { michelSlides } = useContent()
  const [index, setIndex] = useState(0)
  const wrapRef = useRef<HTMLDivElement>(null)
  const visible = useRef(true)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting
    }, { threshold: 0.15 })
    io.observe(el)
    const id = window.setInterval(() => {
      if (!visible.current) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      setIndex((n) => (n + 1) % michelSlides.length)
    }, 3200)
    return () => {
      io.disconnect()
      window.clearInterval(id)
    }
  }, [michelSlides.length])

  return (
    <div
      ref={wrapRef}
      aria-label="Michél Meier"
      className={cn('relative aspect-[4/5] w-full overflow-hidden bg-neutral-950 [&_img]:editorial-img', className)}
    >
      {michelSlides.map((slide, i) => (
        <div
          key={slide.src}
          className={cn(
            'absolute inset-0 transition-opacity duration-1000 ease-out [&_img]:size-full [&_img]:object-cover',
            i === index ? 'opacity-100' : 'opacity-0',
          )}
        >
          <Img src={slide.src} alt={i === index ? slide.label : ''} />
        </div>
      ))}
    </div>
  )
}
