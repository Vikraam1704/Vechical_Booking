import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, CreditCard, Smartphone, CheckCircle, ArrowLeft, Shield, Star, User, Phone, Mail } from 'lucide-react';
import { Vehicle } from '../types';

interface BookingModalProps {
  vehicle: Vehicle;
  pickupDate: string;
  returnDate: string;
  pickupTime: string;
  returnTime: string;
  onClose: () => void;
  onConfirm: (bookingData: any) => void;
}

export default function BookingModal({
  vehicle,
  pickupDate,
  returnDate,
  pickupTime,
  returnTime,
  onClose,
  onConfirm,
}: BookingModalProps) {
  const [step, setStep] = useState<'details' | 'customer' | 'payment' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking' | 'wallet'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Customer details state
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    drivingLicense: ''
  });

  // Payment details state
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    upiId: '',
    bankAccount: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const calculateDays = () => {
    if (!pickupDate || !returnDate) return 1;
    const startDate = new Date(pickupDate);
    const endDate = new Date(returnDate);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(1, diffDays);
  };

  const days = calculateDays();
  const subtotal = vehicle.pricePerDay * days;
  const gst = Math.round(subtotal * 0.18);
  const insurance = Math.round(subtotal * 0.05);
  const total = subtotal + gst + insurance;

  const validateCustomerDetails = () => {
    const newErrors: Record<string, string> = {};
    
    if (!customerDetails.name.trim()) newErrors.name = 'Name is required';
    if (!customerDetails.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(customerDetails.email)) newErrors.email = 'Invalid email format';
    if (!customerDetails.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^[6-9]\d{9}$/.test(customerDetails.phone)) newErrors.phone = 'Invalid phone number';
    if (!customerDetails.address.trim()) newErrors.address = 'Address is required';
    if (!customerDetails.drivingLicense.trim()) newErrors.drivingLicense = 'Driving license is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePaymentDetails = () => {
    const newErrors: Record<string, string> = {};
    
    if (paymentMethod === 'card') {
      if (!paymentDetails.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
      if (!paymentDetails.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required';
      if (!paymentDetails.cvv.trim()) newErrors.cvv = 'CVV is required';
    } else if (paymentMethod === 'upi') {
      if (!paymentDetails.upiId.trim()) newErrors.upiId = 'UPI ID is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCustomerSubmit = () => {
    if (validateCustomerDetails()) {
      setStep('payment');
    }
  };

  const handlePayment = async () => {
    if (!validatePaymentDetails()) return;
    
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setStep('success');
    setIsProcessing(false);
    
    // Auto close and confirm booking after 3 seconds
    setTimeout(() => {
      const bookingData = {
        vehicle,
        customerDetails,
        paymentDetails: {
          method: paymentMethod,
          amount: total,
          currency: 'INR',
        },
        bookingDetails: {
          pickupDate,
          returnDate,
          pickupTime,
          returnTime,
          days,
          total
        }
      };
      
      onConfirm(bookingData);
      onClose();
      setStep('details');
    }, 3000);
  };

  const paymentMethods = [
    { id: 'upi', name: 'UPI (PhonePe, Google Pay, Paytm)', icon: Smartphone, color: 'text-emerald-400', popular: true },
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, color: 'text-cyan-400', popular: false },
    { id: 'netbanking', name: 'Net Banking', icon: Shield, color: 'text-purple-400', popular: false },
    { id: 'wallet', name: 'Digital Wallet', icon: Smartphone, color: 'text-orange-400', popular: false },
  ];

  if (step === 'success') {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-gray-900/95 backdrop-blur-md rounded-2xl p-8 w-full max-w-md mx-4 shadow-2xl text-center border border-gray-700/50">
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-400/30 animate-pulse">
            <CheckCircle className="w-12 h-12 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Booking Confirmed! 🎉</h2>
          <p className="text-gray-400 mb-4">Your {vehicle.name} has been successfully booked.</p>
          <div className="bg-gray-800/50 rounded-xl p-4 mb-6 border border-gray-700/50">
            <p className="text-sm text-gray-400">Booking ID</p>
            <p className="font-mono font-bold text-lg text-cyan-400">#ER{Date.now().toString().slice(-6)}</p>
          </div>
          <div className="text-sm text-gray-500 space-y-1">
            <p>✅ Confirmation sent to {customerDetails.email}</p>
            <p>📱 SMS sent to +91 {customerDetails.phone}</p>
            <p>🚗 Vehicle will be ready for pickup</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900/95 backdrop-blur-md rounded-2xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden shadow-2xl border border-gray-700/50">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-700/50 bg-gradient-to-r from-gray-800/50 to-gray-900/50">
          <div className="flex items-center">
            {(step === 'customer' || step === 'payment') && (
              <button
                onClick={() => setStep(step === 'customer' ? 'details' : step === 'payment' ? 'customer' : 'details')}
                className="mr-4 p-2 hover:bg-gray-800/50 rounded-full transition-colors duration-200 border border-gray-700/50"
              >
                <ArrowLeft className="w-5 h-5 text-gray-400" />
              </button>
            )}
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {step === 'details' && 'Booking Summary'}
                {step === 'customer' && 'Customer Details'}
                {step === 'payment' && 'Secure Payment'}
              </h2>
              <p className="text-gray-400">
                {step === 'details' && 'Review your booking details'}
                {step === 'customer' && 'Enter your information'}
                {step === 'payment' && 'Complete your booking'}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-200 p-2 hover:bg-gray-800/50 rounded-full transition-all duration-200 border border-gray-700/50"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-100px)]">
          {/* Step 1: Booking Details */}
          {step === 'details' && (
            <div className="p-6 space-y-6">
              {/* Vehicle Info Card */}
              <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-2xl p-6 border border-gray-600/50">
                <div className="flex space-x-6">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-32 h-32 object-cover rounded-xl shadow-lg border border-gray-600/50"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-2xl font-bold text-white">{vehicle.name}</h3>
                        <p className="text-gray-400 font-medium">{vehicle.category}</p>
                      </div>
                      <div className="flex items-center bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/30">
                        <Star className="w-4 h-4 text-amber-400 fill-current mr-1" />
                        <span className="font-semibold text-amber-300">{vehicle.rating}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="flex items-center text-gray-400">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></div>
                        <span className="text-sm">{vehicle.fuelType}</span>
                      </div>
                      <div className="flex items-center text-gray-400">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></div>
                        <span className="text-sm">{vehicle.transmission}</span>
                      </div>
                      {vehicle.seats && (
                        <div className="flex items-center text-gray-400">
                          <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                          <span className="text-sm">{vehicle.seats} Seats</span>
                        </div>
                      )}
                      <div className="flex items-center text-gray-400">
                        <div className="w-2 h-2 bg-orange-400 rounded-full mr-2"></div>
                        <span className="text-sm">{vehicle.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Booking Details */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-800/50 border-2 border-gray-700/50 rounded-2xl p-6">
                  <h4 className="font-bold text-lg mb-4 text-white flex items-center">
                    <Calendar className="w-5 h-5 text-emerald-400 mr-2" />
                    Pickup Details
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center text-gray-300">
                      <MapPin className="w-5 h-5 text-cyan-400 mr-3" />
                      <div>
                        <p className="font-medium">Location</p>
                        <p className="text-sm text-gray-400">{vehicle.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-300">
                      <Clock className="w-5 h-5 text-emerald-400 mr-3" />
                      <div>
                        <p className="font-medium">Date & Time</p>
                        <p className="text-sm text-gray-400">{pickupDate} at {pickupTime}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800/50 border-2 border-gray-700/50 rounded-2xl p-6">
                  <h4 className="font-bold text-lg mb-4 text-white flex items-center">
                    <Calendar className="w-5 h-5 text-red-400 mr-2" />
                    Return Details
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center text-gray-300">
                      <MapPin className="w-5 h-5 text-cyan-400 mr-3" />
                      <div>
                        <p className="font-medium">Location</p>
                        <p className="text-sm text-gray-400">{vehicle.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-300">
                      <Clock className="w-5 h-5 text-red-400 mr-3" />
                      <div>
                        <p className="font-medium">Date & Time</p>
                        <p className="text-sm text-gray-400">{returnDate || pickupDate} at {returnTime || pickupTime}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-2xl p-6 border border-cyan-400/30">
                <h4 className="font-bold text-lg mb-4 text-white">💰 Price Breakdown</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">₹{vehicle.pricePerDay.toLocaleString()} × {days} day{days > 1 ? 's' : ''}</span>
                    <span className="font-semibold text-white">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Insurance (5%)</span>
                    <span className="font-semibold text-white">₹{insurance.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">GST (18%)</span>
                    <span className="font-semibold text-white">₹{gst.toLocaleString()}</span>
                  </div>
                  <hr className="border-gray-600" />
                  <div className="flex justify-between items-center text-xl">
                    <span className="font-bold text-white">Total Amount</span>
                    <span className="font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStep('customer')}
                className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 text-white py-4 rounded-xl hover:from-purple-700 hover:to-cyan-700 transition-all duration-200 transform hover:scale-[1.02] font-semibold text-lg shadow-lg hover:shadow-purple-500/25"
              >
                Continue to Customer Details →
              </button>
            </div>
          )}

          {/* Step 2: Customer Details */}
          {step === 'customer' && (
            <div className="p-6 space-y-6">
              <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-2xl p-6 border border-cyan-400/30">
                <h4 className="font-bold text-lg mb-4 text-white flex items-center">
                  <User className="w-5 h-5 text-cyan-400 mr-2" />
                  Personal Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                    <input
                      type="text"
                      value={customerDetails.name}
                      onChange={(e) => setCustomerDetails({...customerDetails, name: e.target.value})}
                      className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-200 ${
                        errors.name ? 'border-red-400' : 'border-gray-600'
                      }`}
                      placeholder="Enter your full name"
                    />
                    {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      value={customerDetails.phone}
                      onChange={(e) => setCustomerDetails({...customerDetails, phone: e.target.value})}
                      className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-200 ${
                        errors.phone ? 'border-red-400' : 'border-gray-600'
                      }`}
                      placeholder="10-digit mobile number"
                    />
                    {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email Address *</label>
                    <input
                      type="email"
                      value={customerDetails.email}
                      onChange={(e) => setCustomerDetails({...customerDetails, email: e.target.value})}
                      className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-200 ${
                        errors.email ? 'border-red-400' : 'border-gray-600'
                      }`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-300 mb-2">Address *</label>
                    <textarea
                      value={customerDetails.address}
                      onChange={(e) => setCustomerDetails({...customerDetails, address: e.target.value})}
                      className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-200 resize-none ${
                        errors.address ? 'border-red-400' : 'border-gray-600'
                      }`}
                      rows={3}
                      placeholder="Enter your complete address"
                    />
                    {errors.address && <p className="text-red-400 text-sm mt-1">{errors.address}</p>}
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-300 mb-2">Driving License Number *</label>
                    <input
                      type="text"
                      value={customerDetails.drivingLicense}
                      onChange={(e) => setCustomerDetails({...customerDetails, drivingLicense: e.target.value})}
                      className={`w-full px-4 py-3 bg-gray-800/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-200 ${
                        errors.drivingLicense ? 'border-red-400' : 'border-gray-600'
                      }`}
                      placeholder="DL1420110012345"
                    />
                    {errors.drivingLicense && <p className="text-red-400 text-sm mt-1">{errors.drivingLicense}</p>}
                  </div>
                </div>
              </div>

              <button
                onClick={handleCustomerSubmit}
                className="w-full bg-gradient-to-r from-emerald-600 to-cyan-600 text-white py-4 rounded-xl hover:from-emerald-700 hover:to-cyan-700 transition-all duration-200 transform hover:scale-[1.02] font-semibold text-lg shadow-lg hover:shadow-emerald-500/25"
              >
                Continue to Payment →
              </button>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 'payment' && (
            <div className="p-6 space-y-6">
              {/* Amount Summary */}
              <div className="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-2xl p-6 border border-emerald-400/30">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-300 font-medium">Total Amount</p>
                    <p className="text-sm text-gray-400">Including all taxes and fees</p>
                  </div>
                  <span className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">₹{total.toLocaleString()}</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <h4 className="font-bold text-lg mb-4 text-white">💳 Select Payment Method</h4>
                <div className="space-y-3">
                  {paymentMethods.map((method) => {
                    const IconComponent = method.icon;
                    return (
                      <label
                        key={method.id}
                        className={`relative flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:bg-gray-800/30 ${
                          paymentMethod === method.id
                            ? 'border-cyan-500 bg-cyan-500/10'
                            : 'border-gray-600 hover:border-gray-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={(e) => setPaymentMethod(e.target.value as any)}
                          className="sr-only"
                        />
                        <IconComponent className={`w-6 h-6 mr-4 ${method.color}`} />
                        <div className="flex-1">
                          <span className="font-medium text-white">{method.name}</span>
                          {method.popular && (
                            <span className="ml-2 px-2 py-1 bg-emerald-500/20 text-emerald-300 text-xs rounded-full font-medium border border-emerald-400/30">
                              Most Popular
                            </span>
                          )}
                        </div>
                        {paymentMethod === method.id && (
                          <div className="w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        )}
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Payment Details Form */}
              {paymentMethod === 'card' && (
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-600/50">
                  <h5 className="font-semibold text-white mb-4">Card Details</h5>
                  <div className="space-y-4">
                    <div>
                      <input
                        type="text"
                        value={paymentDetails.cardNumber}
                        onChange={(e) => setPaymentDetails({...paymentDetails, cardNumber: e.target.value})}
                        className={`w-full px-4 py-3 bg-gray-700/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                          errors.cardNumber ? 'border-red-400' : 'border-gray-600'
                        }`}
                        placeholder="1234 5678 9012 3456"
                      />
                      {errors.cardNumber && <p className="text-red-400 text-sm mt-1">{errors.cardNumber}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          value={paymentDetails.expiryDate}
                          onChange={(e) => setPaymentDetails({...paymentDetails, expiryDate: e.target.value})}
                          className={`w-full px-4 py-3 bg-gray-700/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                            errors.expiryDate ? 'border-red-400' : 'border-gray-600'
                          }`}
                          placeholder="MM/YY"
                        />
                        {errors.expiryDate && <p className="text-red-400 text-sm mt-1">{errors.expiryDate}</p>}
                      </div>
                      <div>
                        <input
                          type="text"
                          value={paymentDetails.cvv}
                          onChange={(e) => setPaymentDetails({...paymentDetails, cvv: e.target.value})}
                          className={`w-full px-4 py-3 bg-gray-700/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                            errors.cvv ? 'border-red-400' : 'border-gray-600'
                          }`}
                          placeholder="123"
                        />
                        {errors.cvv && <p className="text-red-400 text-sm mt-1">{errors.cvv}</p>}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-600/50">
                  <h5 className="font-semibold text-white mb-4">UPI Details</h5>
                  <input
                    type="text"
                    value={paymentDetails.upiId}
                    onChange={(e) => setPaymentDetails({...paymentDetails, upiId: e.target.value})}
                    className={`w-full px-4 py-3 bg-gray-700/50 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      errors.upiId ? 'border-red-400' : 'border-gray-600'
                    }`}
                    placeholder="yourname@paytm"
                  />
                  {errors.upiId && <p className="text-red-400 text-sm mt-1">{errors.upiId}</p>}
                </div>
              )}

              {/* Security Notice */}
              <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-600/50">
                <div className="flex items-center">
                  <Shield className="w-5 h-5 text-emerald-400 mr-2" />
                  <span className="text-sm text-gray-300">
                    🔒 Your payment is secured with 256-bit SSL encryption
                  </span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-emerald-600 to-cyan-600 text-white py-4 rounded-xl hover:from-emerald-700 hover:to-cyan-700 transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none font-semibold text-lg shadow-lg hover:shadow-emerald-500/25"
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Processing Payment...
                  </div>
                ) : (
                  `💳 Pay ₹${total.toLocaleString()}`
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}