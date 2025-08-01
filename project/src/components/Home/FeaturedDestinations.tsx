import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Leaf } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const FeaturedDestinations: React.FC = () => {
  const { destinations, setSelectedDestination } = useAppContext();
  const featuredDestinations = destinations.slice(0, 3);

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Eco-Friendly Destinations</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover our handpicked selection of sustainable destinations that offer unforgettable experiences while preserving local ecosystems and communities.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDestinations.map((destination) => (
            <div key={destination.id} className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={destination.image} 
                  alt={destination.name} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full flex items-center">
                  <Leaf className="h-4 w-4 mr-1" />
                  <span>Eco Rating: {destination.ecoRating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-2">{destination.name}</h3>
                <p className="flex items-center text-gray-600 mb-4">
                  <span>{destination.location}</span>
                </p>
                <p className="text-gray-700 mb-6 line-clamp-3">
                  {destination.description}
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-green-600 font-bold text-xl">
                    From ${destination.price}
                  </p>
                  <Link
                    to={`/destinations/${destination.id}`}
                    className="flex items-center text-blue-900 font-medium hover:text-green-600 transition-colors"
                    onClick={() => setSelectedDestination(destination)}
                  >
                    <span>View Details</span>
                    <ChevronRight className="h-5 w-5 ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link 
            to="/destinations" 
            className="inline-flex items-center px-6 py-3 bg-blue-900 text-white font-medium rounded-full hover:bg-blue-800 transition-colors"
          >
            <span>View All Destinations</span>
            <ChevronRight className="h-5 w-5 ml-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;