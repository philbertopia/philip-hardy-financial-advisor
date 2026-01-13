export default function LocalSEO() {
  const cities = [
    'Poughkeepsie', 'Kingston', 'Newburgh', 'Beacon', 'Middletown',
    'New Paltz', 'Highland', 'Wappingers Falls', 'Fishkill', 'Hyde Park'
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container">
        <h2 className="section-title">Serving the Hudson Valley Region</h2>
        <p className="text-center text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
          As a Northwestern Mutual Financial Advisor, I proudly serve clients throughout the Hudson Valley River region, 
          including the following communities:
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
          {cities.map((city, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <p className="font-semibold text-nm-blue">{city}, NY</p>
              <p className="text-sm text-gray-600">Financial Advisor</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-lg font-semibold text-nm-blue mb-4">
            Looking for a financial advisor near you?
          </p>
          <a
            href="tel:+1-845-293-0007"
            className="btn btn-primary text-lg"
          >
            Schedule Your Free Consultation
          </a>
        </div>
      </div>
    </section>
  )
}
