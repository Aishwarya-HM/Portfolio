'use client'

import { useEffect, useRef, useCallback } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import NextImage from 'next/image'

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const animFrameRef = useRef<number>(0)
  const isVisibleRef = useRef(true)

  const startAnimation = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = []
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.2,
      })
    }

    const animate = () => {
      if (!isVisibleRef.current) {
        animFrameRef.current = requestAnimationFrame(animate)
        return
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.fillStyle = `rgba(82,133,255,${p.opacity})`
        ctx.fillRect(p.x, p.y, p.size, p.size)
      })
      animFrameRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  useEffect(() => {
    const cleanup = startAnimation()
    const section = sectionRef.current
    if (!section) return cleanup

    const observer = new IntersectionObserver(
      ([entry]) => { isVisibleRef.current = entry.isIntersecting },
      { threshold: 0.01 }
    )
    observer.observe(section)

    return () => {
      cleanup?.()
      observer.disconnect()
    }
  }, [startAnimation])

  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Animated particle background"
        className="absolute inset-0 opacity-40 z-0 w-full h-full"
      />
      {/* Glow blobs */}
      <div className="absolute top-1/4 -left-32 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-40 animate-pulse pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-1/4 -right-32 w-72 h-72 bg-accent/20 rounded-full blur-3xl opacity-40 animate-pulse pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 w-full section-container py-24">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Profile image — top on mobile, right on desktop */}
          <div className="flex justify-center md:order-2">
            <div className="relative">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
                <div className="w-72 h-72 sm:w-80 sm:h-80 bg-primary/15 rounded-full blur-3xl" />
              </div>
              <NextImage
                src="/images/hero1.png"
                alt="Aishwarya H M – AI/ML Engineer"
                width={320}
                height={320}
                priority
                className="relative z-10 w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-3xl shadow-2xl shadow-primary/30 object-cover border-2 border-primary/20 hover:border-primary/50 transition-all duration-300"
              />
            </div>
          </div>

          {/* Text — bottom on mobile, left on desktop */}
          <div className="flex flex-col gap-5 md:order-1">
            <div className="inline-block w-fit">
              <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-xs sm:text-sm text-primary font-semibold tracking-wide uppercase">
                Welcome to my Portfolio
              </span>
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
                Aishwarya H M
              </h1>
              <p className="mt-3 text-lg sm:text-xl text-primary font-semibold">
                AI/ML Engineer · Published Researcher · GenAI Hackathon Awardee
              </p>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-lg">
              Building intelligent systems using Python, Deep Learning, and data-driven solutions.
              Specialised in Computer Vision, NLP, and IoT automation with hands-on cloud experience.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                onClick={() => handleScroll('projects')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                View My Work <ArrowRight size={17} />
              </button>
              <a
                href="/aishwarya-resume.pdf"
                download="Aishwarya-H-M-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Download size={17} /> Download Resume
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
