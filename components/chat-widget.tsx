'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import {
  MessageCircle, X, Send, Loader2, CheckCircle2,
  Minus, RotateCcw, Mail,
} from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────────────────────

type Sender = 'visitor' | 'bot'
type Step = 'greeting' | 'name' | 'email' | 'subject' | 'message' | 'sending' | 'done' | 'error'

interface Message {
  from: Sender
  text: string
  chips?: string[]   // quick-reply options shown below bot message
  ts: number
}

// ─── Smart bot responses ──────────────────────────────────────────────────────

const QUICK_SUBJECTS = ['Hiring / Job', 'Collaboration', 'Research / Paper', 'General / Other']

function getBotReply(input: string, step: Step, name: string): string {
  const lower = input.toLowerCase()
  if (step === 'subject') return '' // handled inline

  if (step === 'message') {
    if (lower.includes('meet') || lower.includes('call') || lower.includes('schedule'))
      return `Got it, ${name}! Aishwarya will reach out to schedule a time. 📅`
    if (lower.includes('hire') || lower.includes('job') || lower.includes('position') || lower.includes('role'))
      return `Great, ${name}! Aishwarya will review your message and get back to you about the opportunity. 🚀`
    if (lower.includes('collab') || lower.includes('project') || lower.includes('research'))
      return `Awesome, ${name}! Aishwarya loves collaborating. She'll reply soon. 🤝`
    if (lower.includes('paper') || lower.includes('publish') || lower.includes('springer'))
      return `Thanks, ${name}! Aishwarya will follow up regarding the research inquiry. 📄`
    return `Thanks, ${name}! Aishwarya will get back to you shortly. ✅`
  }
  return ''
}

function detectSubject(text: string): string {
  const lower = text.toLowerCase()
  if (lower.includes('hire') || lower.includes('job') || lower.includes('opportunit') || lower.includes('position'))
    return 'Hiring / Job'
  if (lower.includes('collab') || lower.includes('project') || lower.includes('partner'))
    return 'Collaboration'
  if (lower.includes('paper') || lower.includes('research') || lower.includes('publish') || lower.includes('springer'))
    return 'Research / Paper'
  return 'General / Other'
}

// ─── Storage helpers ──────────────────────────────────────────────────────────

const STORAGE_KEY = 'ahm_chat_session'

interface Session {
  messages: Message[]
  step: Step
  name: string
  email: string
  subject: string
}

function loadSession(): Session | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Session) : null
  } catch { return null }
}

function saveSession(s: Session) {
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(s)) } catch { /* ignore */ }
}

function clearSession() {
  try { sessionStorage.removeItem(STORAGE_KEY) } catch { /* ignore */ }
}

// ─── Component ────────────────────────────────────────────────────────────────

const INITIAL_MESSAGES: Message[] = [
  {
    from: 'bot',
    text: "Hi there! 👋 I'm Aishwarya's portfolio assistant.\n\nI can answer questions about her work, or pass a message straight to her inbox.",
    chips: ["Let's chat", 'Ask about projects', 'Hiring inquiry'],
    ts: Date.now(),
  },
]

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [step, setStep] = useState<Step>('greeting')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [unread, setUnread] = useState(0)

  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Restore session on mount
  useEffect(() => {
    const saved = loadSession()
    if (saved && saved.messages.length > 1) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMessages(saved.messages)
       
      setStep(saved.step)
       
      setName(saved.name)
       
      setEmail(saved.email)
       
      setSubject(saved.subject)
    }
  }, [])

  // Persist session
  useEffect(() => {
    saveSession({ messages, step, name, email, subject })
  }, [messages, step, name, email, subject])

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  // Track unread when closed
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!open) setUnread((u) => u + 1)
     
    else setUnread(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length])

  // Focus input
  useEffect(() => {
    if (open && !minimized && step !== 'sending' && step !== 'done') {
      setTimeout(() => inputRef.current?.focus(), 150)
    }
  }, [open, minimized, step])

  const addBotMessage = useCallback((text: string, chips?: string[], delay = 600) => {
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages((prev) => [...prev, { from: 'bot', text, chips, ts: Date.now() }])
    }, delay)
  }, [])

  const reset = useCallback(() => {
    clearSession()
    setMessages(INITIAL_MESSAGES)
    setStep('greeting')
    setName('')
    setEmail('')
    setSubject('')
    setInput('')
    setTyping(false)
  }, [])

  const processInput = useCallback(async (val: string) => {
    if (!val.trim()) return
    const trimmed = val.trim()
    setInput('')

    // Add visitor message (except for subject chips which are bot-driven)
    if (step !== 'greeting' || !QUICK_SUBJECTS.includes(trimmed)) {
      setMessages((prev) => [...prev, { from: 'visitor', text: trimmed, ts: Date.now() }])
    }

    if (step === 'greeting') {
      // Any input → start the flow
      setStep('name')
      addBotMessage("What's your name?", undefined, 500)

    } else if (step === 'name') {
      setName(trimmed)
      setStep('email')
      addBotMessage(
        `Nice to meet you, ${trimmed}! 😊\n\nWhat's your email so Aishwarya can reply to you?`,
        undefined, 600
      )

    } else if (step === 'email') {
      setEmail(trimmed)
      setStep('subject')
      addBotMessage(
        'What is this about?',
        QUICK_SUBJECTS,
        500
      )

    } else if (step === 'subject') {
      const sub = QUICK_SUBJECTS.includes(trimmed) ? trimmed : detectSubject(trimmed)
      setSubject(sub)
      setMessages((prev) => [...prev, { from: 'visitor', text: sub, ts: Date.now() }])
      setStep('message')

      const prompts: Record<string, string> = {
        'Hiring / Job': `Great! Tell me about the role or opportunity you have in mind for ${name}.`,
        'Collaboration': `Exciting! Describe the collaboration or project idea you have in mind.`,
        'Research / Paper': `Interesting! Share your research inquiry or question for Aishwarya.`,
        'General / Other': `Go ahead — what would you like to say to Aishwarya?`,
      }
      addBotMessage(prompts[sub] ?? 'Go ahead — what would you like to say?', undefined, 600)

    } else if (step === 'message') {
      setStep('sending')
      setTyping(true)

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message: trimmed }),
        })
        setTyping(false)
        if (!res.ok) throw new Error('send failed')

        const reply = getBotReply(trimmed, 'message', name)
        setMessages((prev) => [...prev, {
          from: 'bot',
          text: reply,
          ts: Date.now(),
        }])
        setTimeout(() => {
          setMessages((prev) => [...prev, {
            from: 'bot',
            text: `📬 Aishwarya has been notified at her email. She typically replies within 24–48 hours.`,
            chips: ['Send another message', 'Close chat'],
            ts: Date.now(),
          }])
          setStep('done')
        }, 800)

      } catch {
        setTyping(false)
        setMessages((prev) => [...prev, {
          from: 'bot',
          text: "Sorry, something went wrong sending the message. Please try the contact form below instead.",
          chips: ['Try again', 'Close chat'],
          ts: Date.now(),
        }])
        setStep('error')
      }

    } else if (step === 'done' || step === 'error') {
      if (trimmed === 'Send another message' || trimmed === 'Try again') {
        reset()
        setTimeout(() => addBotMessage("Sure! What's your name?", undefined, 400), 100)
        setStep('name')
      } else if (trimmed === 'Close chat') {
        setOpen(false)
      }
    }
  }, [step, name, email, subject, addBotMessage, reset])

  const handleSend = () => processInput(input)
  const handleChip = (chip: string) => processInput(chip)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSend()
  }

  const handleOpen = () => {
    setOpen(true)
    setMinimized(false)
    setUnread(0)
  }

  const handleClose = () => {
    setOpen(false)
    setMinimized(false)
  }

  const inputPlaceholder =
    step === 'name' ? 'Your name…'
    : step === 'email' ? 'your@email.com'
    : step === 'subject' ? 'Pick one above or type…'
    : step === 'message' ? 'Type your message…'
    : ''

  const showInput = step === 'name' || step === 'email' || step === 'subject' || step === 'message'

  return (
    <>
      {/* ── Chat Panel ── */}
      <div
        className={`fixed bottom-24 right-4 sm:right-6 z-[150] w-[22rem] sm:w-96 transition-all duration-300 origin-bottom-right ${
          open && !minimized
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-95 pointer-events-none'
        }`}
        role="dialog"
        aria-label="Chat with Aishwarya"
        aria-modal="true"
      >
        <div className="rounded-2xl overflow-hidden shadow-2xl shadow-primary/25 border border-border bg-background flex flex-col">

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-primary to-accent text-white">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">A</div>
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">Aishwarya H M</p>
                <p className="text-[10px] opacity-80">AI/ML Engineer · Usually replies in &lt;48h</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={reset}
                aria-label="Restart conversation"
                title="Restart"
                className="p-1.5 hover:bg-white/20 rounded-lg transition"
              >
                <RotateCcw size={13} />
              </button>
              <button
                onClick={() => setMinimized(true)}
                aria-label="Minimize chat"
                className="p-1.5 hover:bg-white/20 rounded-lg transition"
              >
                <Minus size={14} />
              </button>
              <button
                onClick={handleClose}
                aria-label="Close chat"
                className="p-1.5 hover:bg-white/20 rounded-lg transition"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex flex-col gap-3 p-4 h-72 overflow-y-auto bg-secondary/10 scroll-smooth">
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.from === 'visitor' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.from === 'visitor'
                      ? 'bg-primary text-primary-foreground rounded-br-sm'
                      : 'bg-card border border-border text-foreground rounded-bl-sm shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
                {/* Quick-reply chips */}
                {msg.chips && msg.from === 'bot' && i === messages.length - 1 && step !== 'done' && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                    {msg.chips.map((chip) => (
                      <button
                        key={chip}
                        onClick={() => handleChip(chip)}
                        className="px-3 py-1.5 text-xs rounded-full border border-primary/40 text-primary bg-primary/5 hover:bg-primary/15 transition font-medium"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="flex items-start">
                <div className="bg-card border border-border px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:0ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}

            {step === 'done' && (
              <div className="flex items-center justify-center gap-2 text-xs text-green-600 dark:text-green-400 font-medium mt-1">
                <CheckCircle2 size={13} />
                Message delivered to Aishwarya
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          {showInput && (
            <div className="flex items-center gap-2 px-3 py-3 border-t border-border bg-background">
              {step === 'email' && <Mail size={15} className="text-muted-foreground flex-shrink-0" />}
              <input
                ref={inputRef}
                type={step === 'email' ? 'email' : 'text'}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={inputPlaceholder}
                maxLength={step === 'message' ? 1000 : 100}
                className="flex-1 bg-secondary/40 rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring border border-border transition"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || step === 'sending'}
                aria-label="Send"
                className="p-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {step === 'sending'
                  ? <Loader2 size={15} className="animate-spin" />
                  : <Send size={15} />
                }
              </button>
            </div>
          )}

          {/* Footer branding */}
          <div className="px-4 py-2 border-t border-border/50 bg-background">
            <p className="text-[10px] text-muted-foreground text-center">
              Powered by portfolio chat · Messages go directly to Aishwarya
            </p>
          </div>
        </div>
      </div>

      {/* ── Minimized bar ── */}
      {open && minimized && (
        <button
          onClick={() => setMinimized(false)}
          className="fixed bottom-24 right-4 sm:right-6 z-[150] flex items-center gap-3 px-4 py-3 rounded-2xl bg-background border border-border shadow-lg hover:border-primary/50 transition"
        >
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold">A</div>
          <span className="text-sm font-medium text-foreground">Chat with Aishwarya</span>
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </button>
      )}

      {/* ── Bubble ── */}
      {!open && (
        <button
          onClick={handleOpen}
          aria-label="Open chat"
          className="fixed bottom-6 right-4 sm:right-6 z-[150] flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/40 hover:scale-110 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <MessageCircle size={24} />
          {unread > 1 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-background">
              {unread > 9 ? '9+' : unread}
            </span>
          )}
          <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-white animate-pulse" aria-hidden="true" />
        </button>
      )}
    </>
  )
}
