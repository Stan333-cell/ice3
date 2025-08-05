import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Alexandru Popescu",
      car: "BMW X5",
      rating: 5,
      text: "Servicii excepționale! Mașina arată ca nouă după tratamentul de la Ice Pro Detailing. Echipa este profesionistă și atenția la detalii este impresionantă.",
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      id: 2,
      name: "Maria Ionescu",
      car: "Audi A4",
      rating: 5,
      text: "Am fost foarte impresionată de calitatea serviciilor. Paint correction-ul a fost perfect, iar acum mașina strălucește ca în prima zi. Recomand cu încredere!",
      avatar: "https://images.pexels.com/photos/2726111/pexels-photo-2726111.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      id: 3,
      name: "Cristian Mihai",
      car: "Mercedes C-Class",
      rating: 5,
      text: "Protecția ceramică aplicată de echipa Ice Pro a depășit toate așteptările. După 6 luni, mașina încă arată impecabil. Profesionalism de top!",
      avatar: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      id: 4,
      name: "Elena Georgescu",
      car: "Volkswagen Golf",
      rating: 5,
      text: "Serviciu complet și profesionist. Interior detailing-ul a fost fantastic - au reușit să elimine toate petele și mirosurile neplăcute. Mulțumesc!",
      avatar: "https://images.pexels.com/photos/2773977/pexels-photo-2773977.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    }
  ];

  return (
    <section id="testimonials" className="h-screen py-16 bg-gray-900 flex items-center">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Ce Spun <span className="text-teal-400">Clienții</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Mărturiile clienților noștri vorbesc despre calitatea și profesionalismul 
            serviciilor Ice Pro Detailing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-800 rounded-2xl p-6 hover:bg-gray-750 transition-all duration-300 hover:scale-105 relative h-full"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 text-teal-400 opacity-20">
                <Quote size={32} />
              </div>

              {/* Avatar and Info */}
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-3"
                />
                <div>
                  <h4 className="text-white font-bold text-base">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.car}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-300 leading-relaxed italic text-base">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Google Reviews */}
        <div className="text-center">
          <div className="inline-flex items-center bg-white rounded-full px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-300">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" 
              alt="Google" 
              className="w-6 h-6 mr-3"
            />
            <span className="text-gray-700 font-medium mr-2">Google Reviews</span>
            <div className="flex items-center mr-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-yellow-400 fill-current" />
              ))}
            </div>
            <span className="text-gray-700 font-bold">4.9</span>
            <span className="text-gray-500 ml-1">(127 reviews)</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;