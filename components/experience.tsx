'use client'

import { CheckCircle2, Calendar } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      title: 'AI Engineer',
      company: 'NeuAlto Technologies',
      period: 'Dec 2025 – Present',
      description: 'Developing and deploying AI/ML solutions for enterprise clients.',
      isCurrent: true,
      highlights: ['AI Model Development', 'Enterprise Solutions', 'ML Deployment'],
      icon: '🤖',
    },
    {
      title: 'Development IR Intern',
      company: 'eBest Mobile Technology Pvt Ltd',
      period: 'Oct 2024',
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
      period: 'Mar 2023 – Jun 2024',
      description: 'Data analysis and web development for business insights.',
      isCurrent: false,
      highlights: [
        'Developed Flask-based web solutions and Docker containerisation',
        'Performed data analysis using analytical tools',
        'Created data visualisations for decision-making',
      ],
      icon: '📈',
    },
  ]

  return (
    <section id="experience" className="py-20 sm:py-24 bg-background">
      <div className="section-container">

        <div className="section-heading">
          <h2>Professional Experience</h2>
          <div className="section-accent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative flex flex-col bg-card border-2 border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
            >
              {exp.isCurrent && (
                <div className="h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0" />
              )}

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{exp.icon}</span>
                  {exp.isCurrent && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/30">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                      Current
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-foreground mb-0.5">{exp.title}</h3>
                <p className="text-sm text-primary font-semibold mb-1">{exp.company}</p>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                  <Calendar size={12} />
                  {exp.period}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{exp.description}</p>

                <ul className="space-y-1.5">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 size={12} className="text-primary flex-shrink-0 mt-0.5" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
