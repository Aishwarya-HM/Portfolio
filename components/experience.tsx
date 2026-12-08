'use client'

import { CheckCircle2, Calendar, ArrowRight } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      title: 'AI Engineer',
      company: 'NeuAlto Technologies',
      period: 'Dec 2025 - Present',
      description: 'Developing and deploying AI/ML solutions for enterprise clients.',
      isCurrent: true,
      highlights: ['AI Model Development', 'Enterprise Solutions', 'ML Deployment'],
      icon: '🤖',
    },
    {
      title: 'Development IR Intern',
      company: 'eBest Mobile Technology Pvt Ltd',
      period: 'Oct 2024 - Oct 2024',
      description: 'Image annotation and dataset curation for AI model training.',
      isCurrent: false,
      highlights: [
        'Annotated 600+ retail shelf images with pixel-accurate bounding boxes',
        'QA-validated dataset using LabelImg (PascalVOC XML)',
        'Resolved annotation edge cases and improved data quality',
      ],
      icon: '📊',
    },
    {
      title: 'Data Analyst Intern',
      company: 'Giftolexia',
      period: 'Mar 2023 - Jun 2024',
      description: 'Data analysis and web development for business insights.',
      isCurrent: false,
      highlights: [
        'Developed Flask-based web solutions and Docker containerization',
        'Performed data analysis using analytical tools',
        'Created data visualizations for decision-making',
      ],
      icon: '📈',
    },
  ]

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-secondary/40 to-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Professional Experience</h2>
          <div className="w-12 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative h-full bg-card border-2 border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20"
            >
              {/* Current role indicator */}
              {exp.isCurrent && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 group-hover:h-2 transition-all duration-300" />
              )}

              {/* Background accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:bg-primary/10 transition-all duration-300" />

              <div className="relative p-6 h-full flex flex-col">
                {/* Header with icon and badge */}
                <div className="mb-4 flex items-start justify-between">
                  <div className="text-4xl">{exp.icon}</div>
                  {exp.isCurrent && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full bg-primary/20 text-primary border border-primary/40 animate-pulse">
                      <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                      Current
                    </span>
                  )}
                </div>

                {/* Title and Company */}
                <h3 className="text-base font-bold text-foreground mb-1 leading-tight">
                  {exp.title}
                </h3>
                <p className="text-primary font-semibold text-sm mb-1">{exp.company}</p>

                {/* Period */}
                <div className="flex items-center gap-2 text-muted-foreground text-xs mb-4">
                  <Calendar size={13} />
                  <span>{exp.period}</span>
                </div>

                {/* Divider */}
                <div className="w-8 h-px bg-gradient-to-r from-primary to-transparent mb-4" />

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                  {exp.description}
                </p>

                {/* Highlights */}
                {exp.highlights && exp.highlights.length > 0 && (
                  <div className="space-y-2 mb-4">
                    {exp.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex gap-2">
                        <CheckCircle2 size={12} className="text-primary flex-shrink-0 mt-1" />
                        <span className="text-xs text-muted-foreground leading-relaxed">{highlight}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Learn more link */}
                <div className="flex items-center gap-2 text-primary text-xs font-medium group/link hover:gap-3 transition-all">
                  Learn more
                  <ArrowRight size={12} className="group-hover/link:translate-x-0.5 transition-transform" />
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
