import React from 'react';
import { Leaf, Wind, Compass, Award, Heart, Globe } from 'lucide-react';

const InfoSidebar: React.FC = () => {
  return (
    <div className="bg-gray-50 rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-blue-900 mb-6">Why Choose Eco Travel?</h3>
      
      <div className="space-y-6">
        <div className="flex items-start">
          <div className="bg-green-100 p-3 rounded-full mr-4">
            <Leaf className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h4 className="font-medium text-blue-900 mb-1">Reduce Your Carbon Footprint</h4>
            <p className="text-gray-600 text-sm">
              Our eco-trips include carbon offsetting and low-emission transportation options.
            </p>
          </div>
        </div>
        
        <div className="flex items-start">
          <div className="bg-green-100 p-3 rounded-full mr-4">
            <Wind className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h4 className="font-medium text-blue-900 mb-1">Sustainable Accommodations</h4>
            <p className="text-gray-600 text-sm">
              Stay in eco-certified lodges and hotels that minimize environmental impact.
            </p>
          </div>
        </div>
        
        <div className="flex items-start">
          <div className="bg-green-100 p-3 rounded-full mr-4">
            <Compass className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h4 className="font-medium text-blue-900 mb-1">Authentic Experiences</h4>
            <p className="text-gray-600 text-sm">
              Connect with local communities and cultures in meaningful, respectful ways.
            </p>
          </div>
        </div>
        
        <div className="flex items-start">
          <div className="bg-green-100 p-3 rounded-full mr-4">
            <Award className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h4 className="font-medium text-blue-900 mb-1">Conservation Support</h4>
            <p className="text-gray-600 text-sm">
              A portion of your trip cost goes directly to local conservation projects.
            </p>
          </div>
        </div>
      </div>
      
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-lg font-bold text-blue-900 mb-4">How Our Chatbot Helps</h3>
        <ul className="space-y-3 text-gray-600 text-sm">
          <li className="flex items-start">
            <Heart className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
            <span>Personalized eco-friendly itineraries based on your preferences</span>
          </li>
          <li className="flex items-start">
            <Heart className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
            <span>Recommendations for low-impact activities and experiences</span>
          </li>
          <li className="flex items-start">
            <Heart className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
            <span>Tips for responsible travel specific to your destination</span>
          </li>
          <li className="flex items-start">
            <Heart className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
            <span>Carbon footprint estimates for different travel options</span>
          </li>
        </ul>
      </div>
      
      <div className="mt-8 bg-blue-900 text-white p-4 rounded-lg">
        <div className="flex items-center mb-3">
          <Globe className="h-5 w-5 mr-2" />
          <h4 className="font-medium">Our Green Promise</h4>
        </div>
        <p className="text-sm text-blue-100">
          Every trip planned through our chatbot follows TUI GTG's sustainability guidelines, ensuring your vacation is as kind to the planet as it is memorable for you.
        </p>
      </div>
    </div>
  );
};

export default InfoSidebar;