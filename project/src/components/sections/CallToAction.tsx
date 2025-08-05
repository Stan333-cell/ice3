import React from 'react';
import { Phone } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-teal-500 via-teal-600 to-teal-700 flex items-center">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
          Gata să redai strălucirea mașinii tale?
        </h2>
        <p className="text-lg lg:text-xl text-teal-100 mb-8 max-w-3xl mx-auto leading-relaxed">
          Contactează-ne astăzi și beneficiază de servicii profesionale de auto detailing 
          care vor face mașina ta să arate ca nouă.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <button className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-2xl flex items-center space-x-3 min-w-[200px]">
            <Phone size={24} />
            <span>Rezervă Acum</span>
          </button>
          <button className="border-3 border-white text-white hover:bg-white hover:text-teal-600 px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 min-w-[200px]">
            Vezi Prețurile
          </button>
        </div>

        <div className="text-teal-100">
          <p className="text-lg font-medium">📞 +40 721 234 567 • 📍 București</p>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;