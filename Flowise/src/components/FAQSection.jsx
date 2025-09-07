// src/components/FAQSection.jsx
import { useState } from 'react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqItems = [
    {
      question: "Can I change plans anytime?",
      answer: "Yes, you can upgrade, downgrade, or cancel your plan at any time. Changes take effect immediately and we'll prorate any differences in pricing."
    },
    {
      question: "Is there a free trial?",
      answer: "The Pro plan comes with a full-featured 14-day free trial. No credit card required. You'll get access to all premium features during your trial period."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans. All payments are securely processed through encrypted channels."
    },
    {
      question: "Do you offer discounts for nonprofits?",
      answer: "Yes, we offer special discounted pricing for registered nonprofits and educational institutions. Contact our sales team with your documentation to get set up with our nonprofit program."
    },
    {
      question: "How secure is my data?",
      answer: "We use enterprise-grade security including AES-256 encryption, SOC 2 compliance, regular security audits, and two-factor authentication. Your data is backed up daily and stored in secure data centers."
    },
    {
      question: "Can I export my data if I cancel?",
      answer: "Absolutely. You can export all your data in multiple formats (JSON, CSV, PDF) at any time, even after cancellation. We never lock you out of your own data."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const companies = [
    { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
    { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
    { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
    { name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
    { name: "Spotify", logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg" }
  ];

  return (
    <>
      {/* FAQ Section */}
      <div className="mt-20 bg-gradient-to-r from-indigo-200/80 to-purple-400/40 rounded-3xl p-10 shadow-2xl border border-gray-100">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-indigo-600 mb-4">Frequently Asked Questions</h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about babi.sh. Can't find the answer you're looking for? 
            <a href="#contact" className="text-indigo-600 hover:text-indigo-700 font-medium ml-2">
              Contact our support team
            </a>.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqItems.map((item, index) => (
            <div key={index} className="border-b border-gray-200 last:border-b-0 mb-4"> {/* Gap between questions */}
              <button
                onClick={() => toggleFAQ(index)}
                className="flex justify-between items-center w-full py-6 text-left focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 rounded-lg shadow-md hover:bg-indigo-50 transition-colors"
              >
                <h4 className="text-xl font-semibold text-gray-900 pr-4">{item.question}</h4>
                <svg
                  className={`w-6 h-6 text-indigo-600 transform transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : 'rotate-0'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pb-6 pt-2">
                  <p className="text-gray-600 text-lg leading-relaxed">{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Support CTA */}
        <div className="mt-12 mb-23 text-center bg-indigo-50 rounded-2xl p-8">
          <h4 className="text-2xl font-semibold text-gray-900 mb-4">Still have questions?</h4>
          <p className="text-gray-600 mb-6">Our support team is here to help you get the most out of babi.sh</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="#contact"
              className="bg-indigo-600 text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg"
            >
              Contact Support
            </a>
            <a
              href="#docs"
              className="border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-xl text-lg font-semibold hover:bg-indigo-50 transition-colors"
            >
              View Documentation
            </a>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="mt-16 text-center">
        <p className="text-gray-600 text-lg mb-8">Trusted by innovative teams at</p>
        <div className="flex flex-wrap justify-center items-center gap-10">
          {companies.map((company, index) => (
            <div 
              key={index}
              className="flex items-center justify-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              <img 
                src={company.logo} 
                alt={company.name}
                className="h-8 object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          ))}
        </div>
        
        {/* Stats */}
        <div className="mt-12 mb-10 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">10K+</div>
            <div className="text-gray-600">Active Teams</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">99.9%</div>
            <div className="text-gray-600">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">4.9/5</div>
            <div className="text-gray-600">Customer Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">24/7</div>
            <div className="text-gray-600">Support</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQSection;
