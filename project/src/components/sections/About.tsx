import React from 'react';
import { Award, Users, Clock } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="h-screen py-16 bg-gray-100 flex items-center">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left Column - Text */}
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Despre <span className="text-teal-500">Ice Pro Detailing</span>
            </h2>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Cu peste 5 ani de experiență în domeniul auto detailing-ului, Ice Pro Detailing 
              s-a impus ca lider în prestarea serviciilor premium de îngrijire auto în București. 
              Utilizăm doar produse și echipamente de cea mai înaltă calitate pentru a reda 
              strălucirea originală mașinii tale.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Echipa noastră de specialiști pasionați tratează fiecare vehicul cu atenția 
              și grija pe care o merită, oferind servicii personalizate care depășesc 
              așteptările clientului. De la detailing exterior la protecție cu ceramică, 
              ne asigurăm că mașina ta arată impecabil.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="bg-teal-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="text-white" size={24} />
                </div>
                <div className="text-2xl font-bold text-gray-900">500+</div>
                <div className="text-base text-gray-600">Mașini tratate</div>
              </div>
              <div className="text-center">
                <div className="bg-teal-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="text-white" size={24} />
                </div>
                <div className="text-2xl font-bold text-gray-900">5+</div>
                <div className="text-base text-gray-600">Ani experiență</div>
              </div>
              <div className="text-center">
                <div className="bg-teal-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="text-white" size={24} />
                </div>
                <div className="text-2xl font-bold text-gray-900">100%</div>
                <div className="text-base text-gray-600">Satisfacție</div>
              </div>
            </div>

            <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-xl font-bold text-base transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-teal-500/30 mt-6">
              Află mai multe
            </button>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Professional car detailing in progress"
              className="rounded-2xl shadow-2xl w-full h-[400px] lg:h-[450px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-teal-500 text-white p-6 rounded-2xl shadow-2xl">
              <div className="text-2xl font-bold">Calitate</div>
              <div className="text-base opacity-90">Garantată 100%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;