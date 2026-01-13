'use client'

export default function Resources() {
  const resources = [
    {
      title: "5 Questions to Ask Before Choosing a Financial Advisor",
      description: "Learn what to look for when selecting a financial advisor who's right for you.",
      type: "Article"
    },
    {
      title: "Retirement Planning Checklist for Hudson Valley Residents",
      description: "A comprehensive guide to planning for retirement in the Hudson Valley area.",
      type: "Guide"
    },
    {
      title: "Understanding Life Insurance: A Beginner's Guide",
      description: "Everything you need to know about life insurance and how it fits into your financial plan.",
      type: "Guide"
    }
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
        <h2 className="section-title">Free Financial Resources</h2>
        <p className="text-center text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
          Access free guides and resources to help you make informed financial decisions
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow cursor-pointer"
            >
              <span className="text-xs font-semibold text-nm-blue uppercase tracking-wide">
                {resource.type}
              </span>
              <h3 className="text-xl font-bold text-nm-blue mt-2 mb-3">
                {resource.title}
              </h3>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              <button
                onClick={scrollToContact}
                className="text-nm-blue font-semibold hover:underline"
              >
                Download Free Guide →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
