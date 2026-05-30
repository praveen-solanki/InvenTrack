import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ShoppingCart, User, Mail, Phone, Calendar, Package, XCircle, AlertCircle } from 'lucide-react';
import { useOrder, useCancelOrder } from '../hooks/useOrders';
import { formatCurrency, formatDateTime, getStatusColor } from '../utils/helpers';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: order, isLoading, isError } = useOrder(id);
  const cancelMutation = useCancelOrder();

  const handleCancel = async () => {
    if (window.confirm(`Are you sure you want to cancel order #${id}? This will restore the stock.`)) {
      await cancelMutation.mutateAsync(id);
      navigate('/orders');
    }
  };

  if (isLoading) return <LoadingSpinner />;

  if (isError || !order) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="bg-red-50 p-6 rounded-full mb-6">
          <AlertCircle className="w-12 h-12 text-red-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Order Not Found</h2>
        <p className="text-slate-500 mb-6">The order you are looking for does not exist or has been deleted.</p>
        <Button onClick={() => navigate('/orders')} variant="secondary" className="gap-2">
          <ChevronLeft size={18} /> Back to Orders
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/orders')} className="p-2 rounded-full">
            <ChevronLeft size={24} />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-black text-slate-900">Order #{order.id.toString().padStart(4, '0')}</h1>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
              <Calendar size={14} />
              <span>{formatDateTime(order.created_at)}</span>
            </div>
          </div>
        </div>
        {order.status !== 'cancelled' && (
          <Button variant="danger" onClick={handleCancel} loading={cancelMutation.isPending} className="gap-2">
            <XCircle size={18} /> Cancel Order
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center gap-2">
              <Package className="text-primary-500" size={20} />
              <h3 className="font-bold text-slate-900">Order Items</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500">
                    <th className="px-6 py-4 font-bold uppercase tracking-wider">Product</th>
                    <th className="px-6 py-4 font-bold uppercase tracking-wider text-center">Qty</th>
                    <th className="px-6 py-4 font-bold uppercase tracking-wider text-right">Unit Price</th>
                    <th className="px-6 py-4 font-bold uppercase tracking-wider text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {order.items.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900">{item.product?.name}</div>
                        <div className="text-xs text-slate-400 font-mono uppercase">{item.product?.sku}</div>
                      </td>
                      <td className="px-6 py-4 text-center font-medium">{item.quantity}</td>
                      <td className="px-6 py-4 text-right text-slate-600">{formatCurrency(item.unit_price)}</td>
                      <td className="px-6 py-4 text-right font-black text-slate-900">{formatCurrency(item.subtotal)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-8 bg-slate-50 flex justify-end">
              <div className="w-full max-w-xs space-y-3">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span className="font-medium text-slate-900">{formatCurrency(order.total_amount)}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Shipping</span>
                  <span className="font-medium text-emerald-600">Free</span>
                </div>
                <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                  <span className="font-bold text-slate-900 uppercase">Grand Total</span>
                  <span className="text-3xl font-black text-primary-600">{formatCurrency(order.total_amount)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Customer Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary-50 p-2 rounded-xl">
                <User className="text-primary-600" size={24} />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Customer Information</h3>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Full Name</label>
                <p className="font-bold text-slate-900">{order.customer?.full_name}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Email Address</label>
                <a href={`mailto:${order.customer?.email}`} className="flex items-center gap-2 font-medium text-primary-600 hover:underline">
                  <Mail size={16} />
                  {order.customer?.email}
                </a>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Phone Number</label>
                <div className="flex items-center gap-2 font-medium text-slate-700">
                  <Phone size={16} className="text-slate-400" />
                  {order.customer?.phone_number || 'N/A'}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-900/20 p-6 text-white overflow-hidden relative group">
            <ShoppingCart className="absolute -bottom-4 -right-4 w-32 h-32 text-white/10 group-hover:scale-110 transition-transform duration-500" />
            <h4 className="font-bold text-lg mb-2 relative z-10">Order Fulfillment</h4>
            <p className="text-indigo-100 text-sm mb-4 relative z-10">This order is currently in {order.status} status. Fulfillment actions can be managed here.</p>
            <Button variant="secondary" className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20 relative z-10">
              Print Invoice
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
