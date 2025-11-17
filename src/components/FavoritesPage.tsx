import React, { useState } from 'react';
import { Heart, Search, Filter, Star, MapPin, Calendar, Trash2, Car, Bike } from 'lucide-react';
import { Vehicle } from '../types';

interface FavoritesPageProps {
  onClose: () => void;
  onBookVehicle: (vehicle: Vehicle) => void;
}

export default function FavoritesPage({ onClose, onBookVehicle }: FavoritesPageProps) {
  // Mock favorite vehicles (in real app, this would come from user's favorites)
  const [favoriteVehicles] = useState<Vehicle[]>(
    [
      {
        id: '1',
        name: 'Maruti Swift',
        price: 1200,
        image: 'https://images.unsplash.com/photo-1619767886558-efdc259b6e09?auto=format&fit=crop&w=600&q=80',
        type: 'car' as const,
        category: 'Hatchback',
        fuelType: 'Petrol',
        transmission: 'Manual',
        seats: 5,
        rating: 4.2,
        reviews: 156,
        features: ['AC', 'Music System', 'Power Steering'],
        available: true,
        location: 'Mumbai',
      },
      {
        id: '5',
        name: 'Royal Enfield Classic 350',
        price: 800,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80',
        type: 'bike' as const,
        category: 'Cruiser',
        fuelType: 'Petrol',
        transmission: 'Manual',
        rating: 4.6,
        reviews: 245,
        features: ['Electric Start', 'Digital Console'],
        available: true,
        location: 'Goa',
      }
    ]
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'car' | 'bike'>('all');

  const filteredFavorites = favoriteVehicles.filter(vehicle => {
    const matchesSearch = vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vehicle.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || vehicle.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const removeFavorite = (vehicleId: string) => {
    // In real app, this would update the user's favorites
    console.log('Remove favorite:', vehicleId);
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black z-50 overflow-y-auto">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <div className="bg-gray-900/80 backdrop-blur-md border-b border-gray-700/50 sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <button
                  onClick={onClose}
                  className="mr-4 p-2 text-gray-400 hover:text-cyan-400 hover:bg-gray-800/50 rounded-full transition-all duration-200 border border-gray-700/50"
                >
                  ←
                </button>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    My Favorites
                  </h1>
                  <p className="text-gray-400 mt-1">Your saved vehicles</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="w-6 h-6 text-pink-400 fill-current" />
                <span className="text-pink-400 font-bold text-lg">{favoriteVehicles.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-4 w-5 h-5 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your favorites..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-600 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all duration-200 bg-gray-800/50 text-white placeholder-gray-500"
              />
            </div>
            <div className="flex space-x-2">
              {[
                { key: 'all', label: 'All', icon: Filter },
                { key: 'car', label: 'Cars', icon: Car },
                { key: 'bike', label: 'Bikes', icon: Bike }
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setFilterType(key as any)}
                  className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 border ${
                    filterType === key
                      ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white border-pink-500/50 shadow-lg'
                      : 'bg-gray-800/50 text-gray-400 border-gray-700/50 hover:text-gray-200 hover:bg-gray-700/50'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Favorites Grid */}
          {filteredFavorites.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredFavorites.map((vehicle) => (
                <div key={vehicle.id} className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300 transform hover:-translate-y-2 border border-gray-700/50 hover:border-pink-500/30">
                  <div className="relative overflow-hidden">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Remove from favorites */}
                    <button
                      onClick={() => removeFavorite(vehicle.id)}
                      className="absolute top-4 right-4 p-2 bg-red-500/20 backdrop-blur-sm rounded-full shadow-lg hover:bg-red-500/30 transition-all duration-200 transform hover:scale-110 border border-red-400/50"
                    >
                      <Trash2 className="w-5 h-5 text-red-400" />
                    </button>

                    {/* Location badge */}
                    <div className="absolute bottom-4 left-4 bg-gray-900/80 backdrop-blur-sm rounded-lg px-3 py-1 flex items-center border border-gray-600/50">
                      <MapPin className="w-3 h-3 text-cyan-400 mr-1" />
                      <span className="text-xs font-medium text-gray-200">{vehicle.location}</span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-pink-400 transition-colors duration-200">
                          {vehicle.name}
                        </h3>
                        <p className="text-gray-400 text-sm font-medium">{vehicle.category}</p>
                      </div>
                      <div className="flex items-center bg-amber-500/20 px-2 py-1 rounded-lg border border-amber-400/30">
                        <Star className="w-4 h-4 text-amber-400 fill-current mr-1" />
                        <span className="text-sm font-semibold text-amber-300">{vehicle.rating}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-700/50">
                      <div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">₹{vehicle.price.toLocaleString()}</span>
                        <span className="text-sm text-gray-400 ml-1">/day</span>
                      </div>
                      
                      <button
                        onClick={() => onBookVehicle(vehicle)}
                        className="flex items-center px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-xl hover:from-pink-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-pink-500/25 font-semibold"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-700/50">
                <Heart className="w-12 h-12 text-gray-500" />
              </div>
              <div className="text-gray-300 text-xl mb-2 font-semibold">No favorites found</div>
              <div className="text-gray-500 mb-6">Start adding vehicles to your favorites</div>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-xl hover:from-pink-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Browse Vehicles
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}