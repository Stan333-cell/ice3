import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Clock } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-4 gap-12 max-w-7xl mx-auto">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="text-3xl font-bold">
              ICE PRO <span className="text-teal-400">DETAILING</span>
            </div>
            <p className="text-gray-300 leading-relaxed text-lg">
              Servicii profesionale de auto detailing în București. 
              Redăm strălucirea originală mașinii tale cu pasiune și profesionalism.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Facebook size={28} />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Instagram size={28} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-teal-400">Navigare</h3>
            <nav className="space-y-3">
              <button 
                onClick={() => scrollToSection('about')}
                className="block text-gray-300 hover:text-white transition-colors text-lg"
              >
                Despre Noi
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="block text-gray-300 hover:text-white transition-colors text-lg"
              >
                Servicii
              </button>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="block text-gray-300 hover:text-white transition-colors text-lg"
              >
                Galerie
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')}
                className="block text-gray-300 hover:text-white transition-colors text-lg"
              >
                Testimoniale
              </button>
              <button 
                onClick={() => scrollToSection('faq')}
                className="block text-gray-300 hover:text-white transition-colors text-lg"
              >
                FAQ
              </button>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-teal-400">Servicii</h3>
            <div className="space-y-3 text-gray-300">
              <div className="text-lg">Exterior Detailing</div>
              <div className="text-lg">Interior Detailing</div>
              <div className="text-lg">Protecție Ceramică</div>
              <div className="text-lg">Paint Correction</div>
              <div className="text-lg">Servicii Mobile</div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-teal-400">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Phone size={20} className="text-teal-400" />
                <span className="text-gray-300 text-lg">+40 721 234 567</span>
              </div>
              <div className="flex items-center space-x-4">
                <Mail size={20} className="text-teal-400" />
                <span className="text-gray-300 text-lg">contact@iceprodetailing.ro</span>
              </div>
              <div className="flex items-center space-x-4">
                <MapPin size={20} className="text-teal-400" />
                <span className="text-gray-300 text-lg">București, România</span>
              </div>
              <div className="flex items-start space-x-4">
                <Clock size={20} className="text-teal-400 mt-1" />
                <div className="text-gray-300 text-lg">
                  <div>Lun-Vin: 08:00 - 19:00</div>
                  <div>Sâm: 09:00 - 17:00</div>
                  <div>Dum: Închis</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-16 pt-10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-base mb-6 md:mb-0">
              © 2024 Ice Pro Detailing. Toate drepturile rezervate.
            </div>
            <div className="flex space-x-8 text-base text-gray-400">
              <a href="#" className="hover:text-white transition-colors">
                Politica de Confidențialitate
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Termeni și Condiții
              </a>
              <a href="#" className="hover:text-white transition-colors">
                GDPR
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;