import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const faqs = [
  {
    q: 'KORA 收费吗？',
    a: '不收费。KORA 目前完全免费，你可以无限次提问，没有任何隐藏费用。未来如果推出付费功能，会提前告知所有用户。',
  },
  {
    q: '需要注册账号吗？',
    a: '不需要。你唯一需要的就是一个 Telegram 账号。不需要额外注册 KORA 账号，不需要填写任何个人信息，打开就能用。',
  },
  {
    q: '在中国使用需要 VPN 吗？',
    a: 'Telegram 在中国大陆需要 VPN 才能访问。如果你已经可以正常使用 Telegram，KORA 就可以直接使用，无需任何额外设置。',
  },
  {
    q: 'KORA 的回答准确吗？',
    a: 'KORA 基于 AI 生成建议，会尽力提供准确的信息，但推荐仅供参考。餐厅的营业时间、价格等信息可能会有变动，建议出发前自行确认。',
  },
  {
    q: 'KORA 支持哪些城市？',
    a: 'KORA 覆盖中国主要城市，包括北京、上海、广州、深圳、成都、杭州、西安、重庆、南京等。即使在小城市，KORA 也会尽力提供有用的信息和建议。',
  },
  {
    q: '我的聊天记录安全吗？',
    a: 'KORA 不会存储你的个人身份信息。你的对话仅用于提供即时回复，不会被分享给第三方。建议不要在对话中发送敏感个人信息。',
  },
]

function FAQItem({ faq, isOpen, onClick }) {
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={onClick}
        className="w-full text-left py-5 flex items-center justify-between gap-4 group cursor-pointer"
      >
        <span className="text-base sm:text-lg font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
          {faq.q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-blue-600' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-60 pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-gray-500 leading-relaxed">{faq.a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-20 sm:py-32 px-4 sm:px-6 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
              常见问题
            </h2>
            <p className="text-gray-500">
              关于 KORA，你可能想知道的。
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 sm:px-6">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
