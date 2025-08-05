import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);

  const beforeAfterImages = [
    {
      id: 1,
      before: "https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=800",
      after: "https://images.pexels.com/photos/3593922/pexels-photo-3593922.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Detailing Exterior Complet",
      description: "Transformare completă cu polish și protecție ceramică"
    },
    {
      id: 2,
      before: "https://images.pexels.com/photos/4480474/pexels-photo-4480474.jpeg?auto=compress&cs=tinysrgb&w=800",
      after: "https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Paint Correction Premium",
      description: "Eliminarea zgârieturilor și restaurarea strălucii originale"
    },
    {
      id: 3,
      before: "https://images.pexels.com/photos/3964704/pexels-photo-3964704.jpeg?auto=compress&cs=tinysrgb&w=800",
      after: "https://images.pexels.com/photos/4173624/pexels-photo-4173624.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Interior Deep Clean",
      description: "Curățare profundă și tratament complet interior"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % beforeAfterImages.length);
    setSliderPosition(50);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + beforeAfterImages.length) % beforeAfterImages.length);
    setSliderPosition(50);
  };

  const handleSliderDrag = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const currentImage = beforeAfterImages[currentSlide];

  return (
    <section id="gallery" className="h-screen py-16 bg-white flex items-center">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Galeria <span className="text-teal-400">Transformărilor</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-6 leading-relaxed">
            Descoperă diferența remarcabilă pe care o fac serviciile noastre de precizie. 
            Fiecare vehicul spune o poveste de transformare.
          </p>
          <p className="text-teal-500 font-medium">
            Trage sliderul pentru a dezvălui transformarea uimitoare
          </p>
        </div>

        {/* Before/After Slider */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            {/* Before Image */}
            <div className="relative w-full h-[500px]">
              <img
                src={currentImage.before}
                alt="Before detailing"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full font-bold text-sm">
                Înainte
              </div>
            </div>

            {/* After Image with Clip Path */}
            <div 
              className="absolute inset-0 w-full h-full"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={currentImage.after}
                alt="After detailing"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-teal-500 text-white px-3 py-1 rounded-full font-bold text-sm">
                După
              </div>
            </div>

            {/* Slider Line */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10 cursor-col-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
                <div className="w-4 h-4 bg-teal-500 rounded-full"></div>
              </div>
            </div>

            {/* Interactive Overlay for Dragging */}
            <div 
              className="absolute inset-0 cursor-col-resize"
              onMouseMove={handleSliderDrag}
              onClick={handleSliderDrag}
              onMouseDown={(e) => {
                e.preventDefault();
                const container = e.currentTarget;
                
                const handleMouseMove = (e: MouseEvent) => {
                  const rect = container.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  const percentage = (x / rect.width) * 100;
                  setSliderPosition(Math.max(0, Math.min(100, percentage)));
                };
                
                const handleMouseUp = () => {
                  document.removeEventListener('mousemove', handleMouseMove);
                  document.removeEventListener('mouseup', handleMouseUp);
                };
                
                document.addEventListener('mousemove', handleMouseMove);
                document.addEventListener('mouseup', handleMouseUp);
              }}
            />

            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {currentImage.title}
              </h3>
              <p className="text-gray-200">
                {currentImage.description}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={prevSlide}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 p-3 rounded-full transition-colors duration-300"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {beforeAfterImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentSlide(index);
                    setSliderPosition(50);
                  }}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                    index === currentSlide ? 'bg-teal-500' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 p-3 rounded-full transition-colors duration-300"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Slide Counter */}
          <div className="text-center mt-4">
            <span className="text-gray-600">
              {currentSlide + 1} din {beforeAfterImages.length}
            </span>
          </div>
        </div>

        {/* Vezi Galeria Button */}
        <div className="text-center">
          <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-teal-500/30">
            Vezi Galeria
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;