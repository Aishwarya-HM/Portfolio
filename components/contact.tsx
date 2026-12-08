'use client'

import { Mail, Phone, Linkedin, MessageCircle } from 'lucide-react'

const contactMethods = [
  {
    icon: Mail,
    title: 'Email',
    value: 'aishwaryamahesh2007@gmail.com',
    href: 'mailto:aishwaryamahesh2007@gmail.com',
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+91-8660274931',
    href: 'tel:+918660274931',
  },
  {
    icon: Linkedin,
    title: 'LinkedIn',
    value: 'linkedin.com/in/aishwarya-h-m',
    href: 'https://linkedin.com/in/aishwarya-h-m-8b348725a',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Get In Touch</h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I&apos;m always open to hearing about new projects and opportunities. Feel free to reach out!
          </p>
        </div>

        {/* Contact method cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <a
                key={index}
                href={method.href}
                target={method.href.startsWith('http') ? '_blank' : undefined}
                rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition">{method.title}</h3>
                <p className="text-sm text-muted-foreground group-hover:text-foreground transition break-all">{method.value}</p>
              </a>
            )
          })}
        </div>

        {/* Chat CTA */}
        <div className="text-center p-8 rounded-xl bg-card border border-border">
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-primary/10">
              <MessageCircle className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h3 className="text-xl font-bold mb-2">Want to send a message?</h3>
          <p className="text-muted-foreground text-sm mb-4">
            Use the chat bubble in the bottom-right corner — I&apos;ll get notified instantly.
          </p>
          <div className="inline-flex items-center gap-2 text-sm text-primary font-medium">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Chat widget is live
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">© 2026 Aishwarya H M. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="https://github.com/aishwarya-hm" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition text-sm">GitHub</a>
            <a href="https://linkedin.com/in/aishwarya-h-m-8b348725a" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition text-sm">LinkedIn</a>
            <a href="https://orcid.org/0009-0001-0645-4420" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition text-sm">ORCID</a>
            <a href="mailto:aishwaryamahesh2007@gmail.com" className="text-muted-foreground hover:text-primary transition text-sm">Email</a>
          </div>
        </div>
      </div>
    </section>
  )
}
