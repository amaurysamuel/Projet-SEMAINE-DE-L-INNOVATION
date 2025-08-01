import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Leaf } from 'lucide-react';
import { Destination } from '../../types';
import { useAppContext } from '../../context/AppContext';

interface DestinationCardProps {
  destination: Destination;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  const { setSelectedDestination } = useAppContext();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl">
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
  );
};

export default DestinationCard;