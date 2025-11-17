import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Star, Phone, MessageCircle, X, Car, Bike, CheckCircle, AlertCircle, XCircle } from 'lucide-react';

interface BookedVehicle {
  id: string;
  vehicle: any;
  bookingId: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  location: string;
  totalAmount: number;
  status: 'upcoming' | 'active' | 'completed' | 'cancelled';
  driverName?: string;
  driverPhone?: string;
  vehicleNumber?: string;
}

interface BookedVehiclesPageProps {
  onClose: () => void;
}

export default function BookedVehiclesPage({ onClose }: BookedVehiclesPageProps) {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'active' | 'completed' | 'cancelled'>('upcoming');

  // Mock booked vehicles data
  const [bookedVehicles] = useState<BookedVehicle[]>([
    {
      id: '1',
      vehicle: {
        id: '1',
        name: 'Maruti Swift',
        price: 1200,
        image: 'https://images.unsplash.com/photo-1619767886558-efdc259b6e09?auto=format&fit=crop&w=600&q=80',
        type: 'car',
        category: 'Hatchback',
        fuelType: 'Petrol',
        transmission: 'Manual',
        seats: 5,
        rating: 4.2,
        reviews: 156,
        features: ['AC', 'Music System', 'Power Steering'],
        available: false,
        location: 'Mumbai',
      },
      bookingId: 'ER123456',
      pickupDate: '2024-01-15',
      pickupTime: '10:00',
      returnDate: '2024-01-17',
      returnTime: '18:00',
      location: 'Andheri West, Mumbai',
      totalAmount: 3540,
      status: 'upcoming',
      driverName: 'Rajesh Kumar',
      driverPhone: '+91 98765 43210',
      vehicleNumber: 'MH 01 AB 1234'
    },
    {
      id: '2',
      vehicle: {
        id: '5',
        name: 'Royal Enfield Classic 350',
        price: 800,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80',
        type: 'bike',
        category: 'Cruiser',
        fuelType: 'Petrol',
        transmission: 'Manual',
        rating: 4.6,
        reviews: 245,
        features: ['Electric Start', 'Digital Console'],
        available: false,
        location: 'Goa',
      },
      bookingId: 'ER789012',
      pickupDate: '2024-01-10',
      pickupTime: '09:00',
      returnDate: '2024-01-12',
      returnTime: '20:00',
      location: 'Panaji, Goa',
      totalAmount: 2360,
      status: 'active',
      vehicleNumber: 'GA 01 CD 5678'
    },
    {
      id: '3',
      vehicle: {
        id: '2',
        name: 'Hyundai Creta',
        price: 2500,
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80',
        type: 'car',
        category: 'SUV',
        fuelType: 'Diesel',
        transmission: 'Automatic',
        seats: 7,
        rating: 4.5,
        reviews: 203,
        features: ['AC', 'GPS', 'Bluetooth'],
        available: true,
        location: 'Delhi',
      },
      bookingId: 'ER345678',
      pickupDate: '2024-01-05',
      pickupTime: '08:00',
      returnDate: '2024-01-08',
      returnTime: '19:00',
      location: 'Connaught Place, Delhi',
      totalAmount: 8850,
      status: 'completed'
    }
  ]);

  const filteredBookings = bookedVehicles.filter(booking => booking.status === activeTab);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'upcoming': return <Clock className="w-5 h-5 text-amber-400" />;
      case 'active': return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'completed': return <CheckCircle className="w-5 h-5 text-cyan-400" />;
      case 'cancelled': return <XCircle className="w-5 h-5 text-red-400" />;
      default: return <AlertCircle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'border-amber-400/30 bg-amber-500/10';
      case 'active': return 'border-emerald-400/30 bg-emerald-500/10';
      case 'completed': return 'border-cyan-400/30 bg-cyan-500/10';
      case 'cancelled': return 'border-red-400/30 bg-red-500/10';
      default: return 'border-gray-400/30 bg-gray-500/10';
    }
  };

  const tabs = [
    { key: 'upcoming', label: 'Upcoming', count: bookedVehicles.filter(b => b.status === 'upcoming').length },
    { key: 'active', label: 'Active', count: bookedVehicles.filter(b => b.status === 'active').length },
    { key: 'completed', label: 'Completed', count: bookedVehicles.filter(b => b.status === 'completed').length },
    { key: 'cancelled', label: 'Cancelled', count: bookedVehicles.filter(b => b.status === 'cancelled').length },
  ];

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
          <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <button
                  onClick={onClose}
                  className="mr-4 p-2 text-gray-400 hover:text-cyan-400 hover:bg-gray-800/50 rounded-full transition-all duration-200 border border-gray-700/50"
                >
                  ←
                </button>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    My Bookings
                  </h1>
                  <p className="text-gray-400 mt-1">Manage your vehicle bookings</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-6 h-6 text-emerald-400" />
                <span className="text-emerald-400 font-bold text-lg">{bookedVehicles.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex space-x-1 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-2 mb-8 border border-gray-700/50">
            {tabs.map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`flex-1 flex items-center justify-center px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                  activeTab === key
                    ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/50'
                }`}
              >
                {label}
                {count > 0 && (
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-bold ${
                    activeTab === key ? 'bg-white/20' : 'bg-gray-600/50'
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Bookings List */}
          {filteredBookings.length > 0 ? (
            <div className="space-y-6">
              {filteredBookings.map((booking) => (
                <div key={booking.id} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-gray-700/50 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300">
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <img
                            src={booking.vehicle.image}
                            alt={booking.vehicle.name}
                            className="w-20 h-20 object-cover rounded-xl border border-gray-600/50"
                          />
                          <div className="absolute -top-2 -right-2">
                            {booking.vehicle.type === 'car' ? (
                              <Car className="w-6 h-6 text-cyan-400 bg-gray-800 rounded-full p-1 border border-gray-600" />
                            ) : (
                              <Bike className="w-6 h-6 text-purple-400 bg-gray-800 rounded-full p-1 border border-gray-600" />
                            )}
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{booking.vehicle.name}</h3>
                          <p className="text-gray-400 font-medium">{booking.vehicle.category}</p>
                          <div className="flex items-center mt-1">
                            <Star className="w-4 h-4 text-amber-400 fill-current mr-1" />
                            <span className="text-sm text-amber-300 font-semibold">{booking.vehicle.rating}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(booking.status)}`}>
                          {getStatusIcon(booking.status)}
                          <span className="ml-2 capitalize">{booking.status}</span>
                        </div>
                        <p className="text-gray-400 text-sm mt-2">#{booking.bookingId}</p>
                      </div>
                    </div>

                    {/* Booking Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                      <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                        <div className="flex items-center text-emerald-400 mb-2">
                          <Calendar className="w-5 h-5 mr-2" />
                          <span className="font-semibold">Pickup</span>
                        </div>
                        <p className="text-white font-medium">{booking.pickupDate}</p>
                        <p className="text-gray-400 text-sm">{booking.pickupTime}</p>
                      </div>
                      
                      <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                        <div className="flex items-center text-red-400 mb-2">
                          <Calendar className="w-5 h-5 mr-2" />
                          <span className="font-semibold">Return</span>
                        </div>
                        <p className="text-white font-medium">{booking.returnDate}</p>
                        <p className="text-gray-400 text-sm">{booking.returnTime}</p>
                      </div>
                      
                      <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                        <div className="flex items-center text-cyan-400 mb-2">
                          <MapPin className="w-5 h-5 mr-2" />
                          <span className="font-semibold">Location</span>
                        </div>
                        <p className="text-white font-medium text-sm">{booking.location}</p>
                      </div>
                    </div>

                    {/* Driver Info (for active bookings) */}
                    {booking.status === 'active' && booking.driverName && (
                      <div className="bg-emerald-500/10 border border-emerald-400/30 rounded-xl p-4 mb-6">
                        <h4 className="font-semibold text-emerald-400 mb-3">Driver Details</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-gray-400 text-sm">Driver Name</p>
                            <p className="text-white font-medium">{booking.driverName}</p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm">Vehicle Number</p>
                            <p className="text-white font-medium">{booking.vehicleNumber}</p>
                          </div>
                        </div>
                        <div className="flex space-x-3 mt-4">
                          <button className="flex items-center px-4 py-2 bg-emerald-600/20 text-emerald-400 rounded-lg hover:bg-emerald-600/30 transition-all duration-200 border border-emerald-500/30">
                            <Phone className="w-4 h-4 mr-2" />
                            Call Driver
                          </button>
                          <button className="flex items-center px-4 py-2 bg-cyan-600/20 text-cyan-400 rounded-lg hover:bg-cyan-600/30 transition-all duration-200 border border-cyan-500/30">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Message
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-700/50">
                      <div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                          ₹{booking.totalAmount.toLocaleString()}
                        </span>
                        <span className="text-gray-400 text-sm ml-2">Total Amount</span>
                      </div>
                      
                      <div className="flex space-x-3">
                        {booking.status === 'upcoming' && (
                          <>
                            <button className="px-4 py-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 transition-all duration-200 border border-red-500/30">
                              Cancel Booking
                            </button>
                            <button className="px-4 py-2 bg-amber-600/20 text-amber-400 rounded-lg hover:bg-amber-600/30 transition-all duration-200 border border-amber-500/30">
                              Modify Booking
                            </button>
                          </>
                        )}
                        {booking.status === 'completed' && (
                          <button className="px-4 py-2 bg-purple-600/20 text-purple-400 rounded-lg hover:bg-purple-600/30 transition-all duration-200 border border-purple-500/30">
                            Rate & Review
                          </button>
                        )}
                        <button className="px-4 py-2 bg-cyan-600/20 text-cyan-400 rounded-lg hover:bg-cyan-600/30 transition-all duration-200 border border-cyan-500/30">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-700/50">
                <Calendar className="w-12 h-12 text-gray-500" />
              </div>
              <div className="text-gray-300 text-xl mb-2 font-semibold">
                No {activeTab} bookings
              </div>
              <div className="text-gray-500 mb-6">
                {activeTab === 'upcoming' && 'You don\'t have any upcoming bookings.'}
                {activeTab === 'active' && 'No active bookings at the moment.'}
                {activeTab === 'completed' && 'No completed bookings to show.'}
                {activeTab === 'cancelled' && 'No cancelled bookings.'}
              </div>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white rounded-xl hover:from-emerald-700 hover:to-cyan-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Book a Vehicle
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}