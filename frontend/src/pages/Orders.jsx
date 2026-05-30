import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, ShoppingCart, Eye, XCircle } from 'lucide-react';
import { useOrders, useCancelOrder } from '../hooks/useOrders';
import { formatCurrency, formatDate, getStatusColor } from '../utils/helpers';
import Button from '../components/ui/Button';
import CreateOrderModal from '../components/orders/CreateOrderModal';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';

const Orders = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, isLoading } = useOrders();
  const cancelMutation = useCancelOrder();

  const orders = data?.items || [];
  const filteredOrders = orders.filter(o => 
    o.id.toString().includes(searchTerm) ||
    o.customer?.full_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCancel = async (e, orderId) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to cancel order #${orderId}?`)) {
      await cancelMutation.mutateAsync(orderId);
    }
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
          <p className="text-slate-500 text-sm">Manage transactions and order fulfillment.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2">
          <Plus size={18} /> Create Order
        </Button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search by Order # or Customer..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {filteredOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 text-slate-500 border-b border-slate-100">
                  <th className="px-6 py-4 font-bold uppercase tracking-wider">Order #</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-center">Items</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider">Total</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-center">Status</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredOrders.map((order) => (
                  <tr 
                    key={order.id} 
                    className="hover:bg-slate-50/50 transition-colors group cursor-pointer"
                    onClick={() => navigate(`/orders/${order.id}`)}
                  >
                    <td className="px-6 py-4 font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                      #{order.id.toString().padStart(4, '0')}
                      <div className="text-xs font-normal text-slate-400">{formatDate(order.created_at)}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-700">{order.customer?.full_name}</div>
                      <div className="text-xs text-slate-500">{order.customer?.email}</div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-lg text-xs font-bold">
                        {order.items?.reduce((sum, item) => sum + item.quantity, 0) || 0}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-black text-slate-900">
                      {formatCurrency(order.total_amount)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => navigate(`/orders/${order.id}`)} className="text-slate-400 hover:text-primary-600">
                          <Eye size={16} />
                        </Button>
                        {order.status !== 'cancelled' && (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={(e) => handleCancel(e, order.id)} 
                            className="text-slate-400 hover:text-danger-600"
                          >
                            <XCircle size={16} />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12">
            <EmptyState
              icon={ShoppingCart}
              title={searchTerm ? "No orders found" : "No orders yet"}
              description={searchTerm ? `We couldn't find any orders matching "${searchTerm}"` : "Track your transactions here after creating your first order."}
              action={!searchTerm && <Button onClick={() => setIsModalOpen(true)} className="gap-2"><Plus size={18} /> Create Order</Button>}
            />
          </div>
        )}
      </div>

      <CreateOrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Orders;
