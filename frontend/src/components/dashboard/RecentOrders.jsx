import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, ChevronRight } from 'lucide-react';
import { formatDate, formatCurrency, getStatusColor } from '../../utils/helpers';
import EmptyState from '../ui/EmptyState';

const RecentOrders = ({ orders = [] }) => {
  const navigate = useNavigate();

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm h-full">
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
          <ShoppingCart size={20} className="text-primary-500" />
          <h3 className="font-bold text-slate-900">Recent Orders</h3>
        </div>
        <div className="p-8">
          <EmptyState 
            icon={ShoppingCart} 
            title="No Orders Yet" 
            description="Your recent orders will appear here once they are placed."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm h-full flex flex-col">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingCart size={20} className="text-primary-500" />
          <h3 className="font-bold text-slate-900">Recent Orders</h3>
        </div>
      </div>
      
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-500 border-b border-slate-100">
              <th className="px-6 py-3 font-semibold">Order</th>
              <th className="px-6 py-3 font-semibold">Customer</th>
              <th className="px-6 py-3 font-semibold">Status</th>
              <th className="px-6 py-3 font-semibold text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {orders.map((order) => (
              <tr 
                key={order.id} 
                className="hover:bg-slate-50 cursor-pointer group transition-colors"
                onClick={() => navigate(`/orders/${order.id}`)}
              >
                <td className="px-6 py-4 font-bold text-slate-900 group-hover:text-primary-600">
                  #{order.id.toString().padStart(4, '0')}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-slate-700">{order.customer?.full_name}</span>
                    <span className="text-xs text-slate-400">{formatDate(order.created_at)}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-xs font-bold">
                  <span className={`px-2 py-1 rounded-lg border ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-bold text-slate-900">
                  {formatCurrency(order.total_amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <button 
        onClick={() => navigate('/orders')}
        className="p-4 text-center text-sm font-bold text-primary-600 hover:bg-slate-50 transition-colors border-t border-slate-100 mt-auto flex items-center justify-center gap-1"
      >
        View All Orders <ChevronRight size={16} />
      </button>
    </div>
  );
};

export default RecentOrders;
