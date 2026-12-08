'use client'

export default function Certifications() {
  const certifications = [
    {
      title: 'Machine Learning with Python',
      issuer: 'Infosys Springboard',
      issuedDate: '2024',
      skills: ['Machine Learning', 'Python', 'Supervised Learning', 'Unsupervised Learning'],
    },
    {
      title: 'Azure: Create a Virtual Machine and Deploy a Web Server',
      issuer: 'Coursera',
      issuedDate: '2024',
      skills: ['Microsoft Azure', 'Virtual Machines', 'Web Server', 'Cloud Computing'],
    },
    {
      title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
      issuer: 'Oracle',
      issuedDate: '2025',
      skills: ['Oracle Cloud', 'AI Foundations', 'Cloud Computing', 'Machine Learning'],
    },
    {
      title: 'Deep Learning Specialization',
      issuer: 'Various Platforms',
      issuedDate: '2024',
      skills: ['Deep Learning', 'Neural Networks', 'TensorFlow', 'Computer Vision'],
    },
    {
      title: 'Natural Language Processing (NLP)',
      issuer: 'Online Courses',
      issuedDate: '2024',
      skills: ['NLP', 'Text Processing', 'Language Models', 'Sentiment Analysis'],
    },
    {
      title: 'Data Engineering Fundamentals',
      issuer: 'Various Platforms',
      issuedDate: '2024',
      skills: ['Data Engineering', 'Data Pipeline', 'ETL', 'Data Processing'],
    },
  ]

  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Certifications</h2>
          <div className="w-12 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/20 group"
            >
              <div className="mb-4">
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition mb-1">
                  {cert.title}
                </h3>
                <p className="text-sm text-primary font-medium">{cert.issuer}</p>
                <p className="text-xs text-muted-foreground mt-1">{cert.issuedDate}</p>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 text-xs rounded bg-primary/10 text-primary border border-primary/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
