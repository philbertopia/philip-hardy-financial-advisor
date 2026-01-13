'use client'

export default function InstitutionalServices() {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="py-20 bg-gradient-to-br from-nm-blue to-nm-dark-blue text-white">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Institutional & Corporate Services</h2>
          <p className="text-xl mb-8 opacity-95">
            Available to work with firms, institutions, and corporations seeking quantitative trading solutions, 
            automated investment strategies, and specialized financial advisory services.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-left">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3 text-nm-gold">Quantitative Development</h3>
              <ul className="space-y-2 text-gray-200">
                <li>• Custom trading algorithms</li>
                <li>• Automated strategy implementation</li>
                <li>• Risk management systems</li>
                <li>• Backtesting infrastructure</li>
              </ul>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3 text-nm-gold">Financial Advisory</h3>
              <ul className="space-y-2 text-gray-200">
                <li>• Corporate financial planning</li>
                <li>• Employee benefit strategies</li>
                <li>• Institutional investment management</li>
                <li>• Alternative asset allocation</li>
              </ul>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg mb-8">
            <h3 className="text-xl font-bold mb-4 text-nm-gold">Why Work With Me?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-semibold mb-1">Quantitative Developer</p>
                <p className="text-gray-300">Technical expertise in automation and algorithmic trading</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Financial Advisor</p>
                <p className="text-gray-300">Licensed professional with Northwestern Mutual backing</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Art Market Expert</p>
                <p className="text-gray-300">MFA from NY Academy of Art, active in art world</p>
              </div>
            </div>
          </div>

          <button
            onClick={scrollToContact}
            className="bg-nm-gold text-nm-blue px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-all"
          >
            Schedule Institutional Consultation
          </button>
        </div>
      </div>
    </section>
  )
}
