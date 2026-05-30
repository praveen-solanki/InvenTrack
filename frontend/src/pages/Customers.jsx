import React, { useState } from 'react';
import { Plus, Search, Trash2, Users, Mail, Phone, Calendar } from 'lucide-react';
import { useCustomers } from '../hooks/useCustomers';
import { formatDate } from '../utils/helpers';
import Button from '../components/ui/Button';
import CustomerModal from '../components/customers/CustomerModal';
import DeleteCustomerModal from '../components/customers/DeleteCustomerModal';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';

const Customers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const { data, isLoading } = useCustomers();

  const customers = data?.items || [];
  const filteredCustomers = customers.filter(c => 
    c.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = (name) => {
    const colors = [
      'bg-primary-500', 'bg-emerald-500', 'bg-purple-500', 
      'bg-amber-500', 'bg-rose-500', 'bg-indigo-500', 'bg-cyan-500'
    ];
    const index = name.length % colors.length;
    return colors[index];
  };

  const handleDelete = (customer) => {
    setSelectedCustomer(customer);
    setIsDeleteModalOpen(true);
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
          <p className="text-slate-500 text-sm">Manage your client relationships and contact details.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2">
          <Plus size={18} /> Add Customer
        </Button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {filteredCustomers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 text-slate-500 border-b border-slate-100">
                  <th className="px-6 py-4 font-bold uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider">Contact Info</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-center">Joined Date</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm ${getAvatarColor(customer.full_name)}`}>
                          {getInitials(customer.full_name)}
                        </div>
                        <div className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                          {customer.full_name}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <a href={`mailto:${customer.email}`} className="flex items-center gap-1.5 text-slate-600 hover:text-primary-600 transition-colors">
                          <Mail size={14} className="text-slate-400" />
                          {customer.email}
                        </a>
                        {customer.phone_number ? (
                          <div className="flex items-center gap-1.5 text-slate-500">
                            <Phone size={14} className="text-slate-400" />
                            {customer.phone_number}
                          </div>
                        ) : (
                          <div className="text-slate-300 text-xs italic ml-5">No phone number</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 text-slate-600">
                        <Calendar size={14} className="text-slate-400" />
                        {formatDate(customer.created_at)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(customer)} className="text-slate-400 hover:text-danger-600">
                        <Trash2 size={16} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12">
            <EmptyState
              icon={Users}
              title={searchTerm ? "No customers found" : "No customers yet"}
              description={searchTerm ? `We couldn't find any customers matching "${searchTerm}"` : "Build your customer base by adding your first client."}
              action={!searchTerm && <Button onClick={() => setIsModalOpen(true)} className="gap-2"><Plus size={18} /> Add Customer</Button>}
            />
          </div>
        )}
      </div>

      <CustomerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
      <DeleteCustomerModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        customer={selectedCustomer}
      />
    </div>
  );
};

export default Customers;
