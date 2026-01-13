'use client'

import Image from 'next/image'

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section 
      id="home" 
      className="relative bg-gradient-to-br from-nm-blue to-nm-dark-blue text-white py-24 md:py-32 text-center mt-16 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-img.png"
          alt="Hudson Valley landscape with financial growth elements"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-nm-blue/85 via-nm-blue/75 to-nm-dark-blue/85"></div>
      </div>
      
      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Expert Financial Planning in the<br />
            <span className="text-nm-gold">Hudson Valley</span>
          </h1>
          <p className="text-xl md:text-2xl mb-4 font-medium">
            I'm Philip Hardy, your Northwestern Mutual Financial Advisor
          </p>
          <p className="text-lg md:text-xl mb-2 opacity-95">
            Serving families and businesses throughout the Hudson Valley River region
          </p>
          <p className="text-base md:text-lg mb-4 opacity-90">
            Quantitative Developer • Crypto Expert • Art Market Advisor
          </p>
          <div className="mb-8 flex items-center justify-center gap-2 text-lg">
            <span className="text-nm-gold">⭐</span>
            <span>Free Consultation • No Obligation • Trusted Advisor</span>
          </div>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <a 
              href="tel:+1-845-293-0007"
              className="btn btn-primary text-lg px-10 py-5"
            >
              📞 Call Now - Free Consultation
            </a>
            <button 
              onClick={() => scrollToSection('contact')}
              className="btn btn-secondary text-lg px-10 py-5"
            >
              Schedule a Meeting
            </button>
          </div>
          <p className="text-sm opacity-80">
            Available Monday-Friday 9am-5pm | Same-day response guaranteed
          </p>
        </div>
      </div>
    </section>
  )
}
