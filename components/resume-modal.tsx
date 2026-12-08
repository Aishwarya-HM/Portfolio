'use client'

import { X, Download, Mail, Phone, MapPin } from 'lucide-react'

interface ResumeModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null

  const resumeUrl = '/aishwarya-resume.pdf'

  const resumeData = {
    contact: {
      email: 'aishwarya.hm@example.com',
      phone: '+91 XXXXXXXXXX',
      location: 'India',
    },
    summary: 'AI/ML Engineer with expertise in deep learning, computer vision, and full-stack development. Specialized in medical imaging, IoT systems, and generative AI applications.',
    experience: [
      {
        title: 'AI/ML Engineer',
        company: 'Featured Projects',
        duration: 'Ongoing',
        highlights: [
          'VR-based 3D organ visualization for medical training using U-Net segmentation',
          'Customer churn prediction with 95.13% accuracy and Llama-2 chatbot integration',
          'Drone-based air quality monitoring with deep learning (73% accuracy)',
          'Smart IoT irrigation system with machine learning optimization',
        ],
      },
    ],
    skills: {
      languages: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
      aiml: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP', 'GenAI'],
      frameworks: ['TensorFlow', 'PyTorch', 'Streamlit', 'FastAPI', 'Next.js'],
      tools: ['Git', 'Docker', 'AWS', 'IoT', 'Microcontrollers', 'ThingSpeak'],
    },
    expertise: [
      '3D Medical Imaging & Reconstruction',
      'Deep Learning Pipelines',
      'Generative AI Integration',
      'Full-Stack Web Development',
      'IoT & Sensor Systems',
      'Cloud Computing',
    ],
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden border-2 border-border shadow-2xl shadow-primary/20 flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-primary/10 to-transparent border-b-2 border-border flex items-center justify-between p-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Aishwarya H M</h2>
            <p className="text-sm text-muted-foreground mt-1">AI/ML Engineer | Deep Learning Specialist</p>
          </div>
          <div className="flex gap-3">
            <a
              href={resumeUrl}
              download
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold text-sm"
            >
              <Download size={18} />
              Download PDF
            </a>
            <button
              onClick={onClose}
              className="p-2 hover:bg-secondary rounded-lg transition"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-auto flex-1">
          <div className="p-8 space-y-8">
            {/* Contact Info */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-sm">
                <Mail size={16} className="text-primary" />
                <span className="text-muted-foreground">{resumeData.contact.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone size={16} className="text-primary" />
                <span className="text-muted-foreground">{resumeData.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={16} className="text-primary" />
                <span className="text-muted-foreground">{resumeData.contact.location}</span>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h3 className="text-lg font-bold text-primary mb-3">Professional Summary</h3>
              <p className="text-sm text-foreground leading-relaxed">{resumeData.summary}</p>
            </div>

            {/* Expertise */}
            <div>
              <h3 className="text-lg font-bold text-primary mb-3">Core Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {resumeData.expertise.map((exp, idx) => (
                  <span key={idx} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20">
                    {exp}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-lg font-bold text-primary mb-4">Featured Experience</h3>
              <div className="space-y-4">
                {resumeData.experience.map((exp, idx) => (
                  <div key={idx} className="border-l-2 border-primary pl-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-foreground">{exp.title}</p>
                        <p className="text-sm text-muted-foreground">{exp.company}</p>
                      </div>
                      <p className="text-xs text-primary font-semibold">{exp.duration}</p>
                    </div>
                    <ul className="text-sm text-foreground space-y-1">
                      {exp.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex gap-2">
                          <span className="text-primary mt-0.5">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-lg font-bold text-primary mb-4">Technical Skills</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Languages</p>
                  <p className="text-sm text-muted-foreground">{resumeData.skills.languages.join(', ')}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">AI/ML</p>
                  <p className="text-sm text-muted-foreground">{resumeData.skills.aiml.join(', ')}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Frameworks</p>
                  <p className="text-sm text-muted-foreground">{resumeData.skills.frameworks.join(', ')}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Tools & Platforms</p>
                  <p className="text-sm text-muted-foreground">{resumeData.skills.tools.join(', ')}</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground text-center">
                Download the full PDF resume for detailed information, certifications, publications, and honors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
