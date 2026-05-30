import React from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { useDeleteProduct } from '../../hooks/useProducts';
import { AlertTriangle } from 'lucide-react';

const DeleteProductModal = ({ isOpen, onClose, product }) => {
  const deleteMutation = useDeleteProduct();

  const handleConfirm = async () => {
    if (!product) return;
    await deleteMutation.mutateAsync(product.id);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Product"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button 
            variant="danger" 
            onClick={handleConfirm} 
            loading={deleteMutation.isPending}
          >
            Delete Product
          </Button>
        </>
      }
    >
      <div className="flex items-center gap-4 text-slate-700">
        <div className="bg-danger-50 p-3 rounded-full">
          <AlertTriangle className="text-danger-600 w-6 h-6" />
        </div>
        <div>
          <p className="font-medium">Are you sure you want to delete this product?</p>
          <p className="text-sm text-slate-500 font-bold mt-1">"{product?.name}"</p>
          <p className="text-xs text-slate-400 mt-2">This action cannot be undone if the product hasn't been ordered yet.</p>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteProductModal;
