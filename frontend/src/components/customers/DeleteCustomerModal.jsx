import React from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { useDeleteCustomer } from '../../hooks/useCustomers';
import { AlertCircle } from 'lucide-react';

const DeleteCustomerModal = ({ isOpen, onClose, customer }) => {
  const deleteMutation = useDeleteCustomer();

  const handleConfirm = async () => {
    if (!customer) return;
    await deleteMutation.mutateAsync(customer.id);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Customer"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button 
            variant="danger" 
            onClick={handleConfirm} 
            loading={deleteMutation.isPending}
          >
            Delete Customer
          </Button>
        </>
      }
    >
      <div className="flex items-center gap-4 text-slate-700">
        <div className="bg-danger-50 p-3 rounded-full">
          <AlertCircle className="text-danger-600 w-6 h-6" />
        </div>
        <div>
          <p className="font-medium text-slate-900">Are you sure you want to delete this customer?</p>
          <p className="text-sm text-slate-500 font-bold mt-1">"{customer?.full_name}"</p>
          <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-500 leading-relaxed">
              <span className="font-bold text-danger-600 uppercase block mb-1">Important:</span>
              This action cannot be undone. Customers with existing orders in the system cannot be deleted for data integrity.
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteCustomerModal;
