export default function Credentials() {
  const credentials = [
    {
      badge: 'A++',
      title: 'Financial Strength Rating',
      description: "AAA, Aa1, and AA+—we've earned the highest available financial strength ratings awarded to any U.S. life insurer from all four major rating agencies.",
    },
    {
      badge: 'Top 10',
      title: 'Ranked Investment Service',
      description: "We're one of the top U.S. Independent Investment Broker-Dealers.",
    },
    {
      badge: '$9.2B',
      title: 'Dividends Expected in 2026',
      description: 'in dividends expected to be paid in 2026⁴',
    },
    {
      badge: 'No. 1',
      title: 'Insurance Company for Consumer Experience',
      description: 'Best life insurance company for consumer experience, 2024⁵',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <h2 className="section-title">Your Financial Strength, Powered by Ours</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {credentials.map((cred, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-lg text-center"
            >
              <div className="text-4xl font-bold text-nm-gold mb-4">{cred.badge}</div>
              <h3 className="text-lg font-bold text-nm-blue mb-3">{cred.title}</h3>
              <p className="text-gray-600 text-sm">{cred.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
