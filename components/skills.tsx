'use client'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['Python', 'C', 'Java', 'HTML', 'CSS', 'JavaScript'],
    },
    {
      title: 'AI / ML Specialisations',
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
    <section id="skills" className="py-20 sm:py-24 bg-secondary/30">
      <div className="section-container">

        <div className="section-heading">
          <h2>Skills &amp; Expertise</h2>
          <div className="section-accent" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-md hover:shadow-primary/10 group"
            >
              <h3 className="font-bold text-foreground mb-3 group-hover:text-primary transition text-sm uppercase tracking-wide">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-xs rounded-full bg-primary/8 text-foreground border border-border group-hover:border-primary/20 group-hover:bg-primary/10 transition"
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
