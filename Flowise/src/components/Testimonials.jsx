import { useState, useEffect, useRef } from 'react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);

  const testimonials = [
    {
      quote: "babi.sh has completely transformed how our team collaborates. We've seen a 47% increase in productivity and a 32% reduction in project completion time since implementation.",
      name: "Sarah Johnson",
      role: "Product Manager",
      company: "TechCorp Inc.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
      rating: 5,
      stats: { productivity: 47, projects: 32, satisfaction: 94 }
    },
    {
      quote: "The automation features alone have saved our team over 20 hours per week. It's like having an extra team member who never sleeps! The ROI was apparent within the first month.",
      name: "Michael Chen",
      role: "CTO",
      company: "StartupHub",
      avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
      rating: 5,
      stats: { hours: 20, roi: 68, efficiency: 87 }
    },
    {
      quote: "After evaluating 12 different tools, babi.sh stood out for its intuitive interface and powerful feature set. Our adoption rate was 95% in the first week - something we've never seen before.",
      name: "Emily Rodriguez",
      role: "Operations Director",
      company: "GrowthLab",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
      rating: 5,
      stats: { adoption: 95, tools: 12, satisfaction: 96 }
    },
    {
      quote: "The analytics dashboard provided insights we didn't even know we needed. We identified bottlenecks that were costing us $15k monthly and eliminated them within two weeks.",
      name: "James Wilson",
      role: "VP of Engineering",
      company: "DataFlow Systems",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
      rating: 5,
      stats: { savings: 15, insights: 89, efficiency: 92 }
    },
    {
      quote: "Customer support is exceptional. They implemented three feature requests we suggested within 60 days. It feels like we have a dedicated development team.",
      name: "Lisa Thompson",
      role: "COO",
      company: "InnovateCo",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
      rating: 5,
      stats: { support: 98, features: 3, response: 24 }
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, testimonials.length]);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setActiveIndex(index);
  };

  return (
    <section id="testimonials" className="relative py-24 bg-gradient-to-br from-gray-50 to-indigo-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            RATED 4.9/5 BY 2,500+ TEAMS
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Trusted by Innovative Teams Worldwide</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join thousands of high-performing teams who have transformed their workflow with babi.sh
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div 
          className="relative bg-white rounded-3xl shadow-2xl p-10 mb-16 border border-gray-100"
          ref={containerRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Testimonial Content */}
            <div>
              <div className="flex items-center mb-8">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-8 h-8 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="text-2xl font-light text-gray-800 leading-relaxed mb-8">
                "{testimonials[activeIndex].quote}"
              </blockquote>

              <div className="flex items-center">
                <img 
                  className="w-16 h-16 rounded-full object-cover border-4 border-indigo-100 shadow-lg" 
                  src={testimonials[activeIndex].avatar} 
                  alt={testimonials[activeIndex].name} 
                />
                <div className="ml-6">
                  <h4 className="text-xl font-semibold text-gray-900">{testimonials[activeIndex].name}</h4>
                  <p className="text-indigo-600">{testimonials[activeIndex].role}</p>
                  <p className="text-gray-500 text-sm">{testimonials[activeIndex].company}</p>
                </div>
              </div>
            </div>

            {/* Stats Visualization */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Performance Impact</h3>
              <div className="space-y-6">
                {Object.entries(testimonials[activeIndex].stats).map(([key, value], index) => (
                  <div key={key} className="flex items-center">
                    <div className="w-24 text-sm text-gray-600 capitalize">{key.replace(/_/g, ' ')}</div>
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${value}%` }}
                      ></div>
                    </div>
                    <div className="w-16 text-right font-semibold text-indigo-700">
                      {typeof value === 'number' ? `${value}%` : value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-indigo-50 transition-colors"
          >
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-indigo-50 transition-colors"
          >
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Testimonial Thumbnails */}
        <div className="flex justify-center space-x-4 mb-16">
          {testimonials.map((testimonial, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`relative group transition-all duration-300 ${
                index === activeIndex ? 'scale-110' : 'scale-100 hover:scale-105'
              }`}
            >
              <img
                className={`w-16 h-16 rounded-full object-cover border-4 transition-all duration-300 ${
                  index === activeIndex
                    ? 'border-indigo-500 shadow-lg'
                    : 'border-gray-200 group-hover:border-indigo-300'
                }`}
                src={testimonial.avatar}
                alt={testimonial.name}
              />
              {index === activeIndex && (
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-indigo-500 rounded-full"></div>
              )}
            </button>
          ))}
        </div>

        {/* Logo Cloud */}
        <div className="text-center">
          <p className="text-gray-600 mb-8">Trusted by innovative teams at</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 opacity-80">
            {['TechCorp', 'StartupHub', 'GrowthLab', 'DataFlow', 'InnovateCo'].map((company, index) => (
              <div key={index} className="flex items-center justify-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <span className="text-gray-700 font-semibold">{company}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-4">Ready to join them?</h3>
            <p className="text-indigo-100 text-xl mb-8">Start your free trial today and experience the difference</p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a
                href="#"
                className="bg-white text-indigo-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg"
              >
                Start Free Trial
              </a>
              <a
                href="#"
                className="border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Watch Customer Stories
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;