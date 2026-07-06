'use client'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LANGUAGES, QUICK_QUESTIONS, WELCOME_MESSAGES } from '@/lib/languages'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function ChatInterface() {
  const [language, setLanguage] = useState('te')
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showQuick, setShowQuick] = useState(true)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  // Set welcome message when language changes
  useEffect(() => {
    setMessages([{
      role: 'assistant',
      content: WELCOME_MESSAGES[language] || WELCOME_MESSAGES.en,
      timestamp: new Date(),
    }])
    setShowQuick(true)
  }, [language])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return
    setShowQuick(false)

    const userMsg: Message = { role: 'user', content: text.trim(), timestamp: new Date() }
    const updated = [...messages, userMsg]
    setMessages(updated)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          messages: updated.map(m => ({ role: m.role, content: m.content })),
        }),
      })
      const data = await res.json()
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.reply || data.error || 'Error occurred',
        timestamp: new Date(),
      }])
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Network error. Please try again.',
        timestamp: new Date(),
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  const currentLang = LANGUAGES.find(l => l.code === language)!

  const placeholders: Record<string, string> = {
    te: 'మీ ప్రశ్న టైప్ చేయండి...',
    hi: 'अपना सवाल टाइप करें...',
    kn: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ...',
    ta: 'உங்கள் கேள்வியை தட்டச்சு செய்யுங்கள்...',
    en: 'Ask your farming question...',
  }

  const sendLabels: Record<string, string> = {
    te: 'పంపు', hi: 'भेजें', kn: 'ಕಳಿಸು', ta: 'அனுப்பு', en: 'Send',
  }

  return (
    <div className="flex flex-col h-full">

      {/* ── Language Selector ── */}
      <div className="flex-shrink-0 p-4 border-b border-harvest/10">
        <div className="flex items-center gap-1 flex-wrap">
          {LANGUAGES.map(lang => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`lang-btn text-xs px-3 py-1.5 rounded-full font-semibold transition-all ${language === lang.code ? 'active' : 'text-grain/50'}`}
            >
              {lang.flag} {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Messages ── */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-leaf/30 border border-leaf/40 flex items-center justify-center text-sm flex-shrink-0 mr-2 mt-1">
                  🌾
                </div>
              )}

              <div className={`max-w-[80%] ${msg.role === 'user' ? 'bubble-farmer' : 'bubble-ai'} px-4 py-3`}>
                <p className="text-sm text-grain/90 leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                <div className="text-xs text-grain/30 mt-1.5 text-right">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-harvest/20 border border-harvest/40 flex items-center justify-center text-sm flex-shrink-0 ml-2 mt-1">
                  👨‍🌾
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Loading indicator */}
        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="w-8 h-8 rounded-full bg-leaf/30 border border-leaf/40 flex items-center justify-center text-sm flex-shrink-0 mr-2">
              🌾
            </div>
            <div className="bubble-ai px-4 py-3 flex items-center gap-2">
              <div className="typing-dot" />
              <div className="typing-dot" />
              <div className="typing-dot" />
            </div>
          </motion.div>
        )}

        {/* Quick questions */}
        <AnimatePresence>
          {showQuick && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-2"
            >
              <p className="text-xs text-grain/40 text-center">
                {language === 'te' ? '⬇️ త్వరగా అడగండి' :
                 language === 'hi' ? '⬇️ जल्दी पूछें' : '⬇️ Quick questions'}
              </p>
              {(QUICK_QUESTIONS[language] || QUICK_QUESTIONS.en).map((q, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => sendMessage(q)}
                  className="w-full text-left text-xs text-grain/70 hover:text-harvest bg-white/5 hover:bg-harvest/10 border border-white/10 hover:border-harvest/30 rounded-xl px-4 py-2.5 transition-all duration-200"
                >
                  {q}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} />
      </div>

      {/* ── Input Area ── */}
      <div className="flex-shrink-0 p-4 border-t border-harvest/10">
        <div className="flex gap-2 items-end">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder={placeholders[language] || placeholders.en}
              rows={1}
              className="w-full bg-white/5 border border-harvest/20 focus:border-harvest/60 text-grain text-sm rounded-2xl px-4 py-3 resize-none outline-none transition-all duration-200 placeholder:text-grain/30"
              style={{ maxHeight: '120px', overflowY: 'auto' }}
              onInput={e => {
                const t = e.currentTarget
                t.style.height = 'auto'
                t.style.height = Math.min(t.scrollHeight, 120) + 'px'
              }}
              disabled={loading}
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className="flex-shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-soil transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: 'linear-gradient(135deg, #f5a623, #ffd700)' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </motion.button>
        </div>
        <div className="flex items-center justify-between mt-2 px-1">
          <p className="text-xs text-grain/25">
            {currentLang.flag} {currentLang.name} mode • Enter to send
          </p>
          <button
            onClick={() => setShowQuick(v => !v)}
            className="text-xs text-harvest/50 hover:text-harvest transition-colors"
          >
            {showQuick ? '▲ Hide' : '▼ Quick Q'}
          </button>
        </div>
      </div>
    </div>
  )
}
