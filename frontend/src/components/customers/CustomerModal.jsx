import React from 'react';
import Modal from '../ui/Modal';
import CustomerForm from './CustomerForm';
import { useCreateCustomer } from '../../hooks/useCustomers';

const CustomerModal = ({ isOpen, onClose }) => {
  const createMutation = useCreateCustomer();

  const handleSubmit = async (data) => {
    await createMutation.mutateAsync(data);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Customer"
    >
      <CustomerForm 
        onSubmit={handleSubmit}
        isLoading={createMutation.isPending}
        onCancel={onClose}
      />
    </Modal>
  );
};

export default CustomerModal;
