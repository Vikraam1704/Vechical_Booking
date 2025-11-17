import React, { useState } from 'react';
import { Search, MapPin, Calendar, Clock, Bell, Heart, User, Menu, Car } from 'lucide-react';
import VehicleCard from './components/VehicleCard';
import FilterPanel from './components/FilterPanel';
import AuthModal from './components/AuthModal';
import BookingModal from './components/BookingModal';
import FavoritesPage from './components/FavoritesPage';
import NotificationsPage from './components/NotificationsPage';
import BookedVehiclesPage from './components/BookedVehiclesPage';
import { vehicles } from './data/vehicles';
import { Vehicle, User as UserType } from './types';

function App() {
  const [searchLocation, setSearchLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [returnTime, setReturnTime] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'favorites' | 'notifications' | 'bookings'>('home');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'booking' as const,
      title: 'Booking Confirmed',
      message: 'Your Maruti Swift booking for tomorrow has been confirmed',
      time: '2 hours ago',
      read: false
    },
    {
      id: '2',
      type: 'payment' as const,
      title: 'Payment Successful',
      message: 'Payment of ₹2,400 processed successfully',
      time: '1 day ago',
      read: false
    }
  ]);

  // Filter states
  const [priceRange, setPriceRange] = useState([500, 10000]);
  const [selectedFuelTypes, setSelectedFuelTypes] = useState<string[]>([]);
  const [selectedTransmissions, setSelectedTransmissions] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);

  const handleSearch = () => {
    console.log('Searching for vehicles...');
  };

  const handleBookVehicle = (vehicle: Vehicle) => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }
    
    if (!pickupDate || !pickupTime) {
      alert('Please select pickup date and time first');
      return;
    }
    
    setSelectedVehicle(vehicle);
    setShowBookingModal(true);
  };

  const handleLogin = (userData: UserType) => {
    setCurrentUser(userData);
    setShowAuthModal(false);
  };

  const handleBookingConfirm = (bookingData: any) => {
    const newBooking = {
      id: `BK${Date.now()}`,
      vehicle: selectedVehicle!,
      customerDetails: bookingData.customerDetails,
      pickupDate,
      returnDate,
      pickupTime,
      returnTime: returnTime || pickupTime,
      location: searchLocation || selectedVehicle!.location,
      totalAmount: bookingData.paymentDetails.amount,
      status: 'upcoming',
      bookingId: `ER${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      paymentMethod: bookingData.paymentDetails.method
    };
    
    setBookings([...bookings, newBooking]);
    setShowBookingModal(false);
    setSelectedVehicle(null);
    
    const successNotification = {
      id: Date.now().toString(),
      type: 'booking' as const,
      title: 'Booking Successful!',
      message: `Your ${selectedVehicle?.name} has been booked successfully. Booking ID: ${newBooking.bookingId}`,
      time: 'Just now',
      read: false
    };
    setNotifications([successNotification, ...notifications]);
    
    alert(`🎉 Booking Confirmed!\n\nBooking ID: ${newBooking.bookingId}\nVehicle: ${selectedVehicle?.name}\nTotal: ₹${bookingData.paymentDetails.amount.toLocaleString()}\n\nConfirmation sent to ${bookingData.customerDetails.email}`);
  };

  const toggleFavorite = (vehicleId: string) => {
    setFavorites(prev => 
      prev.includes(vehicleId) 
        ? prev.filter(id => id !== vehicleId)
        : [...prev, vehicleId]
    );
  };

  // Filter vehicles
  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = !searchLocation || 
                         vehicle.name.toLowerCase().includes(searchLocation.toLowerCase()) ||
                         vehicle.location.toLowerCase().includes(searchLocation.toLowerCase());
    const matchesPrice = vehicle.pricePerDay >= priceRange[0] && vehicle.pricePerDay <= priceRange[1];
    const matchesFuel = selectedFuelTypes.length === 0 || selectedFuelTypes.includes(vehicle.fuelType);
    const matchesTransmission = selectedTransmissions.length === 0 || selectedTransmissions.includes(vehicle.transmission);
    const matchesRating = vehicle.rating >= minRating;
    
    return matchesSearch && matchesPrice && matchesFuel && matchesTransmission && matchesRating;
  });

  const unreadNotifications = notifications.filter(n => !n.read).length;

  if (currentPage === 'favorites') {
    return (
      <FavoritesPage
        onClose={() => setCurrentPage('home')}
        onBookVehicle={handleBookVehicle}
      />
    );
  }

  if (currentPage === 'notifications') {
    return (
      <NotificationsPage
        onClose={() => setCurrentPage('home')}
      />
    );
  }

  if (currentPage === 'bookings') {
    return (
      <BookedVehiclesPage
        onClose={() => setCurrentPage('home')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Car className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">RentWheels</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentPage('notifications')}
                className="relative p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Bell className="h-6 w-6" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {unreadNotifications}
                  </span>
                )}
              </button>
              
              <button
                onClick={() => setCurrentPage('favorites')}
                className="p-2 text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Heart className="h-6 w-6" />
              </button>
              
              <button
                onClick={() => setCurrentPage('bookings')}
                className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              >
                <Calendar className="h-6 w-6" />
              </button>
              
              {currentUser ? (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-white">
                      {currentUser.name.charAt(0)}
                    </span>
                  </div>
                  <div className="hidden md:block">
                    <div className="text-sm font-semibold text-gray-900">{currentUser.name}</div>
                    <div className="text-xs text-gray-500">Welcome back!</div>
                  </div>
                  <button
                    onClick={() => setCurrentUser(null)}
                    className="ml-2 px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-xs font-medium"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors font-semibold flex items-center"
                >
                  <User className="w-4 h-4 mr-2" />
                  Login
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Rent. Drive. Explore.
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Book your perfect vehicle in minutes. Trusted by thousands across India.
          </p>

          {/* Search Form */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="inline h-4 w-4 mr-1" />
                  Location
                </label>
                <input
                  type="text"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  placeholder="Enter city or area"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline h-4 w-4 mr-1" />
                  Pickup Date
                </label>
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Clock className="inline h-4 w-4 mr-1" />
                  Pickup Time
                </label>
                <input
                  type="time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Clock className="inline h-4 w-4 mr-1" />
                  Return Time
                </label>
                <input
                  type="time"
                  value={returnTime}
                  onChange={(e) => setReturnTime(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleSearch}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                <Search className="h-5 w-5" />
                <span>Find Vehicles</span>
              </button>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-8 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors border border-gray-300"
              >
                <Menu className="inline h-5 w-5 mr-2" />
                Filter
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-blue-600">500+</div>
              <div className="text-sm text-gray-600 font-medium">Vehicles</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-green-600">50K+</div>
              <div className="text-sm text-gray-600 font-medium">Happy Users</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-purple-600">25+</div>
              <div className="text-sm text-gray-600 font-medium">Cities</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-orange-600">4.8★</div>
              <div className="text-sm text-gray-600 font-medium">Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Panel */}
      {showFilters && (
        <FilterPanel
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          selectedFuelTypes={selectedFuelTypes}
          setSelectedFuelTypes={setSelectedFuelTypes}
          selectedTransmissions={selectedTransmissions}
          setSelectedTransmissions={setSelectedTransmissions}
          minRating={minRating}
          setMinRating={setMinRating}
          onClose={() => setShowFilters(false)}
        />
      )}

      {/* Vehicle Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-gray-900">
              Available Vehicles ({filteredVehicles.length})
            </h3>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors border border-gray-300"
            >
              <Menu className="h-4 w-4 mr-2" />
              Filters
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onBook={handleBookVehicle}
                onToggleFavorite={toggleFavorite}
                isFavorite={favorites.includes(vehicle.id)}
              />
            ))}
          </div>
          
          {filteredVehicles.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🚗</div>
              <h3 className="text-2xl font-semibold text-gray-700 mb-2">No vehicles found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or filters</p>
            </div>
          )}
        </div>
      </section>

      {/* Modals */}
      {showAuthModal && (
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
        />
      )}

      {showBookingModal && selectedVehicle && (
        <BookingModal
          vehicle={selectedVehicle}
          pickupDate={pickupDate}
          returnDate={returnDate}
          pickupTime={pickupTime}
          returnTime={returnTime}
          onClose={() => {
            setShowBookingModal(false);
            setSelectedVehicle(null);
          }}
          onConfirm={handleBookingConfirm}
        />
      )}
    </div>
  );
}

export default App;