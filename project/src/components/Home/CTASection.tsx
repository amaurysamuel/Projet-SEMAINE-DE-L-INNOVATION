import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="py-20 relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ 
          backgroundImage: 'url(https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg)', 
          filter: 'brightness(0.6)'
        }}
      ></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-600 mb-6">
            <MessageSquare className="h-8 w-8 text-white" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Let Our AI Trip Planner Design Your Perfect Eco Adventure
          </h2>
          
          <p className="text-xl text-white mb-8">
            Answer a few questions about your travel preferences, and our specialized GTG chatbot will create a customized sustainable travel itinerary just for you.
          </p>
          
          <Link 
            to="/chatbot" 
            className="inline-block px-8 py-4 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 transition-colors"
          >
            Plan My Eco Trip Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;