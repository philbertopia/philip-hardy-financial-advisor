export default function BetterWay() {
  const items = [
    {
      icon: '💬',
      title: 'Better conversations',
      description: "I'll meet you where you are. I'll ask deeper questions, and listen closely, to understand your goals and priorities, and how you think about money. My expertise will help uncover your blind spots and opportunities that might otherwise get overlooked.",
    },
    {
      icon: '🎯',
      title: 'Better solutions',
      description: 'Each recommendation—which could include options from our exclusive portfolio of financial products—is designed to meet you where you are, at every stage in your life, identifying and addressing any gaps we find along the way.',
    },
    {
      icon: '✨',
      title: 'Better outcomes',
      description: "Watch your money take you further with a plan that's built specifically around your needs and no one else's. Independent analysis has shown that clients who follow a comprehensive approach to financial planning experienced better outcomes.",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container">
        <h2 className="section-title">
          What a Better Way to Money<sup>®</sup> Means for You
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg text-center"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-nm-blue mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
