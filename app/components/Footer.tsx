export default function Footer() {
  return (
    <footer className="bg-nm-dark-blue text-white py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <p className="font-semibold mb-2">Northwestern Mutual</p>
            <p className="mb-1">Philip Hardy, Financial Advisor</p>
            <p>Serving the Hudson Valley River region</p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-nm-gold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a href="https://www.northwesternmutual.com/about-us" className="hover:underline opacity-90">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="https://www.northwesternmutual.com/faqs" className="hover:underline opacity-90">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="https://www.northwesternmutual.com/contact-us" className="hover:underline opacity-90">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-nm-gold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <a href="https://www.northwesternmutual.com/privacy-notices" className="hover:underline opacity-90">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="https://www.northwesternmutual.com/legal-notice" className="hover:underline opacity-90">
                    Legal Notice
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20 pt-8">
          <p className="text-sm opacity-80 mb-4 leading-relaxed">
            Northwestern Mutual is the marketing name for The Northwestern Mutual Life Insurance Company and its subsidiaries. 
            Life and disability insurance, annuities, and life insurance with long-term care benefits are issued by The Northwestern Mutual Life Insurance Company, Milwaukee, WI (NM). 
            Long-term care insurance is issued by Northwestern Long Term Care Insurance Company, Milwaukee, WI, (NLTC) a subsidiary of NM. 
            Investment brokerage services are offered through Northwestern Mutual Investment Services, LLC (NMIS) a subsidiary of NM, broker-dealer, registered investment advisor, and member FINRA and SIPC. 
            Investment advisory and trust services are offered through Northwestern Mutual Wealth Management Company® (NMWMC), Milwaukee, WI, a subsidiary of NM and a federal savings bank. 
            Products and services referenced are offered and sold only by appropriately appointed and licensed entities and financial advisors and professionals. 
            Not all products and services are available in all states. Not all Northwestern Mutual representatives are advisors. 
            Only those representatives with "Advisor" in their title or who otherwise disclose their status as an advisor of NMWMC are credentialed as NMWMC representatives to provide investment advisory services.
          </p>
          <p className="text-center text-sm opacity-70">
            Copyright © 2026 The Northwestern Mutual Life Insurance Company, Milwaukee, WI. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
