import React, { useState } from 'react';
import Button from '../ui/Button';

const CustomerForm = ({ onSubmit, isLoading, onCancel }) => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone_number: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.full_name.trim()) newErrors.full_name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1">
        <label className="text-sm font-bold text-slate-700">Full Name *</label>
        <input
          type="text"
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-xl border ${errors.full_name ? 'border-danger-500 focus:ring-danger-500' : 'border-slate-200 focus:ring-primary-500'} focus:outline-none focus:ring-2`}
          placeholder="e.g. John Doe"
        />
        {errors.full_name && <p className="text-xs text-danger-600 font-medium">{errors.full_name}</p>}
      </div>

      <div className="space-y-1">
        <label className="text-sm font-bold text-slate-700">Email Address *</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-xl border ${errors.email ? 'border-danger-500 focus:ring-danger-500' : 'border-slate-200 focus:ring-primary-500'} focus:outline-none focus:ring-2`}
          placeholder="e.g. john@example.com"
        />
        {errors.email && <p className="text-xs text-danger-600 font-medium">{errors.email}</p>}
      </div>

      <div className="space-y-1">
        <label className="text-sm font-bold text-slate-700">Phone Number (Optional)</label>
        <input
          type="tel"
          name="phone_number"
          value={formData.phone_number}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-primary-500 focus:outline-none focus:ring-2"
          placeholder="e.g. +1 (555) 000-0000"
        />
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" loading={isLoading}>Add Customer</Button>
      </div>
    </form>
  );
};

export default CustomerForm;
