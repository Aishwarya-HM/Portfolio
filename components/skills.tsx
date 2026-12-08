'use client'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['Python', 'C', 'Java', 'HTML', 'CSS', 'JavaScript'],
    },
    {
      title: 'AI/ML Specializations',
      skills: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Neural Networks', 'Data Engineering'],
    },
    {
      title: 'Frameworks & Libraries',
      skills: ['TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'Pandas', 'Scikit-Learn'],
    },
    {
      title: 'Web Technologies',
      skills: ['Flask', 'React.js', 'Node.js', 'Streamlit', 'HTML/CSS', 'JavaScript'],
    },
    {
      title: 'Databases & Cloud',
      skills: ['SQL', 'MongoDB', 'Microsoft Azure', 'Google Cloud', 'GitHub'],
    },
    {
      title: 'Tools & Platforms',
      skills: ['VS Code', 'Jupyter Notebook', 'Google Colab', 'Unity', 'ThingSpeak'],
    },
  ]

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Skills & Expertise
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/20 group cursor-pointer hover:bg-accent/5"
            >
              <h3 className="text-lg font-bold text-foreground mb-4 group-hover:text-primary transition">
                {category.title}
              </h3>
              <div className="space-y-2">
                {category.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-muted-foreground group-hover:text-foreground transition text-sm"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/60 group-hover:bg-primary transition" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
