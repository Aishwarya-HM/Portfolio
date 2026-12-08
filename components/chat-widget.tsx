'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Loader2, CheckCircle2 } from 'lucide-react'

interface Message {
  from: 'visitor' | 'bot'
  text: string
}

const BOT_GREETING: Message = {
  from: 'bot',
  text: "Hi! 👋 I'm Aishwarya's portfolio assistant. Leave your name and message — she'll get back to you shortly!",
}

type Step = 'idle' | 'name' | 'message' | 'sending' | 'done' | 'error'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<Step>('idle')
  const [messages, setMessages] = useState<Message[]>([BOT_GREETING])
  const [name, setName] = useState('')
  const [input, setInput] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Focus input when panel opens
  useEffect(() => {
    if (open && step !== 'sending' && step !== 'done') {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open, step])

  // Start the conversation flow when opened
  useEffect(() => {
    if (open && step === 'idle') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMessages([BOT_GREETING])
      setTimeout(() => {
        setMessages((prev) => [...prev, { from: 'bot', text: "What's your name?" }])
        setStep('name')
      }, 600)
    }
  }, [open, step])

  const handleSend = async () => {
    const val = input.trim()
    if (!val) return

    setInput('')
    setMessages((prev) => [...prev, { from: 'visitor', text: val }])

    if (step === 'name') {
      setName(val)
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { from: 'bot', text: `Nice to meet you, ${val}! What would you like to say to Aishwarya?` },
        ])
        setStep('message')
        setTimeout(() => inputRef.current?.focus(), 50)
      }, 400)
    } else if (step === 'message') {
      setStep('sending')

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email: `chat-widget@portfolio (no email)`,
            message: val,
          }),
        })
        if (!res.ok) throw new Error('send failed')
        setMessages((prev) => [
          ...prev,
          {
            from: 'bot',
            text: `✅ Got it! Aishwarya will be notified. Have a great day, ${name}!`,
          },
        ])
        setStep('done')
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            from: 'bot',
            text: "Sorry, something went wrong. Please try the contact form below instead.",
          },
        ])
        setStep('error')
      }
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSend()
  }

  const handleClose = () => {
    setOpen(false)
    // Reset after close animation
    setTimeout(() => {
      setStep('idle')
      setMessages([BOT_GREETING])
      setName('')
      setInput('')
    }, 300)
  }

  const placeholder =
    step === 'name' ? 'Your name…'
    : step === 'message' ? 'Your message…'
    : ''

  return (
    <>
      {/* Panel */}
      <div
        className={`fixed bottom-24 right-4 sm:right-6 z-[150] w-80 sm:w-96 transition-all duration-300 ${
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        role="dialog"
        aria-label="Chat with Aishwarya"
        aria-modal="true"
      >
        <div className="rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 border border-border bg-background flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-semibold">Chat with Aishwarya</span>
            </div>
            <button
              onClick={handleClose}
              aria-label="Close chat"
              className="p-1 hover:bg-white/20 rounded-lg transition"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex flex-col gap-3 p-4 h-64 overflow-y-auto bg-secondary/20">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.from === 'visitor' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                    msg.from === 'visitor'
                      ? 'bg-primary text-primary-foreground rounded-br-sm'
                      : 'bg-card border border-border text-foreground rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {step === 'sending' && (
              <div className="flex justify-start">
                <div className="bg-card border border-border px-3 py-2 rounded-2xl rounded-bl-sm flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Sending…</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          {(step === 'name' || step === 'message') && (
            <div className="flex items-center gap-2 px-3 py-3 border-t border-border bg-background">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                maxLength={500}
                className="flex-1 bg-secondary/40 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring border border-border"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                aria-label="Send message"
                className="p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </div>
          )}

          {step === 'done' && (
            <div className="flex items-center justify-center gap-2 px-4 py-3 border-t border-border bg-background text-sm text-muted-foreground">
              <CheckCircle2 size={15} className="text-green-500" />
              Message delivered
            </div>
          )}

          {step === 'error' && (
            <div className="px-4 py-3 border-t border-border bg-background">
              <a
                href="#contact"
                onClick={handleClose}
                className="text-sm text-primary underline"
              >
                Try the contact form →
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Bubble */}
      <button
        onClick={() => (open ? handleClose() : setOpen(true))}
        aria-label={open ? 'Close chat' : 'Open chat'}
        className="fixed bottom-6 right-4 sm:right-6 z-[150] flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/40 hover:bg-primary/90 transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {open
          ? <X size={22} />
          : <MessageCircle size={24} />
        }
        {/* Unread dot — shows when closed */}
        {!open && (
          <span className="absolute top-1 right-1 w-3 h-3 rounded-full bg-green-400 border-2 border-primary animate-pulse" aria-hidden="true" />
        )}
      </button>
    </>
  )
}
