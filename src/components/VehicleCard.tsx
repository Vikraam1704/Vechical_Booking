import React, { useState } from 'react';
import { Star, Users, Fuel, Settings, Heart, MapPin } from 'lucide-react';
import { Vehicle } from '../types';

interface VehicleCardProps {
  vehicle: Vehicle;
  onBook: (vehicle: Vehicle) => void;
  onToggleFavorite?: (vehicleId: string) => void;
  isFavorite?: boolean;
}

export default function VehicleCard({ vehicle, onBook, onToggleFavorite, isFavorite = false }: VehicleCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-200">
      <div className="relative overflow-hidden">
        <div className={`transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
            onLoad={() => setImageLoaded(true)}
          />
        </div>
        
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse" />
        )}
        
        {/* Like button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite?.(vehicle.id);
          }}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
        >
          <Heart 
            className={`w-5 h-5 transition-colors ${
              isFavorite ? 'text-red-500 fill-current' : 'text-gray-400 hover:text-red-400'
            }`} 
          />
        </button>

        {/* Availability badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            vehicle.available 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {vehicle.available ? 'Available' : 'Booked'}
          </span>
        </div>

        {/* Location badge */}
        <div className="absolute bottom-3 left-3 bg-white bg-opacity-90 rounded-lg px-3 py-1 flex items-center">
          <MapPin className="w-3 h-3 text-gray-600 mr-1" />
          <span className="text-xs font-medium text-gray-700">{vehicle.location}</span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-lg font-bold text-gray-900">{vehicle.name}</h3>
            <p className="text-gray-600 text-sm font-medium">{vehicle.category}</p>
          </div>
          <div className="flex items-center bg-yellow-100 px-2 py-1 rounded-lg">
            <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
            <span className="text-sm font-semibold text-yellow-700">{vehicle.rating}</span>
          </div>
        </div>

        {/* Vehicle specs */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="flex items-center justify-center p-2 bg-gray-50 rounded-lg">
            <Fuel className="w-4 h-4 text-blue-600 mr-1" />
            <span className="text-xs font-medium text-gray-700">{vehicle.fuelType}</span>
          </div>
          <div className="flex items-center justify-center p-2 bg-gray-50 rounded-lg">
            <Settings className="w-4 h-4 text-green-600 mr-1" />
            <span className="text-xs font-medium text-gray-700">{vehicle.transmission}</span>
          </div>
          {vehicle.seats && (
            <div className="flex items-center justify-center p-2 bg-gray-50 rounded-lg">
              <Users className="w-4 h-4 text-purple-600 mr-1" />
              <span className="text-xs font-medium text-gray-700">{vehicle.seats} seats</span>
            </div>
          )}
        </div>

        {/* Price and booking */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <div className="flex items-baseline">
              <span className="text-2xl font-bold text-gray-900">₹{vehicle.pricePerDay.toLocaleString()}</span>
              <span className="text-sm text-gray-500 ml-1 font-medium">/day</span>
            </div>
          </div>
          
          <button
            onClick={() => onBook(vehicle)}
            disabled={!vehicle.available}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              vehicle.available
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {vehicle.available ? 'Book Now' : 'Unavailable'}
          </button>
        </div>
      </div>
    </div>
  );
}