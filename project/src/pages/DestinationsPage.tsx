import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout/Layout';
import DestinationCard from '../components/Destinations/DestinationCard';
import DestinationFilters from '../components/Destinations/DestinationFilters';
import { useAppContext } from '../context/AppContext';
import { Destination } from '../types';
import { Search, SlidersHorizontal } from 'lucide-react';

const DestinationsPage: React.FC = () => {
  const { destinations } = useAppContext();
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>(destinations);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    filterDestinations(e.target.value);
  };

  const filterDestinations = (query: string) => {
    const filtered = destinations.filter(destination => 
      destination.name.toLowerCase().includes(query.toLowerCase()) ||
      destination.location.toLowerCase().includes(query.toLowerCase()) ||
      destination.description.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredDestinations(filtered);
  };

  const handleFilterChange = (filters: any) => {
    let filtered = [...destinations];
    
    // Filter by eco rating
    if (filters.ecoRating !== null) {
      filtered = filtered.filter(dest => dest.ecoRating >= filters.ecoRating);
    }
    
    // Filter by price range
    if (filters.priceRange !== null) {
      filtered = filtered.filter(
        dest => dest.price >= filters.priceRange[0] && dest.price <= filters.priceRange[1]
      );
    }
    
    // Filter by location
    if (filters.location !== null) {
      filtered = filtered.filter(dest => dest.location === filters.location);
    }
    
    // Also apply any existing search query
    if (searchQuery) {
      filtered = filtered.filter(destination => 
        destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        destination.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        destination.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredDestinations(filtered);
  };

  return (
    <Layout>
      <section className="bg-blue-900 py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Discover <span className="text-green-400">Eco-Friendly</span> Destinations
            </h1>
            <p className="text-xl text-blue-100 mb-12">
              Explore our selection of sustainable destinations that offer unforgettable experiences while preserving local ecosystems and communities.
            </p>
            
            <div className="relative mx-auto max-w-2xl">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearch}
                placeholder="Search destinations, locations, or experiences..."
                className="block w-full pl-10 pr-4 py-3 border border-transparent rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:bg-white focus:border-green-300 focus:ring focus:ring-green-200 focus:ring-opacity-50"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row">
            {/* Filters - Desktop */}
            <div className="hidden md:block md:w-1/4 lg:w-1/5 pr-8">
              <DestinationFilters onFilterChange={handleFilterChange} />
            </div>
            
            {/* Mobile Filter Toggle */}
            <div className="md:hidden mb-6">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center justify-center w-full px-4 py-2 bg-blue-900 text-white rounded-lg"
              >
                <SlidersHorizontal className="h-5 w-5 mr-2" />
                <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
              </button>
              
              {showFilters && (
                <div className="mt-4">
                  <DestinationFilters onFilterChange={handleFilterChange} />
                </div>
              )}
            </div>
            
            {/* Destinations Grid */}
            <div className="md:w-3/4 lg:w-4/5">
              {filteredDestinations.length === 0 ? (
                <div className="text-center py-16">
                  <h3 className="text-xl font-bold text-blue-900 mb-2">No destinations found</h3>
                  <p className="text-gray-600">
                    Try adjusting your filters or search criteria to find the perfect eco-friendly destination.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-6 flex justify-between items-center">
                    <p className="text-gray-600">
                      Showing <span className="font-medium">{filteredDestinations.length}</span> destinations
                    </p>
                    <div className="flex items-center">
                      <label htmlFor="sort" className="mr-2 text-sm text-gray-600">Sort by:</label>
                      <select
                        id="sort"
                        className="text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 py-1"
                      >
                        <option value="eco">Eco Rating (High to Low)</option>
                        <option value="price-low">Price (Low to High)</option>
                        <option value="price-high">Price (High to Low)</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredDestinations.map(destination => (
                      <DestinationCard 
                        key={destination.id} 
                        destination={destination} 
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DestinationsPage;