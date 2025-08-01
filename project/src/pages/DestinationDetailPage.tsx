import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import { useAppContext } from '../context/AppContext';
import { 
  Calendar, 
  Users, 
  MapPin, 
  Star, 
  Leaf, 
  Wind, 
  Landmark, 
  ChevronLeft,
  Share2
} from 'lucide-react';

const DestinationDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { destinations, selectedDestination, setSelectedDestination } = useAppContext();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // If no selected destination, find it from the URL parameter
    if (!selectedDestination && id) {
      const destination = destinations.find(d => d.id === id);
      if (destination) {
        setSelectedDestination(destination);
      } else {
        // If destination not found, navigate back to destinations page
        navigate('/destinations');
      }
    }
  }, [id, selectedDestination, destinations, setSelectedDestination, navigate]);

  if (!selectedDestination) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16">
          <p>Loading destination...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url(${selectedDestination.image})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 to-blue-900/40"></div>
        
        <div className="absolute top-8 left-4 md:left-8">
          <button 
            onClick={() => navigate('/destinations')}
            className="flex items-center justify-center h-10 w-10 bg-white bg-opacity-80 backdrop-blur-md rounded-full hover:bg-opacity-100 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-blue-900" />
          </button>
        </div>
        
        <div className="absolute top-8 right-4 md:right-8">
          <button className="flex items-center justify-center h-10 w-10 bg-white bg-opacity-80 backdrop-blur-md rounded-full hover:bg-opacity-100 transition-colors">
            <Share2 className="h-5 w-5 text-blue-900" />
          </button>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
          <div className="container mx-auto">
            <div className="flex items-center mb-2">
              <MapPin className="h-5 w-5 text-green-400 mr-2" />
              <span className="text-green-300">{selectedDestination.location}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{selectedDestination.name}</h1>
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <div className="bg-green-600 px-3 py-1 rounded-full flex items-center">
                <Leaf className="h-4 w-4 mr-1" />
                <span>Eco Rating: {selectedDestination.ecoRating}</span>
              </div>
              <div className="flex items-center">
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400 mr-1" />
                <span>4.8 (128 reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Main Content */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Description and Details */}
            <div className="lg:w-2/3">
              <div className="prose max-w-none">
                <h2 className="text-2xl font-bold text-blue-900 mb-4">About {selectedDestination.name}</h2>
                <p className="text-gray-700 mb-6">{selectedDestination.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
                  <div>
                    <h3 className="text-xl font-bold text-blue-900 mb-4">Key Attractions</h3>
                    <ul className="space-y-3">
                      {selectedDestination.attractions.map((attraction, index) => (
                        <li key={index} className="flex items-start">
                          <Landmark className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{attraction}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-blue-900 mb-4">Eco Features</h3>
                    <ul className="space-y-3">
                      {selectedDestination.ecoFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <Wind className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="my-10">
                  <h3 className="text-xl font-bold text-blue-900 mb-4">Conservation Impact</h3>
                  <p className="text-gray-700 mb-4">
                    When you book this destination through TUI GTG, you're directly contributing to local conservation efforts and sustainable tourism practices. Our partners in {selectedDestination.location} are committed to preserving the natural beauty and cultural heritage of the region.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <Leaf className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>5% of your booking directly funds local conservation projects</span>
                    </li>
                    <li className="flex items-start">
                      <Leaf className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>All accommodations meet or exceed our strict sustainability criteria</span>
                    </li>
                    <li className="flex items-start">
                      <Leaf className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Carbon offsetting included for all transportation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Booking Card */}
            <div className="lg:w-1/3">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-20">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <p className="text-gray-600 text-sm">Starting from</p>
                    <p className="text-3xl font-bold text-green-600">${selectedDestination.price}</p>
                    <p className="text-gray-600 text-sm">per person</p>
                  </div>
                  <div className="bg-green-100 p-2 rounded-lg">
                    <Leaf className="h-8 w-8 text-green-600" />
                  </div>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-gray-400" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Select dates" 
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                  
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Users className="h-5 w-5 text-gray-400" />
                    </div>
                    <select 
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-green-500 focus:border-green-500"
                    >
                      <option value="">Travelers</option>
                      <option value="1">1 Traveler</option>
                      <option value="2">2 Travelers</option>
                      <option value="3">3 Travelers</option>
                      <option value="4">4+ Travelers</option>
                    </select>
                  </div>
                </div>
                
                <button className="w-full py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors mb-4">
                  Book Now
                </button>
                
                <button className="w-full py-3 bg-blue-900 text-white font-medium rounded-lg hover:bg-blue-800 transition-colors">
                  Customize This Trip
                </button>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-medium text-gray-800 mb-2">This booking includes:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start">
                      <Leaf className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
                      <span>Carbon offset for all transportation</span>
                    </li>
                    <li className="flex items-start">
                      <Leaf className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
                      <span>Eco-certified accommodations</span>
                    </li>
                    <li className="flex items-start">
                      <Leaf className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
                      <span>Contribution to local conservation</span>
                    </li>
                    <li className="flex items-start">
                      <Leaf className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
                      <span>Sustainable activity options</span>
                    </li>
                    <li className="flex items-start">
                      <Leaf className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
                      <span>Expert eco-guide</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DestinationDetailPage;