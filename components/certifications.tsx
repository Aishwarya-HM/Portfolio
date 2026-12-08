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
    <section id="certifications" className="py-20 sm:py-24 bg-secondary/30">
      <div className="section-container">

        <div className="section-heading">
          <h2>Certifications</h2>
          <div className="section-accent" />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="flex flex-col gap-3 p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-md hover:shadow-primary/10 group"
            >
              <div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition text-sm leading-snug mb-0.5">
                  {cert.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="text-primary font-medium">{cert.issuer}</span>
                  <span>·</span>
                  <span>{cert.issuedDate}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 text-xs rounded-full bg-primary/8 text-primary border border-primary/15"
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
