import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, TrendingDown, Package, MapPin, Calendar, 
  Users, DollarSign, ArrowUpRight, ArrowDownRight,
  Activity, Clock, AlertCircle, CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const MetricCard = ({ title, value, change, changeType, icon: Icon, color, link }) => (
  <Link 
    to={link}
    className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 hover:shadow-md transition-all duration-200 group"
  >
    <div className="flex items-start justify-between mb-4">
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      {change && (
        <div className={`flex items-center gap-1 text-sm font-medium ${
          changeType === 'up' ? 'text-green-600' : 'text-red-600'
        }`}>
          {changeType === 'up' ? (
            <ArrowUpRight className="w-4 h-4" />
          ) : (
            <ArrowDownRight className="w-4 h-4" />
          )}
          {change}
        </div>
      )}
    </div>
    <h3 className="text-stone-500 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-stone-900">{value}</p>
    <div className="mt-4 flex items-center text-sm text-stone-400 group-hover:text-green-600 transition-colors">
      <span>View details</span>
      <ArrowUpRight className="w-4 h-4 ml-1" />
    </div>
  </Link>
);

const ActivityItem = ({ type, message, time, status }) => {
  const icons = {
    booking: Package,
    destination: MapPin,
    tour: Calendar,
    user: Users,
  };
  const Icon = icons[type] || Activity;
  
  const statusColors = {
    success: 'bg-green-100 text-green-700',
    pending: 'bg-yellow-100 text-yellow-700',
    error: 'bg-red-100 text-red-700',
  };

  return (
    <div className="flex items-start gap-4 p-4 hover:bg-stone-50 rounded-xl transition-colors">
      <div className={`w-10 h-10 ${statusColors[status] || 'bg-stone-100 text-stone-600'} rounded-lg flex items-center justify-center flex-shrink-0`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-stone-900">{message}</p>
        <p className="text-xs text-stone-500 mt-1">{time}</p>
      </div>
    </div>
  );
};

const QuickAction = ({ icon: Icon, label, description, onClick, color }) => (
  <button
    onClick={onClick}
    className="flex items-start gap-4 p-4 bg-white rounded-xl border border-stone-200 hover:border-green-500 hover:shadow-md transition-all text-left w-full"
  >
    <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center flex-shrink-0`}>
      <Icon className="w-5 h-5 text-white" />
    </div>
    <div>
      <h4 className="font-semibold text-stone-900">{label}</h4>
      <p className="text-sm text-stone-500 mt-0.5">{description}</p>
    </div>
  </button>
);

const AdminDashboardHome = () => {
  const [stats, setStats] = useState({
    totalTours: 24,
    activeTours: 18,
    totalDestinations: 12,
    pendingBookings: 8,
    totalUsers: 156,
    totalRevenue: '$45,290'
  });

  const [recentActivity, setRecentActivity] = useState([
    { type: 'booking', message: 'New booking received for Simien Mountains Trek', time: '2 minutes ago', status: 'success' },
    { type: 'destination', message: 'New destination added: Lalibela', time: '1 hour ago', status: 'success' },
    { type: 'tour', message: 'Tour updated: Historic Northern Circuit', time: '3 hours ago', status: 'pending' },
    { type: 'user', message: 'New user registered: John Doe', time: '5 hours ago', status: 'success' },
    { type: 'booking', message: 'Booking cancelled by user', time: '1 day ago', status: 'error' },
  ]);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Dashboard Overview</h1>
          <p className="text-stone-500 mt-1">Welcome back! Here's what's happening with your tourism platform.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-stone-500">Last updated: Just now</span>
          <Button variant="outline" size="sm">
            <Clock className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Bento Grid Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <MetricCard
          title="Active Tours"
          value={stats.activeTours}
          change="12%"
          changeType="up"
          icon={Package}
          color="bg-blue-600"
          link="/admin/tours"
        />
        <MetricCard
          title="Total Destinations"
          value={stats.totalDestinations}
          change="8%"
          changeType="up"
          icon={MapPin}
          color="bg-green-600"
          link="/admin/destinations"
        />
        <MetricCard
          title="Pending Bookings"
          value={stats.pendingBookings}
          change="3"
          changeType="down"
          icon={Calendar}
          color="bg-amber-500"
          link="/admin/bookings"
        />
        <MetricCard
          title="Total Revenue"
          value={stats.totalRevenue}
          change="24%"
          changeType="up"
          icon={DollarSign}
          color="bg-emerald-600"
          link="/admin/bookings"
        />
      </div>

      {/* Secondary Metrics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Stats */}
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-5 h-5" />
              <span className="text-green-100">Total Users</span>
            </div>
            <p className="text-3xl font-bold">{stats.totalUsers}</p>
            <p className="text-sm text-green-200 mt-2">+12 this week</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 border border-stone-200">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="text-stone-500">Completed</span>
            </div>
            <p className="text-3xl font-bold text-stone-900">142</p>
            <p className="text-sm text-stone-400 mt-2">Tours this month</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 border border-stone-200">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              <span className="text-stone-500">Need Attention</span>
            </div>
            <p className="text-3xl font-bold text-stone-900">5</p>
            <p className="text-sm text-stone-400 mt-2">Pending approvals</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-6 border border-stone-200">
          <h3 className="font-semibold text-stone-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <QuickAction
              icon={Package}
              label="Add New Tour"
              description="Create a new tour package"
              color="bg-blue-600"
              onClick={() => window.location.href = '/admin/tours?action=create'}
            />
            <QuickAction
              icon={MapPin}
              label="Add Destination"
              description="Add a new destination"
              color="bg-green-600"
              onClick={() => window.location.href = '/admin/destinations?action=create'}
            />
            <QuickAction
              icon={Users}
              label="View Users"
              description="Manage user accounts"
              color="bg-purple-600"
              onClick={() => window.location.href = '/admin/users'}
            />
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
        <div className="p-6 border-b border-stone-200 flex items-center justify-between">
          <h3 className="font-semibold text-stone-900">Recent Activity</h3>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        <div className="divide-y divide-stone-100">
          {recentActivity.map((activity, index) => (
            <ActivityItem key={index} {...activity} />
          ))}
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 border border-stone-200 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-stone-900">98.5%</p>
            <p className="text-sm text-stone-500">System Uptime</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-200 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-stone-900">1.2s</p>
            <p className="text-sm text-stone-500">Avg. Response Time</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-200 flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-stone-900">+28%</p>
            <p className="text-sm text-stone-500">Growth This Month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardHome;
