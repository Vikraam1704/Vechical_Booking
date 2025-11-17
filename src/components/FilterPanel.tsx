import React from 'react';
import { Filter, X } from 'lucide-react';

interface FilterPanelProps {
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  selectedFuelTypes: string[];
  setSelectedFuelTypes: (types: string[]) => void;
  selectedTransmissions: string[];
  setSelectedTransmissions: (transmissions: string[]) => void;
  minRating: number;
  setMinRating: (rating: number) => void;
  onClose: () => void;
}

export default function FilterPanel({
  priceRange,
  setPriceRange,
  selectedFuelTypes,
  setSelectedFuelTypes,
  selectedTransmissions,
  setSelectedTransmissions,
  minRating,
  setMinRating,
  onClose
}: FilterPanelProps) {
  const handleFuelTypeChange = (fuelType: string) => {
    setSelectedFuelTypes(
      selectedFuelTypes.includes(fuelType)
        ? selectedFuelTypes.filter(type => type !== fuelType)
        : [...selectedFuelTypes, fuelType]
    );
  };

  const handleTransmissionChange = (transmission: string) => {
    setSelectedTransmissions(
      selectedTransmissions.includes(transmission)
        ? selectedTransmissions.filter(type => type !== transmission)
        : [...selectedTransmissions, transmission]
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 md:hidden">
      <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold flex items-center text-gray-900">
            <Filter className="w-5 h-5 mr-2 text-blue-600" />
            Filters
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Price Range */}
          <div>
            <h3 className="font-semibold mb-3 text-gray-800">Price Range (per day)</h3>
            <div className="space-y-2">
              <input
                type="range"
                min="500"
                max="10000"
                step="500"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([500, parseInt(e.target.value)])}
                className="w-full accent-blue-600"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>₹500</span>
                <span className="text-blue-600 font-semibold">₹{priceRange[1]}</span>
              </div>
            </div>
          </div>

          {/* Fuel Type */}
          <div>
            <h3 className="font-semibold mb-3 text-gray-800">Fuel Type</h3>
            <div className="space-y-2">
              {['Petrol', 'Diesel', 'Electric', 'CNG'].map((fuel) => (
                <label key={fuel} className="flex items-center p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedFuelTypes.includes(fuel)}
                    onChange={() => handleFuelTypeChange(fuel)}
                    className="mr-3 accent-blue-600"
                  />
                  <span className="text-gray-700">{fuel}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Transmission */}
          <div>
            <h3 className="font-semibold mb-3 text-gray-800">Transmission</h3>
            <div className="space-y-2">
              {['Manual', 'Automatic'].map((trans) => (
                <label key={trans} className="flex items-center p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedTransmissions.includes(trans)}
                    onChange={() => handleTransmissionChange(trans)}
                    className="mr-3 accent-blue-600"
                  />
                  <span className="text-gray-700">{trans}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div>
            <h3 className="font-semibold mb-3 text-gray-800">Minimum Rating</h3>
            <div className="space-y-2">
              {[0, 3, 4, 4.5].map((rating) => (
                <label key={rating} className="flex items-center p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <input
                    type="radio"
                    name="rating"
                    value={rating}
                    checked={minRating === rating}
                    onChange={(e) => setMinRating(parseFloat(e.target.value))}
                    className="mr-3 accent-blue-600"
                  />
                  <span className="text-gray-700">{rating === 0 ? 'All Ratings' : `${rating}+ Stars`}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
}