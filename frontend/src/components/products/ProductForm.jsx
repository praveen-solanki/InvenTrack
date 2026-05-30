import React, { useState, useEffect } from 'react';
import Button from '../ui/Button';

const ProductForm = ({ initialValues, onSubmit, isLoading, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    description: '',
    price: '',
    quantity_in_stock: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setFormData({
        name: initialValues.name || '',
        sku: initialValues.sku || '',
        description: initialValues.description || '',
        price: initialValues.price || '',
        quantity_in_stock: initialValues.quantity_in_stock || '',
      });
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Product name is required';
    if (!formData.sku.trim()) newErrors.sku = 'SKU is required';
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Price must be greater than 0';
    if (formData.quantity_in_stock === '' || parseInt(formData.quantity_in_stock) < 0) {
      newErrors.quantity_in_stock = 'Quantity must be 0 or more';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    // Convert types
    const submissionData = {
      ...formData,
      price: parseFloat(formData.price),
      quantity_in_stock: parseInt(formData.quantity_in_stock),
      sku: formData.sku.toUpperCase().trim(),
    };
    
    onSubmit(submissionData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1">
        <label className="text-sm font-bold text-slate-700">Product Name *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-xl border ${errors.name ? 'border-danger-500 focus:ring-danger-500' : 'border-slate-200 focus:ring-primary-500'} focus:outline-none focus:ring-2`}
          placeholder="e.g. Wireless Mouse"
        />
        {errors.name && <p className="text-xs text-danger-600 font-medium">{errors.name}</p>}
      </div>

      <div className="space-y-1">
        <label className="text-sm font-bold text-slate-700">SKU *</label>
        <input
          type="text"
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-xl border ${errors.sku ? 'border-danger-500 focus:ring-danger-500' : 'border-slate-200 focus:ring-primary-500'} focus:outline-none focus:ring-2`}
          placeholder="e.g. MS-WL-001"
        />
        {errors.sku && <p className="text-xs text-danger-600 font-medium">{errors.sku}</p>}
      </div>

      <div className="space-y-1">
        <label className="text-sm font-bold text-slate-700">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-primary-500 focus:outline-none focus:ring-2"
          placeholder="Optional product details..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-bold text-slate-700">Price ($) *</label>
          <input
            type="number"
            step="0.01"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className={`w-full px-4 py-2 rounded-xl border ${errors.price ? 'border-danger-500 focus:ring-danger-500' : 'border-slate-200 focus:ring-primary-500'} focus:outline-none focus:ring-2`}
            placeholder="0.00"
          />
          {errors.price && <p className="text-xs text-danger-600 font-medium">{errors.price}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-bold text-slate-700">Quantity *</label>
          <input
            type="number"
            name="quantity_in_stock"
            value={formData.quantity_in_stock}
            onChange={handleChange}
            className={`w-full px-4 py-2 rounded-xl border ${errors.quantity_in_stock ? 'border-danger-500 focus:ring-danger-500' : 'border-slate-200 focus:ring-primary-500'} focus:outline-none focus:ring-2`}
            placeholder="0"
          />
          {errors.quantity_in_stock && <p className="text-xs text-danger-600 font-medium">{errors.quantity_in_stock}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" loading={isLoading}>
          {initialValues ? 'Update Product' : 'Add Product'}
        </Button>
      </div>
    </form>
  );
};

export default ProductForm;
