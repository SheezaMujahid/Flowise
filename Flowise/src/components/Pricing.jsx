import { useState } from 'react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  
  const plans = [
    {
      name: "Free",
      price: "$0",
      annualPrice: "$0",
      description: "Perfect for individuals getting started",
      features: [
        "Up to 5 projects",
        "Basic task management",
        "1GB storage",
        "Community support",
        "Basic analytics",
        "Email notifications"
      ],
      cta: "Get Started",
      popular: false,
      highlight: false
    },
    {
      name: "Pro",
      price: "$12",
      annualPrice: "$9",
      description: "For growing teams and businesses",
      features: [
        "Unlimited projects",
        "Advanced task management",
        "10GB storage",
        "Priority support",
        "Custom integrations",
        "Team collaboration",
        "Advanced analytics",
        "API access",
        "Custom branding"
      ],
      cta: "Start Free Trial",
      popular: true,
      highlight: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      annualPrice: "Custom",
      description: "For large organizations with specific needs",
      features: [
        "Unlimited everything",
        "Dedicated account manager",
        "On-premise deployment",
        "SLA guarantee",
        "Custom security review",
        "24/7 phone support",
        "Single sign-on (SSO)",
        "Audit logs",
        "Custom training"
      ],
      cta: "Contact Sales",
      popular: false,
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="py-10 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
            Choose the plan that works best for you and your team. All plans include core features.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex justify-center items-center mb-16">
            <span className={`text-lg font-medium ${!isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="mx-4 relative inline-flex h-7 w-14 items-center rounded-full bg-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
            >
              <span className="sr-only">Toggle billing</span>
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                  isAnnual ? 'translate-x-8' : 'translate-x-1'
                }`}
              />
            </button>
            <div className="flex items-center">
              <span className={`text-lg font-medium ${isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>Annual</span>
              {isAnnual && (
                <span className="ml-2 bg-green-100 text-green-800 text-sm font-medium px-2 py-1 rounded-full">
                  25% off
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative rounded-2xl p-8 transition-all duration-300 transform hover:-translate-y-2 ${
                plan.highlight 
                  ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl border-0' 
                  : 'bg-white text-gray-900 shadow-lg border border-gray-100'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-2 text-sm font-semibold rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className={`text-2xl font-bold ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <div className="mt-6 flex items-baseline justify-center">
                  <span className="text-5xl font-extrabold">
                    {isAnnual ? plan.annualPrice : plan.price}
                  </span>
                  {plan.price !== "Custom" && (
                    <span className={`ml-2 text-lg ${plan.highlight ? 'text-indigo-100' : 'text-gray-600'}`}>
                      /month
                    </span>
                  )}
                </div>
                {plan.price !== "Custom" && isAnnual && (
                  <p className={`mt-2 text-sm ${plan.highlight ? 'text-indigo-200' : 'text-gray-500'}`}>
                    billed annually
                  </p>
                )}
                <p className={`mt-4 ${plan.highlight ? 'text-indigo-100' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg 
                      className={`h-6 w-6 flex-shrink-0 mr-3 ${plan.highlight ? 'text-green-300' : 'text-green-500'}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={plan.highlight ? 'text-indigo-50' : 'text-gray-700'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8">
                <a
                  href="#"
                  className={`w-full inline-flex justify-center items-center px-6 py-4 border border-transparent text-lg font-semibold rounded-xl shadow-md transition-all duration-300 hover:shadow-lg ${
                    plan.highlight 
                      ? 'bg-white text-indigo-600 hover:bg-gray-50' 
                      : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
};

export default Pricing;