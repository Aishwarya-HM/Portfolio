'use client'

import { Code2, Zap, Target, ExternalLink } from 'lucide-react'
import { useReveal } from '@/hooks/use-reveal'

export default function About() {
  const sectionRef = useReveal<HTMLElement>()

  const highlights = [
    {
      icon: Code2,
      title: 'Technical Expertise',
      description: 'Machine Learning, Computer Vision, Deep Learning, and NLP. Proficient in Python, TensorFlow, PyTorch, and modern web technologies.',
    },
    {
      icon: Zap,
      title: 'Problem Solving',
      description: 'Building scalable AI solutions that deliver measurable impact — from predictive analytics at 95%+ accuracy to IoT automation reducing resource usage by 40%.',
    },
    {
      icon: Target,
      title: 'Innovation Focus',
      description: 'Published researcher in IEEE, AIP, and Springer. Recognised for work in generative AI and deep learning. Dedicated to turning academic insights into production systems.',
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-20 sm:py-24 bg-secondary/30">
      <div className="section-container">

        <div className="section-heading" data-reveal>
          <h2>About Me</h2>
          <div className="section-accent" />
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16" data-reveal>
          {/* Left */}
          <div className="space-y-5">
            <p className="text-base sm:text-lg text-foreground leading-relaxed">
              I&apos;m an AI Engineer at NeuAlto Technologies, specialising in designing and deploying intelligent systems that solve complex real-world problems. My work spans machine learning, computer vision, and IoT automation.
            </p>
            <p className="text-base sm:text-lg text-foreground leading-relaxed">
              I&apos;m passionate about bridging research and industry — transforming academic insights into enterprise-ready AI applications.
            </p>

            <div className="pt-5 border-t border-border space-y-5">
              <div>
                <p className="text-xs text-primary font-semibold uppercase tracking-wide mb-1">Current Position</p>
                <p className="font-semibold text-foreground">AI Engineer</p>
                <p className="text-sm text-muted-foreground">NeuAlto Technologies · Dec 2025 – Present</p>
              </div>
              <div>
                <p className="text-xs text-primary font-semibold uppercase tracking-wide mb-1">Education</p>
                <p className="font-semibold text-foreground">B.E. in AI &amp; Machine Learning</p>
                <p className="text-sm text-muted-foreground">Global Academy of Technology, Bengaluru</p>
                <p className="text-sm text-muted-foreground mt-0.5">Branch Topper · CGPA 9.81 / 10</p>
              </div>
            </div>

            {/* Link chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                { label: 'GitHub', href: 'https://github.com/aishwarya-hm' },
                { label: 'LinkedIn', href: 'https://linkedin.com/in/aishwarya-h-m-8b348725a' },
                { label: 'ORCID', href: 'https://orcid.org/0009-0001-0645-4420' },
                { label: 'Medium', href: 'https://medium.com/@aishugowda3007' },
                { label: 'Google Scholar', href: 'https://scholar.google.com' }, // TODO: replace with real profile URL
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 hover:border-primary/40 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {link.label}
                  <ExternalLink size={10} />
                </a>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="space-y-4">
            {highlights.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  className="flex gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition group"
                >
                  <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
