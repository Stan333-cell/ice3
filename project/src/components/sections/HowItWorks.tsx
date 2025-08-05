import React from 'react';
import { Phone, Search, Sparkles, Smile } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Phone size={48} />,
      title: "Contact sau Rezervare",
      description: "Sună-ne sau completează formularul online pentru a programa o întâlnire la momentul potrivit pentru tine."
    },
    {
      icon: <Search size={48} />,
      title: "Inspectăm Vehiculul",
      description: "Evaluăm starea mașinii tale și îți recomandăm serviciile cele mai potrivite pentru nevoile specifice."
    },
    {
      icon: <Sparkles size={48} />,
      title: "Aplicăm Tratamentul",
      description: "Echipa noastră de specialiști lucrează cu atenție la fiecare detaliu folosind produse premium."
    },
    {
      icon: <Smile size={48} />,
      title: "Pleci Mulțumit",
      description: "Îți predăm mașina transformată și te bucuri de rezultatul excepțional obținut."
    }
  ];

  return (
    <section id="how-it-works" className="h-screen py-16 bg-white flex items-center">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Cum <span className="text-teal-500">Funcționează</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Procesul nostru simplu și transparent îți garantează o experiență 
            fără griji și rezultate excepționale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              {/* Step Number */}
              <div className="relative mb-6">
                <div className="bg-teal-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-teal-600 transition-colors duration-300">
                  <span className="text-2xl font-bold">{index + 1}</span>
                </div>
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 transform translate-x-8"></div>
                )}
              </div>

              {/* Icon */}
              <div className="text-teal-500 mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                {step.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-teal-500/30">
            Începe Acum
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;