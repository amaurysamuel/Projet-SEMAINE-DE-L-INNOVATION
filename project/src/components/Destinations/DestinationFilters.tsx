import React, { useState } from 'react';
import { Filter, X } from 'lucide-react';

interface FilterValues {
  ecoRating: number | null;
  priceRange: [number, number] | null;
  location: string | null;
}

interface DestinationFiltersProps {
  onFilterChange: (filters: FilterValues) => void;
}

const DestinationFilters: React.FC<DestinationFiltersProps> = ({ onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterValues>({
    ecoRating: null,
    priceRange: null,
    location: null
  });

  const locations = ["All Locations", "Costa Rica", "Norway", "New Zealand", "Thailand", "Japan", "Ecuador"];

  const handleEcoRatingChange = (value: number | null) => {
    const newFilters = { ...filters, ecoRating: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceRangeChange = (value: [number, number] | null) => {
    const newFilters = { ...filters, priceRange: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleLocationChange = (value: string | null) => {
    const newFilters = { ...filters, location: value === "All Locations" ? null : value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const resetFilters = () => {
    const newFilters = {
      ecoRating: null,
      priceRange: null,
      location: null
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="mb-8">
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-white border border-gray-300 rounded-lg shadow-sm"
        >
          <div className="flex items-center">
            <Filter className="h-5 w-5 text-gray-500 mr-2" />
            <span className="font-medium">Filters</span>
          </div>
          <span className="text-sm text-green-600">
            {Object.values(filters).some(v => v !== null) ? 'Active' : 'None applied'}
          </span>
        </button>
      </div>
      
      <div className={`${isOpen ? 'block' : 'hidden'} md:block p-6 bg-white rounded-lg shadow-md mt-4 md:mt-0`}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-blue-900">Filters</h3>
          {Object.values(filters).some(v => v !== null) && (
            <button
              onClick={resetFilters}
              className="flex items-center text-sm text-green-600 hover:text-green-700"
            >
              <X className="h-4 w-4 mr-1" />
              <span>Reset all</span>
            </button>
          )}
        </div>
        
        <div className="space-y-6">
          {/* Eco Rating Filter */}
          <div>
            <h4 className="font-medium text-gray-700 mb-3">Eco Rating</h4>
            <div className="space-y-2">
              {[4, 4.5, 4.8].map((rating) => (
                <div key={rating} className="flex items-center">
                  <input
                    type="radio"
                    id={`eco-${rating}`}
                    name="eco-rating"
                    checked={filters.ecoRating === rating}
                    onChange={() => handleEcoRatingChange(filters.ecoRating === rating ? null : rating)}
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  />
                  <label htmlFor={`eco-${rating}`} className="ml-2 text-sm text-gray-700">
                    {rating}+ stars
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          {/* Price Range Filter */}
          <div>
            <h4 className="font-medium text-gray-700 mb-3">Price Range</h4>
            <div className="space-y-2">
              {[
                { label: "Under $1,500", value: [0, 1500] as [number, number] },
                { label: "$1,500 - $2,000", value: [1500, 2000] as [number, number] },
                { label: "$2,000+", value: [2000, 10000] as [number, number] }
              ].map((priceRange) => (
                <div key={priceRange.label} className="flex items-center">
                  <input
                    type="radio"
                    id={`price-${priceRange.label}`}
                    name="price-range"
                    checked={filters.priceRange?.toString() === priceRange.value.toString()}
                    onChange={() => handlePriceRangeChange(
                      filters.priceRange?.toString() === priceRange.value.toString() ? null : priceRange.value
                    )}
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  />
                  <label htmlFor={`price-${priceRange.label}`} className="ml-2 text-sm text-gray-700">
                    {priceRange.label}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          {/* Location Filter */}
          <div>
            <h4 className="font-medium text-gray-700 mb-3">Location</h4>
            <select
              value={filters.location || "All Locations"}
              onChange={(e) => handleLocationChange(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
            >
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationFilters;