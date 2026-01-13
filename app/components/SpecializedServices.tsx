'use client'

export default function SpecializedServices() {
  const specializedServices = [
    {
      icon: '🤖',
      title: 'Quantitative Trading & Automation',
      description: 'As a quantitative developer, I help clients automate their investment strategies using code and no-code solutions.',
      features: [
        'Custom algorithmic trading systems',
        'Automated investment strategy development',
        'Code and no-code automation solutions',
        'Backtesting and strategy optimization',
        'Integration with trading platforms',
      ],
      link: 'Learn about automation →',
    },
    {
      icon: '₿',
      title: 'Crypto & Digital Assets',
      description: 'Deep understanding of cryptocurrency markets and digital asset strategies for modern portfolios.',
      features: [
        'Cryptocurrency investment strategies',
        'Digital asset portfolio management',
        'Blockchain technology insights',
        'Risk management for crypto assets',
        'Tax-efficient crypto strategies',
      ],
      link: 'Explore crypto strategies →',
    },
    {
      icon: '📚',
      title: 'Day Trading Education',
      description: 'Learn day trading fundamentals and advanced techniques from an experienced quantitative developer.',
      features: [
        'Day trading fundamentals and strategies',
        'Technical analysis and chart reading',
        'Risk management for active traders',
        'Trading psychology and discipline',
        'Platform setup and automation',
      ],
      link: 'Start learning →',
    },
    {
      icon: '🎨',
      title: 'Art Market Advisory',
      description: 'MFA from New York Academy of Art. Active in the art world with deep understanding of art market dynamics.',
      features: [
        'Art investment strategies',
        'Art market analysis and trends',
        'Collection management and valuation',
        'Art as alternative asset class',
        'Gallery and artist relationships',
      ],
      link: 'Explore art investing →',
    },
  ]

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <h2 className="section-title">Specialized Expertise</h2>
        <p className="text-center text-lg text-gray-700 mb-12 max-w-3xl mx-auto">
          Beyond traditional financial planning, I bring unique expertise in quantitative trading, 
          cryptocurrency, automation, and art market advisory to help you navigate modern investment opportunities.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {specializedServices.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100"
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
