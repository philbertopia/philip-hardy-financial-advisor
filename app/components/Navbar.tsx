'use client'

import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 bg-white shadow-md z-50 transition-shadow duration-300 ${isScrolled ? 'shadow-lg' : ''}`}>
      <div className="container py-4">
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-lg font-semibold text-nm-blue tracking-wide">
              Northwestern Mutual
            </span>
            <span className="text-sm text-gray-600 font-medium">
              Philip Hardy
            </span>
          </div>
          
          <ul className={`hidden md:flex gap-8 items-center`}>
            <li>
              <button 
                onClick={() => scrollToSection('home')}
                className="text-gray-900 font-medium hover:text-nm-blue transition-colors"
              >
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-gray-900 font-medium hover:text-nm-blue transition-colors"
              >
                Services
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-gray-900 font-medium hover:text-nm-blue transition-colors"
              >
                About
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-gray-900 font-medium hover:text-nm-blue transition-colors"
              >
                Contact
              </button>
            </li>
            <li>
              <a 
                href="tel:+1-845-293-0007"
                className="bg-nm-gold text-nm-blue px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
              >
                📞 Call Now
              </a>
            </li>
          </ul>

          <button
            className="md:hidden flex flex-col gap-1.5"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-nm-blue transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-nm-blue transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-nm-blue transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden mt-4 transition-all duration-300 ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <ul className="flex flex-col gap-4">
            <li>
              <button 
                onClick={() => scrollToSection('home')}
                className="text-gray-900 font-medium hover:text-nm-blue transition-colors"
              >
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-gray-900 font-medium hover:text-nm-blue transition-colors"
              >
                Services
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-gray-900 font-medium hover:text-nm-blue transition-colors"
              >
                About
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-gray-900 font-medium hover:text-nm-blue transition-colors"
              >
                Contact
              </button>
            </li>
            <li>
              <a 
                href="tel:+1-845-293-0007"
                className="bg-nm-gold text-nm-blue px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors block text-center"
              >
                📞 Call Now
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
