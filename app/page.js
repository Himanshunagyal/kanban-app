"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-gradient-to-r from-gray-600 to-gray-700 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-20 sm:top-40 right-5 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-to-r from-gray-500 to-gray-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-16 sm:-bottom-32 left-1/2 transform -translate-x-1/2 w-48 sm:w-80 h-48 sm:h-80 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center p-4 sm:p-6 lg:px-12">
        <div className="text-xl sm:text-2xl font-light tracking-wider">
          <span className="text-white">Kanban</span>
        </div>
        <div className="hidden md:flex space-x-6 lg:space-x-8">
          <a href="#features" className="text-sm lg:text-base text-gray-300 hover:text-white transition-colors duration-300">Features</a>
          <a href="#about" className="text-sm lg:text-base text-gray-300 hover:text-white transition-colors duration-300">About</a>
          <a href="#contact" className="text-sm lg:text-base text-gray-300 hover:text-white transition-colors duration-300">Contact</a>
        </div>
        {/* Mobile Menu Button */}
        <button className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 text-center pt-16 sm:pt-0">
        <div className="max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight leading-tight mb-4 sm:mb-6 animate-slide-up">
            KANBAN
            <br />
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Build Together
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed px-4 animate-slide-up animation-delay-200">
            The modern platform that transforms your ideas into reality. 
            Experience the future of digital innovation.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center animate-slide-up animation-delay-400 px-4">
            <a 
              href="/auth/signup" 
              className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base bg-white text-gray-900 rounded-xl font-medium hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl min-w-[200px] sm:min-w-[160px]"
            >
              Get Started
              <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a 
              href="/auth/login" 
              className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base bg-transparent text-white border-2 border-gray-600 rounded-xl font-medium hover:bg-gray-800 hover:border-gray-500 transition-all duration-300 transform hover:-translate-y-1 min-w-[200px] sm:min-w-[160px]"
            >
              Sign In
              <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>

        {/* Scroll Indicator - Hidden on mobile */}
        <div className="hidden sm:block absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-500 rounded-full">
            <div className="w-1 h-3 bg-gray-400 rounded-full mx-auto mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative z-10 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 bg-gray-800 bg-opacity-20">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 text-center">
            <div className="p-4">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-light text-white mb-1 sm:mb-2">10K+</div>
              <div className="text-xs sm:text-sm text-gray-400">Active Users</div>
            </div>
            <div className="p-4">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-light text-white mb-1 sm:mb-2">99.9%</div>
              <div className="text-xs sm:text-sm text-gray-400">Uptime</div>
            </div>
            <div className="p-4">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-light text-white mb-1 sm:mb-2">24/7</div>
              <div className="text-xs sm:text-sm text-gray-400">Support</div>
            </div>
            <div className="p-4">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-light text-white mb-1 sm:mb-2">50ms</div>
              <div className="text-xs sm:text-sm text-gray-400">Response Time</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-8 sm:py-12 px-4 sm:px-6 lg:px-12 border-t border-gray-700">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-xl sm:text-2xl font-light tracking-wider">
              <span className="text-white">MVP</span>
              <span className="text-gray-400">App</span>
            </div>
            <div className="flex space-x-4 sm:space-x-6 text-sm sm:text-base text-gray-400">
              <a href="#" className="hover:text-white transition-colors duration-300">Privacy</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Terms</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Support</a>
            </div>
          </div>
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-800 text-center text-xs sm:text-sm text-gray-500">
            <p>&copy; 2025 MVPApp. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
          animation-fill-mode: both;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
          animation-fill-mode: both;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}