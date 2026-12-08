'use client'

import { useEffect, useState, useCallback } from 'react'
import { useTheme } from 'next-themes'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from 'cmdk'
import { Moon, Sun, Mail, Download, User, Briefcase, BookOpen, Code, Award, FileText, Search } from 'lucide-react'
import { toast } from 'sonner'

const sections = [
  { id: 'about', label: 'About', icon: User },
  { id: 'projects', label: 'Projects', icon: Code },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'skills', label: 'Skills', icon: Award },
  { id: 'publications', label: 'Publications', icon: BookOpen },
  { id: 'contact', label: 'Contact', icon: Mail },
]

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  const toggle = useCallback(() => setOpen((v) => !v), [])

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        toggle()
      }
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [toggle])

  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  const copyEmail = () => {
    navigator.clipboard.writeText('aishwaryamahesh2007@gmail.com')
    toast.success('Email copied!', { description: 'aishwaryamahesh2007@gmail.com' })
    setOpen(false)
  }

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
    setOpen(false)
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center pt-[15vh] bg-black/50 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg bg-background border border-border rounded-xl shadow-2xl shadow-primary/20 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Command palette"
      >
        <Command className="[&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted-foreground">
          <div className="flex items-center border-b border-border px-4">
            <Search size={16} className="text-muted-foreground mr-3 flex-shrink-0" />
            <CommandInput
              placeholder="Search or type a command..."
              className="flex-1 py-4 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none border-none focus:ring-0"
              autoFocus
            />
            <kbd className="text-xs text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">ESC</kbd>
          </div>
          <CommandList className="max-h-80 overflow-y-auto py-2">
            <CommandEmpty className="px-4 py-6 text-center text-sm text-muted-foreground">
              No results found.
            </CommandEmpty>

            <CommandGroup heading="Navigate">
              {sections.map((s) => {
                const Icon = s.icon
                return (
                  <CommandItem
                    key={s.id}
                    value={s.label}
                    onSelect={() => navigate(s.id)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm cursor-pointer hover:bg-secondary/60 aria-selected:bg-secondary/60 rounded-lg mx-2"
                  >
                    <Icon size={15} className="text-muted-foreground" />
                    <span>{s.label}</span>
                  </CommandItem>
                )
              })}
            </CommandGroup>

            <CommandSeparator className="my-1 border-border" />

            <CommandGroup heading="Actions">
              <CommandItem
                value="resume download"
                onSelect={() => { window.open('/aishwarya-resume.pdf', '_blank'); setOpen(false) }}
                className="flex items-center gap-3 px-4 py-2.5 text-sm cursor-pointer hover:bg-secondary/60 aria-selected:bg-secondary/60 rounded-lg mx-2"
              >
                <Download size={15} className="text-muted-foreground" />
                <span>Download Resume</span>
              </CommandItem>
              <CommandItem
                value="copy email"
                onSelect={copyEmail}
                className="flex items-center gap-3 px-4 py-2.5 text-sm cursor-pointer hover:bg-secondary/60 aria-selected:bg-secondary/60 rounded-lg mx-2"
              >
                <Mail size={15} className="text-muted-foreground" />
                <span>Copy Email Address</span>
              </CommandItem>
              <CommandItem
                value="toggle theme dark light"
                onSelect={toggleTheme}
                className="flex items-center gap-3 px-4 py-2.5 text-sm cursor-pointer hover:bg-secondary/60 aria-selected:bg-secondary/60 rounded-lg mx-2"
              >
                {resolvedTheme === 'dark' ? <Sun size={15} className="text-muted-foreground" /> : <Moon size={15} className="text-muted-foreground" />}
                <span>Toggle Theme</span>
              </CommandItem>
              <CommandItem
                value="view springer paper vr organ"
                onSelect={() => { window.open('https://link.springer.com/chapter/10.1007/978-3-032-22827-7_40', '_blank'); setOpen(false) }}
                className="flex items-center gap-3 px-4 py-2.5 text-sm cursor-pointer hover:bg-secondary/60 aria-selected:bg-secondary/60 rounded-lg mx-2"
              >
                <FileText size={15} className="text-muted-foreground" />
                <span>View Springer Paper (MAiTRI 2025)</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    </div>
  )
}
