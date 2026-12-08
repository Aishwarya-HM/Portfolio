'use client'

import { Trophy, Award, Star } from 'lucide-react'

export default function Honors() {
  const honors = [
    {
      icon: Trophy,
      title: 'Branch Topper',
      subtitle: 'B.E. AIML – Global Academy of Technology',
      date: 'Class of 2025',
      description: 'Ranked 3rd in the AIML branch with 9.81 CGPA and exceptional academic performance.',
      metric: '9.81 CGPA',
    },
    {
      icon: Award,
      title: '2nd Place – Intel GenAI Hackathon',
      subtitle: 'RV College of Engineering',
      date: 'Mar 2024',
      description: 'Team BYTE_CRAFTERS won runner-up for an innovative generative AI solution.',
      metric: 'Runner-Up',
    },
    {
      icon: Star,
      title: 'Technical Writing Winner',
      subtitle: 'RV College of Engineering',
      date: 'Jan 2024',
      description: '1st place for documentation on Customer Churn Prediction using SMOTE & Intel oneAPI.',
      metric: '1st Place',
    },
  ]

  return (
    <section id="honors" className="py-20 sm:py-24 bg-background">
      <div className="section-container">

        <div className="section-heading">
          <h2>Honors &amp; Awards</h2>
          <div className="section-accent" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {honors.map((honor, index) => {
            const Icon = honor.icon
            return (
              <div
                key={index}
                className="group relative bg-card border-2 border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />

                <div className="flex items-start justify-between mb-5">
                  <div className="p-2.5 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-primary/10 text-primary border border-primary/20">
                    {honor.metric}
                  </span>
                </div>

                <h3 className="font-bold text-foreground mb-1 leading-snug">{honor.title}</h3>
                <p className="text-xs text-primary font-semibold mb-0.5">{honor.subtitle}</p>
                <p className="text-xs text-muted-foreground mb-3">{honor.date}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{honor.description}</p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
