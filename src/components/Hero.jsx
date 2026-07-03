import { ArrowRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-24 pb-16 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {/* Top-right blue glow */}
        <div
          className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[120px] opacity-60"
        />
        {/* Bottom-left blue glow */}
        <div
          className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-blue-100 rounded-full blur-[100px] opacity-40"
        />
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(#e5e7eb 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 20%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 20%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        {/* Status badge */}
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
            </span>
            现已上线 Telegram
          </div>
        </ScrollReveal>

        {/* Main heading */}
        <ScrollReveal delay={100}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance mb-6 leading-[1.1]">
            <span className="text-gray-900">在中国旅行，</span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
              有个 AI 本地朋友
            </span>
          </h1>
        </ScrollReveal>

        {/* Subtitle */}
        <ScrollReveal delay={200}>
          <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-10 text-balance leading-relaxed">
            KORA 是你的 Telegram AI 本地助手。像聊天一样提问，获取真实的本地推荐 ——
            餐厅、路线、体验，像一个真正了解当地的朋友。
          </p>
        </ScrollReveal>

        {/* CTA buttons */}
        <ScrollReveal delay={300}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://t.me/Kora_china_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-8 py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.46-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.015-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.441-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.015 3.333-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.141.119.098.152.229.169.322.016.094.036.306.02.472z"/>
              </svg>
              在 Telegram 打开
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-8 py-4 text-gray-600 font-medium rounded-full hover:bg-gray-100 transition-colors"
            >
              了解更多
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </ScrollReveal>

        {/* Bot handle hint */}
        <ScrollReveal delay={500}>
          <p className="mt-8 text-sm text-gray-400">
            Telegram 搜索{' '}
            <code className="px-2 py-0.5 bg-gray-100 rounded text-gray-600 font-mono text-xs">
              @Kora_china_bot
            </code>
            {' '}即可使用
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
