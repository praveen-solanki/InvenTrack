import React from 'react';
import { Package, Users, ShoppingCart, AlertTriangle, RefreshCw } from 'lucide-react';
import { useStats } from '../hooks/useStats';
import StatCard from '../components/dashboard/StatCard';
import LowStockAlert from '../components/dashboard/LowStockAlert';
import RecentOrders from '../components/dashboard/RecentOrders';

const Dashboard = () => {
  const { stats, recentOrders, criticalProducts, isLoading, isError } = useStats();

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="bg-red-50 p-6 rounded-full mb-6">
          <AlertTriangle className="w-12 h-12 text-red-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Failed to load dashboard</h2>
        <p className="text-slate-500 mb-6">Check your connection and ensure the backend server is running.</p>
        <button 
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 bg-primary-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-primary-700 transition-colors"
        >
          <RefreshCw size={20} /> Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
        <p className="text-slate-500 mt-1">Operational overview of your business.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Products" 
          value={stats.totalProducts} 
          icon={Package} 
          color="blue" 
          loading={isLoading}
        />
        <StatCard 
          title="Total Customers" 
          value={stats.totalCustomers} 
          icon={Users} 
          color="green" 
          loading={isLoading}
        />
        <StatCard 
          title="Total Orders" 
          value={stats.totalOrders} 
          icon={ShoppingCart} 
          color="purple" 
          loading={isLoading}
        />
        <StatCard 
          title="Low Stock Items" 
          value={stats.lowStockCount} 
          icon={AlertTriangle} 
          color="orange" 
          loading={isLoading}
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <LowStockAlert products={criticalProducts} />
        <RecentOrders orders={recentOrders} />
      </div>
    </div>
  );
};

export default Dashboard;
