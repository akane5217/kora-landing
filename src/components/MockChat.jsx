import { useState, useEffect, useCallback } from 'react'
import { Bot, Send } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const messages = [
  { id: 1, from: 'user', text: '附近有什么好吃的？' },
  { id: 2, from: 'bot', text: '推荐你去富民路一带，有不少本地人常去的本帮菜馆。「老吉士」的红烧肉和蟹粉豆腐很地道，人均 100-150。' },
  { id: 3, from: 'user', text: '怎么过去？远吗？' },
  { id: 4, from: 'bot', text: '步行约 15 分钟，骑车 5 分钟就到。要发导航给你吗？📍' },
]

export default function MockChat() {
  const [visibleCount, setVisibleCount] = useState(0)
  const [showTyping, setShowTyping] = useState(false)
  const [started, setStarted] = useState(false)

  const runSequence = useCallback(() => {
    setVisibleCount(0)
    setShowTyping(false)

    const sequence = [
      { action: 'user', index: 0, delay: 600 },
      { action: 'typing', delay: 1800 },
      { action: 'bot', index: 1, delay: 3400 },
      { action: 'user', index: 2, delay: 4800 },
      { action: 'typing', delay: 5800 },
      { action: 'bot', index: 3, delay: 7400 },
    ]

    const timers = sequence.map(({ action, index, delay }) =>
      setTimeout(() => {
        if (action === 'user') setVisibleCount(index + 1)
        else if (action === 'typing') setShowTyping(true)
        else if (action === 'bot') {
          setShowTyping(false)
          setVisibleCount(index + 1)
        }
      }, delay)
    )

    return timers
  }, [])

  useEffect(() => {
    const timers = runSequence()
    const loop = setInterval(() => {
      const t = runSequence()
      return () => t.forEach(clearTimeout)
    }, 9000)

    return () => {
      timers.forEach(clearTimeout)
      clearInterval(loop)
    }
  }, [runSequence])

  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: text */}
          <div>
            <ScrollReveal>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
                聊天就是服务
              </h2>
              <p className="text-lg text-gray-500 leading-relaxed mb-8">
                不需要菜单、不需要按钮、不需要学习。就像跟朋友聊天一样，问什么答什么，简单直接。
              </p>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <ul className="space-y-4">
                {[
                  '🗣️ 自然语言对话，不需要任何指令',
                  '📍 基于你的问题给出具体推荐',
                  '⚡ 从提问到得到答案，不超过 10 秒',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs mt-0.5">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          {/* Right: chat mockup */}
          <ScrollReveal delay={200}>
            <div className="max-w-sm mx-auto lg:mx-0 bg-[#0c1421] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-gray-800">
              {/* Chat header */}
              <div className="bg-[#1a2332] px-4 py-3 flex items-center gap-3 border-b border-gray-800">
                <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-white text-sm font-semibold">KORA</div>
                  <div className="text-green-400 text-xs">在线</div>
                </div>
              </div>

              {/* Messages area */}
              <div className="p-4 space-y-3 min-h-[340px]">
                {messages.map((msg, i) => (
                  <div
                    key={msg.id}
                    className={`transition-all duration-500 ease-out ${
                      i < visibleCount
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-3'
                    }`}
                  >
                    {msg.from === 'user' ? (
                      <div className="flex justify-end">
                        <div className="bg-blue-500 text-white px-4 py-2.5 rounded-2xl rounded-br-md max-w-[85%] text-sm leading-relaxed shadow-sm">
                          {msg.text}
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <div className="w-7 h-7 rounded-full bg-blue-500 flex-shrink-0 flex items-center justify-center mt-0.5">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div className="bg-[#1e2a3a] text-gray-100 px-4 py-2.5 rounded-2xl rounded-bl-md max-w-[85%] text-sm leading-relaxed">
                          {msg.text}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Typing indicator */}
                <div
                  className={`flex gap-2 transition-all duration-300 ${
                    showTyping ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                  }`}
                >
                  <div className="w-7 h-7 rounded-full bg-blue-500 flex-shrink-0 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-[#1e2a3a] rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1">
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-typing" />
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-typing" style={{ animationDelay: '160ms' }} />
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-typing" style={{ animationDelay: '320ms' }} />
                  </div>
                </div>
              </div>

              {/* Input bar */}
              <div className="border-t border-gray-800 px-4 py-3 flex items-center gap-2 bg-[#0c1421]">
                <div className="flex-1 bg-[#1a2332] text-gray-500 rounded-full px-4 py-2 text-sm border border-gray-800 select-none">
                  输入消息...
                </div>
                <button className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 hover:bg-blue-600 transition-colors">
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
