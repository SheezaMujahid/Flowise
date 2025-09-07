import React from 'react';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-indigo-900/80 to-purple-900/80 overflow-hidden min-h-screen flex items-center justify-center ">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&auto=format&fit=crop&w=2080&q=80" 
          alt="Team collaboration" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-indigo-900/70 mix-blend-multiply"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl text-center text-white px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Simplify Your Workflow with <span className="text-indigo-300">Flowise</span>
        </h1>
        <p className="mt-4 text-lg text-indigo-100">
          The all-in-one platform that helps teams collaborate, manage projects, and deliver work faster.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row sm:justify-center sm:space-x-4">
          <a href="#" className="bg-indigo-600 text-white px-6 py-3 rounded-md text-base font-medium hover:bg-indigo-700 mb-3 sm:mb-0 text-center transition-colors shadow-lg">
            Get Started Free
          </a>
          <a href="#" className="bg-white text-indigo-600 border border-white px-6 py-3 rounded-md text-base font-medium hover:bg-indigo-50 text-center transition-colors">
            Watch Demo
          </a>
        </div>
        <p className="mt-4 text-sm text-indigo-200">No credit card required. Free forever for individuals.</p>
      </div>
    </section>
  );
};

export default Hero;
