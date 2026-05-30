import React, { useState, useMemo } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { useCustomers } from '../../hooks/useCustomers';
import { useProducts } from '../../hooks/useProducts';
import { useCreateOrder } from '../../hooks/useOrders';
import { formatCurrency } from '../../utils/helpers';
import { Search, User, Package, Trash2, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react';

const CreateOrderModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [orderItems, setOrderItems] = useState([]);
  
  // Local state for product selector
  const [selectedProductId, setSelectedProductId] = useState('');
  const [itemQuantity, setItemQuantity] = useState(1);

  const { data: customersData } = useCustomers();
  const { data: productsData } = useProducts();
  const createMutation = useCreateOrder();

  const customers = customersData?.items || [];
  const products = productsData?.items || [];
  
  const selectedCustomer = useMemo(() => 
    customers.find(c => c.id === parseInt(selectedCustomerId)), 
    [customers, selectedCustomerId]
  );

  const availableProducts = useMemo(() => 
    products.filter(p => p.quantity_in_stock > 0), 
    [products]
  );

  const selectedProduct = useMemo(() => 
    products.find(p => p.id === parseInt(selectedProductId)), 
    [products, selectedProductId]
  );

  const totalAmount = useMemo(() => 
    orderItems.reduce((sum, item) => sum + (item.unit_price * item.quantity), 0), 
    [orderItems]
  );

  const handleAddProduct = () => {
    if (!selectedProduct) return;
    
    // Check if product already in list
    const existingIndex = orderItems.findIndex(item => item.product_id === selectedProduct.id);
    
    if (existingIndex > -1) {
      const newItems = [...orderItems];
      const newQty = newItems[existingIndex].quantity + parseInt(itemQuantity);
      
      if (newQty > selectedProduct.quantity_in_stock) {
        return alert(`Insufficient stock. Max available: ${selectedProduct.quantity_in_stock}`);
      }
      
      newItems[existingIndex].quantity = newQty;
      newItems[existingIndex].subtotal = newQty * selectedProduct.price;
      setOrderItems(newItems);
    } else {
      if (parseInt(itemQuantity) > selectedProduct.quantity_in_stock) {
        return alert(`Insufficient stock. Max available: ${selectedProduct.quantity_in_stock}`);
      }
      
      setOrderItems([...orderItems, {
        product_id: selectedProduct.id,
        name: selectedProduct.name,
        sku: selectedProduct.sku,
        quantity: parseInt(itemQuantity),
        unit_price: selectedProduct.price,
        subtotal: parseInt(itemQuantity) * selectedProduct.price
      }]);
    }
    
    setSelectedProductId('');
    setItemQuantity(1);
  };

  const removeProduct = (productId) => {
    setOrderItems(orderItems.filter(item => item.product_id !== productId));
  };

  const handleCreateOrder = async () => {
    const data = {
      customer_id: parseInt(selectedCustomerId),
      items: orderItems.map(item => ({
        product_id: item.product_id,
        quantity: item.quantity
      }))
    };
    
    await createMutation.mutateAsync(data);
    handleClose();
  };

  const handleClose = () => {
    setStep(1);
    setSelectedCustomerId('');
    setOrderItems([]);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create New Order"
    >
      <div className="space-y-6">
        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-8 px-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                step >= s ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-400'
              }`}>
                {step > s ? <CheckCircle size={16} /> : s}
              </div>
              {s < 3 && <div className={`w-12 h-1 bg-slate-100 mx-2 rounded-full ${step > s ? 'bg-primary-600' : ''}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Customer Selection */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="bg-primary-50 p-4 rounded-xl flex gap-3 items-start">
              <User className="text-primary-600 mt-1" size={20} />
              <div>
                <p className="font-bold text-primary-900">Select Customer</p>
                <p className="text-sm text-primary-700">Choose the customer for this order.</p>
              </div>
            </div>
            
            <select
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none appearance-none bg-white"
              value={selectedCustomerId}
              onChange={(e) => setSelectedCustomerId(e.target.value)}
            >
              <option value="">-- Choose a Customer --</option>
              {customers.map(c => (
                <option key={c.id} value={c.id}>{c.full_name} ({c.email})</option>
              ))}
            </select>
            
            <div className="flex justify-end pt-4">
              <Button 
                onClick={() => setStep(2)} 
                disabled={!selectedCustomerId}
                className="gap-2"
              >
                Next <ChevronRight size={18} />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Product Addition */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="bg-emerald-50 p-4 rounded-xl flex gap-3 items-start">
              <Package className="text-emerald-600 mt-1" size={20} />
              <div>
                <p className="font-bold text-emerald-900 text-sm">Customer: {selectedCustomer?.full_name}</p>
                <p className="text-xs text-emerald-700">{selectedCustomer?.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="md:col-span-2">
                <select
                  className="w-full px-4 py-2 text-sm rounded-xl border border-slate-200 outline-none"
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                >
                  <option value="">-- Select Product --</option>
                  {availableProducts.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.sku}) — {formatCurrency(p.price)} [Stock: {p.quantity_in_stock}]
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  max={selectedProduct?.quantity_in_stock || 1}
                  className="w-20 px-3 py-2 text-sm rounded-xl border border-slate-200"
                  value={itemQuantity}
                  onChange={(e) => setItemQuantity(e.target.value)}
                />
                <Button 
                  variant="secondary" 
                  size="sm" 
                  onClick={handleAddProduct}
                  disabled={!selectedProductId}
                  className="flex-1"
                >
                  Add
                </Button>
              </div>
            </div>

            <div className="border border-slate-100 rounded-2xl overflow-hidden max-h-[300px] overflow-y-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 sticky top-0">
                  <tr className="text-slate-500">
                    <th className="px-4 py-3 text-left">Item</th>
                    <th className="px-4 py-3 text-center">Qty</th>
                    <th className="px-4 py-3 text-right">Price</th>
                    <th className="px-4 py-3 text-right">Subtotal</th>
                    <th className="px-4 py-3 text-center"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orderItems.map(item => (
                    <tr key={item.product_id}>
                      <td className="px-4 py-3 font-medium text-slate-900">{item.name}</td>
                      <td className="px-4 py-3 text-center">{item.quantity}</td>
                      <td className="px-4 py-3 text-right">{formatCurrency(item.unit_price)}</td>
                      <td className="px-4 py-3 text-right font-bold">{formatCurrency(item.subtotal)}</td>
                      <td className="px-4 py-3 text-center">
                        <button onClick={() => removeProduct(item.product_id)} className="text-slate-300 hover:text-danger-600">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {orderItems.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-4 py-8 text-center text-slate-400 italic">No items added to order</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
              <span className="font-bold text-slate-600">Total Amount:</span>
              <span className="text-2xl font-bold text-primary-600">{formatCurrency(totalAmount)}</span>
            </div>

            <div className="flex justify-between gap-3 pt-4 border-t border-slate-100">
              <Button variant="ghost" onClick={() => setStep(1)} className="gap-2">
                <ChevronLeft size={18} /> Back
              </Button>
              <Button 
                onClick={() => setStep(3)} 
                disabled={orderItems.length === 0}
                className="gap-2"
              >
                Next <ChevronRight size={18} />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Submit */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="bg-primary-50 p-6 rounded-2xl border border-primary-100">
              <h4 className="text-sm font-bold text-primary-900 uppercase tracking-wider mb-4">Order Summary</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-slate-500 text-sm">Customer</span>
                  <div className="text-right">
                    <p className="font-bold text-slate-900">{selectedCustomer?.full_name}</p>
                    <p className="text-xs text-slate-500">{selectedCustomer?.email}</p>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 text-sm">Items</span>
                  <span className="font-bold text-slate-900">{orderItems.length} Products</span>
                </div>
                <div className="pt-4 border-t border-primary-200 flex justify-between items-center">
                  <span className="text-slate-900 font-bold uppercase tracking-tight">Grand Total</span>
                  <span className="text-2xl font-black text-primary-600">{formatCurrency(totalAmount)}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between gap-3 pt-4">
              <Button variant="ghost" onClick={() => setStep(2)} className="gap-2">
                <ChevronLeft size={18} /> Back
              </Button>
              <Button 
                onClick={handleCreateOrder} 
                loading={createMutation.isPending}
                className="flex-1 gap-2"
              >
                Place Order <CheckCircle size={18} />
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default CreateOrderModal;
