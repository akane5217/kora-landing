export default function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 border-t border-gray-100">
      <div className="max-w-6xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">K</span>
            </div>
            <span className="text-gray-900 font-semibold">KORA</span>
          </a>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a href="#what-is" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
              介绍
            </a>
            <a href="#how-it-works" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
              使用
            </a>
            <a href="#faq" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
              常见问题
            </a>
          </div>

          {/* Telegram CTA */}
          <a
            href="https://t.me/Kora_china_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0088CC] text-white font-medium rounded-full hover:bg-[#0077B5] transition-colors text-sm shadow-sm"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.46-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.015-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.441-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.015 3.333-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.141.119.098.152.229.169.322.016.094.036.306.02.472z"/>
            </svg>
            @Kora_china_bot
          </a>
        </div>

        {/* Disclaimer */}
        <div className="text-center text-sm text-gray-400 space-y-1.5 max-w-2xl mx-auto leading-relaxed">
          <p>
            KORA 是一个 AI 助手，所有建议由人工智能生成，仅供参考。
            请以实际情况为准，出行前自行确认信息。
          </p>
          <p>
            © {new Date().getFullYear()} KORA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
