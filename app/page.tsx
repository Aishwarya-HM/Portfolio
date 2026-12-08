'use client'

import { useState, useEffect, useRef } from 'react'
import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import About from '@/components/about'
import Projects from '@/components/projects'
import Experience from '@/components/experience'
import Skills from '@/components/skills'
import Publications from '@/components/publications'
import Honors from '@/components/honors'
import Certifications from '@/components/certifications'
import Contact from '@/components/contact'
import ScrollProgress from '@/components/scroll-progress'
import CommandPalette from '@/components/command-palette'
import ChatWidget from '@/components/chat-widget'

const SECTIONS = ['about', 'projects', 'experience', 'skills', 'publications', 'honors', 'certifications', 'contact'] as const

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>('about')
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const handleIntersect: IntersectionObserverCallback = (entries) => {
      // Find the entry with the highest intersection ratio that is intersecting
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible.length > 0) {
        setActiveSection(visible[0].target.id)
      }
    }

    observerRef.current = new IntersectionObserver(handleIntersect, {
      rootMargin: '-20% 0px -60% 0px',
      threshold: [0, 0.25, 0.5, 0.75, 1],
    })

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observerRef.current?.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <Navbar activeSection={activeSection} />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Publications />
      <Honors />
      <Certifications />
      <Contact />
      <CommandPalette />
      <ChatWidget />
    </div>
  )
}
