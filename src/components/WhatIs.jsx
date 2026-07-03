import { MessageCircle, MapPin, Zap, Smile } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const features = [
  {
    icon: MessageCircle,
    title: '像聊天一样简单',
    description: '不需要学习任何操作。打开 Telegram，像跟朋友聊天一样提问，KORA 就会给你答案。',
  },
  {
    icon: MapPin,
    title: '本地化真实推荐',
    description: '不是冷冰冰的地图搜索结果。KORA 像一个了解本地的朋友，告诉你哪里值得去、什么值得吃。',
  },
  {
    icon: Zap,
    title: '即时响应，随时在线',
    description: '不用等待、不用排队。任何时候提问，KORA 都会在几秒内给你回应。',
  },
  {
    icon: Smile,
    title: '避开游客陷阱',
    description: 'KORA 推荐本地人真正会去的餐厅和景点，而不是那些只出现在旅游攻略里的热门打卡点。',
  },
]

export default function WhatIs() {
  return (
    <section id="what-is" className="py-20 sm:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
              KORA 是什么？
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              KORA 是一个运行在 Telegram 上的 AI 本地助手。
              它像一个住在你手机里的本地朋友，随时回答你的问题。
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300 h-full">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <feature.icon className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
