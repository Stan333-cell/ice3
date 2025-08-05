import React from 'react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <img 
          src="https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Car detailing background"
          className="w-full h-full object-cover opacity-30"
        />
      </div>
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 tracking-tight leading-none">
          ICE PRO <span className="text-teal-400">DETAILING</span>
        </h1>
        <p className="text-2xl md:text-3xl lg:text-4xl text-gray-200 mb-16 font-medium max-w-4xl mx-auto leading-relaxed">
          Servicii profesionale de auto detailing în București
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button 
            onClick={() => scrollToSection('services')}
            className="bg-teal-500 hover:bg-teal-600 text-white px-12 py-5 rounded-xl font-bold text-xl transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-teal-500/30 min-w-[200px]"
          >
            Vezi Serviciile
          </button>
          <button 
            onClick={() => scrollToSection('gallery')}
            className="border-3 border-white text-white hover:bg-white hover:text-gray-900 px-12 py-5 rounded-xl font-bold text-xl transition-all duration-300 hover:scale-105 min-w-[200px]"
          >
            Vezi Galeria
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-white rounded-full flex justify-center">
          <div className="w-1.5 h-4 bg-white rounded-full mt-3 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;