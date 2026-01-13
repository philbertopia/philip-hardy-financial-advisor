export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title">Your Northwestern Mutual Advisor is Here to Guide You</h2>
          <p className="text-xl font-medium mb-6 text-gray-900">
            I'll uncover opportunities that others might overlook—and build a personalized plan designed to drive better outcomes.
          </p>
          
          {/* Credentials Section */}
          <div className="bg-nm-blue/5 p-6 rounded-lg mb-8 border-l-4 border-nm-gold">
            <h3 className="text-xl font-bold text-nm-blue mb-4">Unique Background & Expertise</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
              <div>
                <p className="font-semibold mb-1">🎓 Education</p>
                <p className="text-sm">Master of Fine Arts (MFA) - New York Academy of Art</p>
              </div>
              <div>
                <p className="font-semibold mb-1">💻 Technical Expertise</p>
                <p className="text-sm">Quantitative Developer & Algorithmic Trading Specialist</p>
              </div>
              <div>
                <p className="font-semibold mb-1">🎨 Art Market</p>
                <p className="text-sm">Active in the art world with deep market understanding</p>
              </div>
              <div>
                <p className="font-semibold mb-1">📈 Trading</p>
                <p className="text-sm">Crypto, automated trading, and day trading education</p>
              </div>
            </div>
          </div>

          <p className="text-lg mb-4 text-gray-700">You can expect:</p>
          <ul className="list-none space-y-4 mb-8">
            <li className="flex items-start">
              <span className="text-nm-gold mr-3 text-2xl font-bold">→</span>
              <span className="text-lg text-gray-700">
                <strong>The expertise</strong> to offer a range of financial solutions for every stage of your life
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-nm-gold mr-3 text-2xl font-bold">→</span>
              <span className="text-lg text-gray-700">
                <strong>To be heard, not judged</strong>, and your interests put above all else
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-nm-gold mr-3 text-2xl font-bold">→</span>
              <span className="text-lg text-gray-700">
                <strong>Backing by a FORTUNE<sup>®</sup> 125 company</strong> that's provided financial stability for 167 years
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-nm-gold mr-3 text-2xl font-bold">→</span>
              <span className="text-lg text-gray-700">
                <strong>Unique technical expertise</strong> in quantitative trading, automation, crypto, and art market advisory
              </span>
            </li>
          </ul>
          <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-nm-gold">
            <h3 className="text-xl font-bold text-nm-blue mb-2">Service Area</h3>
            <p className="text-gray-700">
              I proudly serve clients throughout the <strong>Hudson Valley River region</strong>, 
              as well as institutions and firms nationwide seeking quantitative and specialized financial services.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
