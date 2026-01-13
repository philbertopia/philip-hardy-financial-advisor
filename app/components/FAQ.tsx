'use client'

import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'How much can I expect to pay for your products and services?',
      answer: "Our pricing for insurance and fees for investing are straightforward, and I'll always be upfront about them. What you pay monthly (or yearly) for our insurance solutions is determined by things like the amount of coverage you need and your age. For an advisory or private wealth management investment account, you'll pay a quarterly fee based on the value of the assets in your account. Our brokerage accounts and services work on a commission for each asset purchased.",
    },
    {
      question: 'How is Northwestern Mutual different from others?',
      answer: "We'll show you a better way to money. It starts with a conversation about your life and questions about what's important to you. My expertise will help reveal blind spots and identify the opportunities that others might overlook. As we work together, I'll tailor your plan from our exclusive portfolio of financial products. Each solution is designed to meet you where you are, at every stage in your life.",
    },
    {
      question: 'What products and services does Northwestern Mutual offer?',
      answer: "Your plan will work its hardest with the right solutions tailored to your goals. You'll have access to our exclusive portfolio of financial products that reinforce each other. Depending on your goals, there's investments to help grow your money, insurance to protect what you've earned, and annuities for extra income when you retire.",
    },
    {
      question: 'How can a financial advisor help me?',
      answer: "I'll be your trusted partner who'll help you reach your goals, no matter how big or small. I'll ask deeper questions and listen closely to fully understand your priorities. With a holistic view of your financial picture in focus, I'll tailor your plan with our exclusive portfolio of financial products. Each solution is designed to meet you where you are, at every stage in your life.",
    },
    {
      question: 'What is a financial plan, exactly?',
      answer: "A financial plan will help you make the most of what you have, no matter how much you have, so you can live the life you've always wanted. It takes into account all of your goals, shows you what it'll take to get there, the progress you've already made, any gaps you might have, and your opportunities. Your plan starts with a conversation with me. I'll ask deeper questions and listen closely to fully understand your goals and what's most important to you.",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container">
        <h2 className="section-title">Questions? I've Got Answers</h2>
        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white mb-4 rounded-lg shadow-md overflow-hidden"
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center font-semibold text-nm-blue hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span>{faq.question}</span>
                <span className={`text-2xl text-nm-gold transition-transform ${openIndex === index ? 'rotate-45' : ''}`}>
                  +
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
