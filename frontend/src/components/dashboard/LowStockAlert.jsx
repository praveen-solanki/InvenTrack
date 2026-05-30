import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, ChevronRight } from 'lucide-react';
import { formatCurrency, getStockStatus } from '../../utils/helpers';
import EmptyState from '../ui/EmptyState';

const LowStockAlert = ({ products = [] }) => {
  const navigate = useNavigate();

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm h-full">
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
          <AlertTriangle size={20} className="text-amber-500" />
          <h3 className="font-bold text-slate-900">Low Stock Alerts</h3>
        </div>
        <div className="p-8">
          <EmptyState 
            icon={AlertTriangle} 
            title="All Clear" 
            description="All products are currently well-stocked."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm h-full flex flex-col">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle size={20} className="text-amber-500" />
          <h3 className="font-bold text-slate-900">Low Stock Alerts</h3>
        </div>
        <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-1 rounded-full">
          {products.length} Items
        </span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-500 border-b border-slate-100">
              <th className="px-6 py-3 font-semibold">Product</th>
              <th className="px-6 py-3 font-semibold text-center">Stock</th>
              <th className="px-6 py-3 font-semibold text-right">Price</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {products.map((product) => (
              <tr 
                key={product.id} 
                className="hover:bg-slate-50 cursor-pointer group transition-colors"
                onClick={() => navigate('/products')}
              >
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900 group-hover:text-primary-600">{product.name}</span>
                    <span className="text-xs text-slate-400">{product.sku}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-2 py-1 rounded-lg text-xs font-bold ${getStockStatus(product.quantity_in_stock).color}`}>
                    {product.quantity_in_stock}
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-medium text-slate-900">
                  {formatCurrency(product.price)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <button 
        onClick={() => navigate('/products')}
        className="p-4 text-center text-sm font-bold text-primary-600 hover:bg-slate-50 transition-colors border-t border-slate-100 mt-auto flex items-center justify-center gap-1"
      >
        View All Inventory <ChevronRight size={16} />
      </button>
    </div>
  );
};

export default LowStockAlert;
