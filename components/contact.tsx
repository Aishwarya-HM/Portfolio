'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Mail, Phone, Linkedin, Send, Loader2 } from 'lucide-react'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(80),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
  _honeypot: z.string().max(0, 'Bot detected'), // honeypot — must stay empty
})

type FormValues = z.infer<typeof schema>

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
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { _honeypot: '' },
  })

  const onSubmit = async (data: FormValues) => {
    // Silently reject bots
    if (data._honeypot) return

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.name, email: data.email, message: data.message }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error ?? 'Something went wrong')
      toast.success('Message sent!', {
        description: 'Thanks for reaching out. I\'ll get back to you soon.',
        duration: 5000,
      })
      reset()
    } catch (err) {
      toast.error('Failed to send message', {
        description: err instanceof Error ? err.message : 'Please try again or email directly.',
      })
    }
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Get In Touch</h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always open to hearing about new projects and opportunities. Feel free to reach out!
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

        {/* Contact Form */}
        <div className="p-8 rounded-xl bg-card border border-border">
          <h3 className="text-xl font-bold mb-6">Send a Message</h3>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            {/* Honeypot — hidden from humans */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website (leave blank)</label>
              <input id="website" tabIndex={-1} autoComplete="off" {...register('_honeypot')} />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                  Name <span className="text-destructive">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  {...register('name')}
                  className={`w-full px-4 py-3 rounded-lg bg-input border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition ${
                    errors.name ? 'border-destructive' : 'border-border'
                  }`}
                  placeholder="Aishwarya"
                />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                  Email <span className="text-destructive">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  {...register('email')}
                  className={`w-full px-4 py-3 rounded-lg bg-input border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition ${
                    errors.email ? 'border-destructive' : 'border-border'
                  }`}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                Message <span className="text-destructive">*</span>
              </label>
              <textarea
                id="message"
                rows={5}
                {...register('message')}
                className={`w-full px-4 py-3 rounded-lg bg-input border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition resize-none ${
                  errors.message ? 'border-destructive' : 'border-border'
                }`}
                placeholder="Hi Aishwarya, I'd love to chat about..."
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {isSubmitting ? (
                <><Loader2 size={18} className="animate-spin" /> Sending…</>
              ) : (
                <><Send size={18} /> Send Message</>
              )}
            </button>
          </form>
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
