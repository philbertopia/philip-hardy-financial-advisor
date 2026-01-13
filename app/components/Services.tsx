'use client'

export default function Services() {
  const services = [
    {
      icon: '📊',
      title: 'Financial Planning',
      description: "Better conversations lead to better outcomes. Together, we'll create a comprehensive plan that:",
      features: [
        'Meets you where you are right now',
        'Includes solutions designed for your specific goals and priorities',
        'Is personalized to perform and evolve over time',
      ],
      link: "Let's start planning →",
    },
    {
      icon: '🛡️',
      title: 'Insurance',
      description: "You've built too much to let the unexpected knock you off course. I'll help you:",
      features: [
        'Strengthen your plan with the right life insurance',
        'Safeguard your income with disability insurance',
        'Be ready with a long-term care plan',
      ],
      link: 'Get insurance →',
    },
    {
      icon: '📈',
      title: 'Investments',
      description: 'Grow your money through better conversations and carefully selected opportunities:',
      features: [
        'Investment advisory services',
        'Brokerage accounts and services',
        'Exclusive market commentary',
      ],
      link: 'Start investing →',
    },
    {
      icon: '🤖',
      title: 'Trading Automation & Education',
      description: 'Quantitative developer specializing in automated trading strategies, day trading education, and crypto investments.',
      features: [
        'Automated investment strategy development',
        'Day trading education and mentorship',
        'Cryptocurrency and digital asset strategies',
        'Code and no-code automation solutions',
      ],
      link: 'Explore automation →',
    },
  ]

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container">
        <h2 className="section-title">How I Can Help You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-nm-blue mb-4">{service.title}</h3>
              <p className="text-gray-700 mb-4">{service.description}</p>
              <ul className="list-none mb-6 space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-nm-gold mr-2 font-bold">✓</span>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={scrollToContact}
                className="text-nm-blue font-semibold hover:underline"
              >
                {service.link}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
