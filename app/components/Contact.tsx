'use client'

import { FormEvent, useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: 'Thank you for your message! I will get back to you soon.',
        })
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          message: '',
        })
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'Something went wrong. Please try again.',
        })
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'Failed to send message. Please try again later.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container">
        <h2 className="section-title">Ready to Feel Better About Your Money?</h2>
        <p className="text-center text-xl text-gray-600 mb-12">
          It's easy to get started—no commitment, just a better conversation.
        </p>
        <div className="max-w-5xl mx-auto">
          <div className="bg-nm-gold/10 border-l-4 border-nm-gold p-4 mb-8 rounded">
            <p className="font-semibold text-nm-blue mb-1">
              🎯 Limited Availability This Month
            </p>
            <p className="text-sm text-gray-700">
              Book your free consultation now - only 5 spots remaining this month
            </p>
          </div>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-nm-blue mb-6">Get in Touch</h3>
            <div className="mb-8">
              <p className="text-lg font-semibold mb-1">Philip Hardy</p>
              <p className="text-gray-600 mb-1">Financial Advisor</p>
              <p className="text-gray-600 mb-1">Northwestern Mutual</p>
              <p className="text-nm-blue font-semibold mt-4">Serving the Hudson Valley River region</p>
            </div>
            <div className="space-y-3">
              <p>
                <span className="mr-2">📧</span>
                <a href="mailto:philip.hardy@nm.com" className="text-nm-blue hover:underline">
                  philip.hardy@nm.com
                </a>
              </p>
              <p>
                <span className="mr-2">📞</span>
                <a href="tel:+1-845-293-0007" className="text-nm-blue hover:underline">
                  (845) 293-0007
                </a>
              </p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="firstName" className="block mb-2 font-medium text-gray-900">
                First Name *
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-nm-blue focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block mb-2 font-medium text-gray-900">
                Last Name *
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-nm-blue focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="email" className="block mb-2 font-medium text-gray-900">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-nm-blue focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block mb-2 font-medium text-gray-900">
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-nm-blue focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="message" className="block mb-2 font-medium text-gray-900">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-nm-blue focus:border-transparent"
              />
            </div>
            {submitStatus.type && (
              <div
                className={`p-4 rounded-lg mb-4 ${
                  submitStatus.type === 'success'
                    ? 'bg-green-50 border border-green-200 text-green-800'
                    : 'bg-red-50 border border-red-200 text-red-800'
                }`}
              >
                {submitStatus.message}
              </div>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
