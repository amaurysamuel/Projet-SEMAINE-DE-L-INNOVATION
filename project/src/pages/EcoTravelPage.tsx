import React from 'react';
import Layout from '../components/Layout/Layout';
import { 
  Leaf, 
  Home, 
  Plane, 
  Globe, 
  Recycle, 
  Award, 
  Heart, 
  TreePine, 
  UserCheck,
  CheckCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const EcoTravelPage: React.FC = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 bg-blue-900">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-blue-900 opacity-90"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-900/90 to-blue-900/70"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-600 mb-6">
              <Leaf className="h-8 w-8 text-white" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Commitment to Sustainable Travel
            </h1>
            
            <p className="text-xl text-blue-100 mb-8">
              Discover how TUI GTG is redefining the travel industry with our comprehensive approach to environmental conservation and sustainable tourism.
            </p>
            
            <Link 
              to="/chatbot" 
              className="inline-block px-8 py-4 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 transition-colors"
            >
              Plan Your Eco Journey
            </Link>
          </div>
        </div>
      </section>
      
      {/* Key Eco Initiatives */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">
              Our Eco Travel Initiatives
            </h2>
            <p className="text-lg text-gray-600">
              At TUI GTG, we believe that travel can be a force for good. Our comprehensive approach to eco-friendly travel touches every aspect of your journey.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div className="bg-gray-50 rounded-xl p-8 transition-transform hover:-translate-y-1">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                <Plane className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Carbon-Neutral Transportation</h3>
              <p className="text-gray-600 mb-6">
                We offset 100% of carbon emissions from flights and ground transportation through verified carbon offset programs focused on renewable energy and reforestation.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Carbon offsetting included in all bookings</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Low-emission transportation options</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Flight consolidation to reduce trips</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 transition-transform hover:-translate-y-1">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                <Home className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Sustainable Accommodations</h3>
              <p className="text-gray-600 mb-6">
                We carefully vet all accommodations to ensure they meet our rigorous environmental standards, from energy efficiency to waste management practices.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Eco-certified hotels and lodges</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Renewable energy usage</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Water conservation programs</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 transition-transform hover:-translate-y-1">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                <UserCheck className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Community Engagement</h3>
              <p className="text-gray-600 mb-6">
                We ensure that local communities benefit from tourism through fair employment practices, cultural preservation, and direct economic support.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Local guides and staff employment</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Support for local businesses</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Cultural heritage preservation</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 transition-transform hover:-translate-y-1">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                <TreePine className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Conservation Support</h3>
              <p className="text-gray-600 mb-6">
                A portion of every booking directly funds local conservation projects that protect wildlife, restore habitats, and preserve biodiversity.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">5% of profits to conservation</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Habitat restoration projects</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Wildlife protection initiatives</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 transition-transform hover:-translate-y-1">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                <Recycle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Waste Reduction</h3>
              <p className="text-gray-600 mb-6">
                We implement comprehensive waste reduction strategies throughout our operations and encourage travelers to minimize their environmental footprint.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Plastic-free initiatives</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Digital-first documentation</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Reusable travel kits provided</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 transition-transform hover:-translate-y-1">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Certifications & Standards</h3>
              <p className="text-gray-600 mb-6">
                We adhere to the highest international standards for sustainable tourism and require our partners to meet rigorous environmental and ethical criteria.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">GSTC certified operations</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">B Corp certification in progress</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <span className="text-gray-600">Annual sustainability reporting</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* Eco Travel Tips */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-600 mb-6">
              <Heart className="h-8 w-8 text-white" />
            </div>
            
            <h2 className="text-3xl font-bold text-blue-900 mb-4">
              Eco Travel Tips
            </h2>
            <p className="text-lg text-gray-600">
              Small changes can make a big difference. Here are some ways you can make your travels more environmentally friendly, regardless of your destination.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-blue-900 mb-4">Before Your Trip</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <Globe className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                  <span className="text-gray-700">Pack light to reduce aircraft fuel consumption</span>
                </li>
                <li className="flex items-start">
                  <Globe className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                  <span className="text-gray-700">Bring reusable items (water bottle, tote bag, cutlery)</span>
                </li>
                <li className="flex items-start">
                  <Globe className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                  <span className="text-gray-700">Research local environmental issues and cultural norms</span>
                </li>
                <li className="flex items-start">
                  <Globe className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                  <span className="text-gray-700">Choose eco-friendly sunscreen and toiletries</span>
                </li>
                <li className="flex items-start">
                  <Globe className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                  <span className="text-gray-700">Download digital guides instead of printed materials</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-blue-900 mb-4">During Your Trip</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <Globe className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                  <span className="text-gray-700">Use public transportation, walk, or cycle when possible</span>
                </li>
                <li className="flex items-start">
                  <Globe className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                  <span className="text-gray-700">Respect wildlife by maintaining appropriate distances</span>
                </li>
                <li className="flex items-start">
                  <Globe className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                  <span className="text-gray-700">Conserve water and energy in your accommodations</span>
                </li>
                <li className="flex items-start">
                  <Globe className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                  <span className="text-gray-700">Support local businesses and artisans</span>
                </li>
                <li className="flex items-start">
                  <Globe className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                  <span className="text-gray-700">Stay on designated trails when hiking or exploring</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="max-w-4xl mx-auto mt-12 text-center">
            <Link
              to="/chatbot"
              className="inline-block px-6 py-3 bg-blue-900 text-white font-medium rounded-lg hover:bg-blue-800 transition-colors"
            >
              Get Personalized Eco Travel Advice
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EcoTravelPage;