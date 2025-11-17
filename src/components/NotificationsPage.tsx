import React, { useState } from 'react';
import { Bell, X, Check, Clock, Car, CreditCard, AlertCircle, Gift, Star, Trash2 } from 'lucide-react';

interface Notification {
  id: string;
  type: 'booking' | 'payment' | 'reminder' | 'offer' | 'review';
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: any;
  color: string;
}

interface NotificationsPageProps {
  onClose: () => void;
}

export default function NotificationsPage({ onClose }: NotificationsPageProps) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'booking',
      title: 'Booking Confirmed',
      message: 'Your Maruti Swift booking for tomorrow has been confirmed. Pickup at 10:00 AM.',
      time: '2 hours ago',
      read: false,
      icon: Car,
      color: 'text-emerald-400'
    },
    {
      id: '2',
      type: 'payment',
      title: 'Payment Successful',
      message: 'Payment of ₹2,400 for Royal Enfield Classic 350 has been processed successfully.',
      time: '5 hours ago',
      read: false,
      icon: CreditCard,
      color: 'text-cyan-400'
    },
    {
      id: '3',
      type: 'reminder',
      title: 'Pickup Reminder',
      message: 'Don\'t forget to pickup your Honda City tomorrow at 9:00 AM from Connaught Place.',
      time: '1 day ago',
      read: true,
      icon: Clock,
      color: 'text-amber-400'
    },
    {
      id: '4',
      type: 'offer',
      title: 'Special Offer!',
      message: 'Get 20% off on your next booking. Use code SAVE20. Valid till this weekend.',
      time: '2 days ago',
      read: false,
      icon: Gift,
      color: 'text-purple-400'
    },
    {
      id: '5',
      type: 'review',
      title: 'Rate Your Experience',
      message: 'How was your recent trip with Hyundai Creta? Share your feedback and earn rewards.',
      time: '3 days ago',
      read: true,
      icon: Star,
      color: 'text-pink-400'
    },
    {
      id: '6',
      type: 'booking',
      title: 'Booking Cancelled',
      message: 'Your KTM Duke 390 booking has been cancelled. Refund will be processed in 3-5 days.',
      time: '1 week ago',
      read: true,
      icon: AlertCircle,
      color: 'text-red-400'
    }
  ]);

  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filteredNotifications = notifications.filter(notification => 
    filter === 'all' || !notification.read
  );

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(notification =>
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(notification => notification.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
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
          <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <button
                  onClick={onClose}
                  className="mr-4 p-2 text-gray-400 hover:text-cyan-400 hover:bg-gray-800/50 rounded-full transition-all duration-200 border border-gray-700/50"
                >
                  ←
                </button>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Notifications
                  </h1>
                  <p className="text-gray-400 mt-1">Stay updated with your bookings</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Bell className="w-6 h-6 text-cyan-400" />
                {unreadCount > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex space-x-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-xl transition-all duration-200 border ${
                  filter === 'all'
                    ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white border-cyan-500/50 shadow-lg'
                    : 'bg-gray-800/50 text-gray-400 border-gray-700/50 hover:text-gray-200 hover:bg-gray-700/50'
                }`}
              >
                All ({notifications.length})
              </button>
              <button
                onClick={() => setFilter('unread')}
                className={`px-4 py-2 rounded-xl transition-all duration-200 border ${
                  filter === 'unread'
                    ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white border-cyan-500/50 shadow-lg'
                    : 'bg-gray-800/50 text-gray-400 border-gray-700/50 hover:text-gray-200 hover:bg-gray-700/50'
                }`}
              >
                Unread ({unreadCount})
              </button>
            </div>
            
            <div className="flex space-x-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="flex items-center px-4 py-2 bg-emerald-600/20 text-emerald-400 rounded-xl hover:bg-emerald-600/30 transition-all duration-200 border border-emerald-500/30"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Mark All Read
                </button>
              )}
              <button
                onClick={clearAll}
                className="flex items-center px-4 py-2 bg-red-600/20 text-red-400 rounded-xl hover:bg-red-600/30 transition-all duration-200 border border-red-500/30"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </button>
            </div>
          </div>

          {/* Notifications List */}
          {filteredNotifications.length > 0 ? (
            <div className="space-y-4">
              {filteredNotifications.map((notification) => {
                const IconComponent = notification.icon;
                return (
                  <div
                    key={notification.id}
                    className={`group bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/10 ${
                      notification.read 
                        ? 'border-gray-700/50 opacity-75' 
                        : 'border-cyan-500/30 bg-cyan-500/5'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-xl bg-gray-700/50 border border-gray-600/50 ${notification.color}`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className={`font-semibold ${notification.read ? 'text-gray-300' : 'text-white'}`}>
                              {notification.title}
                              {!notification.read && (
                                <span className="ml-2 w-2 h-2 bg-cyan-400 rounded-full inline-block"></span>
                              )}
                            </h3>
                            <p className="text-gray-400 mt-1 text-sm leading-relaxed">
                              {notification.message}
                            </p>
                            <p className="text-gray-500 text-xs mt-2">{notification.time}</p>
                          </div>
                          
                          <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            {!notification.read && (
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="p-2 text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/20 rounded-full transition-all duration-200 border border-gray-600/50 hover:border-emerald-500/30"
                                title="Mark as read"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() => deleteNotification(notification.id)}
                              className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/20 rounded-full transition-all duration-200 border border-gray-600/50 hover:border-red-500/30"
                              title="Delete notification"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-700/50">
                <Bell className="w-12 h-12 text-gray-500" />
              </div>
              <div className="text-gray-300 text-xl mb-2 font-semibold">
                {filter === 'unread' ? 'No unread notifications' : 'No notifications'}
              </div>
              <div className="text-gray-500 mb-6">
                {filter === 'unread' 
                  ? 'All caught up! Check back later for updates.' 
                  : 'We\'ll notify you about bookings, payments, and offers.'
                }
              </div>
              {filter === 'unread' && (
                <button
                  onClick={() => setFilter('all')}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-xl hover:from-cyan-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  View All Notifications
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}