import { Search, MessageSquare, Send } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const steps = [
  {
    number: '01',
    icon: Send,
    title: '打开 Telegram',
    description: '在手机上打开 Telegram 应用。没有的话，去应用商店免费下载一个，一分钟搞定。',
  },
  {
    number: '02',
    icon: Search,
    title: '搜索 KORA',
    description: (
      <>
        在 Telegram 顶部的搜索框输入{' '}
        <code className="px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded text-sm font-mono font-semibold">
          @Kora_china_bot
        </code>
        ，点击即可进入对话。
      </>
    ),
  },
  {
    number: '03',
    icon: MessageSquare,
    title: '像聊天一样提问',
    description: '输入你想问的问题，比如"上海哪里有好吃的生煎？"，KORA 会在几秒内回复你。',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-32 px-4 sm:px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
              三步开始使用
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              不需要注册新账号、不需要下载新应用。三分钟，就能开始。
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <ScrollReveal key={i} delay={i * 150}>
              <div className="relative text-center">
                {/* Number badge */}
                <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-xl font-bold mx-auto mb-5 shadow-lg shadow-blue-200">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-blue-600" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>

                {/* Connector line (desktop only) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-[calc(50%+2rem)] w-[calc(100%-4rem)]">
                    <div className="relative h-px bg-gray-200">
                      <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-400" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom hint */}
        <ScrollReveal delay={400}>
          <div className="mt-14 text-center">
            <div className="inline-flex items-center gap-3 px-5 py-3 bg-white rounded-full border border-gray-200 shadow-sm">
              <span className="text-gray-500 text-sm">🔍 在 Telegram 搜索</span>
              <code className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-mono text-sm font-semibold">
                @Kora_china_bot
              </code>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
