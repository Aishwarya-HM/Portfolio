'use client'

import { Code2, Zap, Target, ExternalLink } from 'lucide-react'
import { useReveal } from '@/hooks/use-reveal'

export default function About() {
  const sectionRef = useReveal<HTMLElement>()

  const highlights = [
    {
      icon: Code2,
      title: 'Technical Expertise',
      description: 'Full-stack AI development with expertise in Machine Learning, Computer Vision, Deep Learning, and NLP. Proficient in Python, TensorFlow, PyTorch, and modern web technologies.',
    },
    {
      icon: Zap,
      title: 'Problem Solving',
      description: 'Building scalable AI solutions that deliver measurable impact. From predictive analytics achieving 95%+ accuracy to IoT automation systems reducing resource usage by 40%.',
    },
    {
      icon: Target,
      title: 'Innovation Focus',
      description: 'Actively contributing to AI research with published papers in IEEE and AIP journals. Recognized for pioneering work in generative AI and deep learning applications. Dedicated to advancing the field through continuous innovation and knowledge sharing.',
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16" data-reveal>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">About Me</h2>
          <div className="w-12 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16" data-reveal>
          {/* Left column */}
          <div className="space-y-6">
            <p className="text-lg text-foreground leading-relaxed">
              I'm an AI Engineer at NeuAlto Technologies, specializing in designing and deploying intelligent systems that solve complex real-world problems. With expertise spanning machine learning, computer vision, and IoT automation, I focus on creating scalable solutions that drive meaningful impact.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              My work combines cutting-edge deep learning techniques with practical engineering to deliver production-ready AI applications. I'm passionate about bridging the gap between research and industry, transforming academic insights into enterprise solutions.
            </p>
            <div className="pt-6 space-y-6 border-t border-border">
              <div>
                <p className="text-sm text-primary font-semibold mb-2">Current Position</p>
                <p className="text-lg font-semibold text-foreground">AI Engineer</p>
                <p className="text-muted-foreground text-sm">NeuAlto Technologies • Dec 2025 - Present</p>
              </div>
              <div>
                <p className="text-sm text-primary font-semibold mb-2">Education</p>
                <p className="text-lg font-semibold text-foreground">B.E. in AI & Machine Learning</p>
                <p className="text-muted-foreground text-sm">Global Academy of Technology, Bengaluru</p>
                <p className="text-sm text-primary font-semibold mt-3">Academic Excellence</p>
                <p className="text-muted-foreground text-sm">Branch Topper • CGPA: 9.81/10</p>
              </div>
            </div>

            {/* Link chips */}
            <div className="flex flex-wrap gap-2 pt-4">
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
                  <ExternalLink size={11} />
                </a>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {highlights.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition group cursor-pointer"
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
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
