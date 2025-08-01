import React from 'react';
import { Leaf, Plane, Home, Trees, Recycle, Award } from 'lucide-react';

const EcoFeatures: React.FC = () => {
  const features = [
    {
      icon: <Leaf className="h-10 w-10 text-green-600" />,
      title: 'Carbon Offsetting',
      description: 'All our trips include carbon offsetting to neutralize environmental impact.'
    },
    {
      icon: <Plane className="h-10 w-10 text-green-600" />,
      title: 'Eco-Transportation',
      description: 'We prioritize low-emission transportation options whenever possible.'
    },
    {
      icon: <Home className="h-10 w-10 text-green-600" />,
      title: 'Sustainable Lodging',
      description: 'Stay in eco-certified accommodations that prioritize sustainability.'
    },
    {
      icon: <Trees className="h-10 w-10 text-green-600" />,
      title: 'Conservation Support',
      description: 'A portion of every booking supports local environmental conservation projects.'
    },
    {
      icon: <Recycle className="h-10 w-10 text-green-600" />,
      title: 'Waste Reduction',
      description: 'We implement waste reduction strategies throughout our travel experiences.'
    },
    {
      icon: <Award className="h-10 w-10 text-green-600" />,
      title: 'Eco Certification',
      description: 'All our partners meet rigorous environmental and ethical standards.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Our Green Commitment</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            At TUI GTG, sustainability isn't just a feature—it's our foundation. Discover how we make your travels both memorable and environmentally responsible.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {features.map((feature, index) => (
            <div key={index} className="text-center px-4">
              <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EcoFeatures;