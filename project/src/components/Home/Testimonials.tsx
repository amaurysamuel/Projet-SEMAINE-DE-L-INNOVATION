import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    location: 'London, UK',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
    rating: 5,
    text: 'My Costa Rica trip with TUI GTG was incredible! I loved staying in the eco-lodges and knowing my vacation had minimal environmental impact. The rainforest tours were breathtaking and our guide was so knowledgeable about conservation.'
  },
  {
    id: 2,
    name: 'Michael Chen',
    location: 'Vancouver, Canada',
    image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg',
    rating: 5,
    text: 'The Norway fjord exploration exceeded all my expectations. TUI GTG made it easy to travel sustainably without sacrificing comfort or experience. The electric boat tour was the highlight of my trip!'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    location: 'Barcelona, Spain',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    rating: 4,
    text: 'I\'ve never felt better about a vacation than my Thailand trip with TUI GTG. The marine conservation activities were educational and meaningful, and I loved supporting the local communities through our eco-tourism.'
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 8000);
    
    return () => clearInterval(interval);
  }, [currentIndex]);

  const nextSlide = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 500);
  };

  return (
    <section className="py-20 bg-blue-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Traveler Testimonials</h2>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            Hear from eco-conscious travelers who have experienced the TUI GTG difference
          </p>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden px-4">
            <div 
              className={`transition-transform duration-500 ease-in-out flex transform ${
                isAnimating ? 'opacity-80' : 'opacity-100'
              }`}
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="min-w-full px-4">
                  <div className="bg-white rounded-xl shadow-lg p-8 md:p-10">
                    <div className="flex flex-col md:flex-row items-center mb-6">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-20 h-20 object-cover rounded-full mr-0 md:mr-6 mb-4 md:mb-0"
                      />
                      <div>
                        <h3 className="text-xl font-bold text-blue-900">{testimonial.name}</h3>
                        <p className="text-gray-600">{testimonial.location}</p>
                        <div className="flex mt-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-5 w-5 ${
                                i < testimonial.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700 text-lg leading-relaxed">"{testimonial.text}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button 
            onClick={prevSlide}
            className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-0 md:-translate-x-6 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors z-10"
          >
            <ChevronLeft className="h-6 w-6 text-blue-900" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-0 md:translate-x-6 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors z-10"
          >
            <ChevronRight className="h-6 w-6 text-blue-900" />
          </button>
          
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-3 w-3 rounded-full ${
                  index === currentIndex ? 'bg-white' : 'bg-blue-400'
                }`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;