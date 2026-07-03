import ScrollReveal from './ScrollReveal'

const cases = [
  {
    icon: '🧳',
    title: '来中国旅行',
    description: '第一次来中国？告诉 KORA 你的城市和兴趣，它帮你规划行程、推荐景点、了解当地文化和出行方式。',
  },
  {
    icon: '🍜',
    title: '找餐厅 / 咖啡店',
    description: '"附近有什么好吃的？" "有没有安静的咖啡馆？" KORA 给你真实推荐，不是广告榜单。',
  },
  {
    icon: '🗺️',
    title: '本地路线建议',
    description: '不知道一天怎么安排？告诉 KORA 你在哪，它会给你一条合理的路线，不浪费时间。',
  },
  {
    icon: '🛡️',
    title: '避开游客陷阱',
    description: '不想去网红打卡点？KORA 推荐本地人真正喜欢的地方，让你的旅行更有深度。',
  },
  {
    icon: '🚇',
    title: '出行方式推荐',
    description: '地铁、打车、骑车、步行？KORA 会根据距离和城市特点，告诉你最方便的出行方式。',
  },
  {
    icon: '💡',
    title: '本地生活小贴士',
    description: '"这里一般几点吃饭？" "小费需要给吗？" 关于本地生活的常识，KORA 都能回答。',
  },
]

export default function UseCases() {
  return (
    <section id="use-cases" className="py-20 sm:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
              什么时候可以用 KORA？
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              不论是第一次来中国，还是想探索自己城市的新角落，KORA 都能帮到你。
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cases.map((item, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className="flex gap-4 p-5 bg-white rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-md transition-all duration-300 h-full group">
                <div className="text-2xl flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-900 mb-1.5">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
