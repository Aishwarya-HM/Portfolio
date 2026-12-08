'use client'

import { Trophy, Award, Star } from 'lucide-react'

export default function Honors() {
  const honors = [
    {
      icon: Trophy,
      title: 'Branch Topper',
      subtitle: 'B.E. AIML - Global Academy of Technology',
      date: 'Class of 2025',
      description: 'Ranked 3rd in AIML Branch with exceptional academic excellence and 9.81 CGPA',
      metric: '9.81 CGPA',
    },
    {
      icon: Award,
      title: '2nd Place - Intel GenAI Hackathon',
      subtitle: 'RV College of Engineering',
      date: 'Mar 2024',
      description: 'Team BYTE_CRAFTERS won 2nd place for innovative generative AI solution',
      metric: 'Runner-Up',
    },
    {
      icon: Star,
      title: 'Technical Writing Competition Winner',
      subtitle: 'RV College of Engineering',
      date: 'Jan 2024',
      description: '1st place for documentation on Customer Churn Prediction using SMOTE & Intel oneAPI',
      metric: '1st Place',
    },
  ]

  return (
    <section id="honors" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-transparent to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Honors & Awards</h2>
          <div className="w-12 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {honors.map((honor, index) => {
            const Icon = honor.icon
            return (
              <div
                key={index}
                className="group relative bg-card border-2 border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20"
              >
                {/* Decorative top accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Icon */}
                <div className="mb-4">
                  <div className="inline-flex p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-all duration-300">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>

                {/* Metric badge */}
                <div className="absolute top-6 right-6">
                  <span className="inline-block px-3 py-1 text-xs font-bold rounded-full bg-primary/15 text-primary border border-primary/30">
                    {honor.metric}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-foreground mb-1 pr-24 leading-snug">
                  {honor.title}
                </h3>
                <p className="text-sm text-primary font-semibold mb-1">{honor.subtitle}</p>
                <p className="text-xs text-muted-foreground mb-3">{honor.date}</p>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {honor.description}
                </p>

                {/* Hover overlay */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
