import React from 'react';
import Modal from '../ui/Modal';
import ProductForm from './ProductForm';
import { useCreateProduct, useUpdateProduct } from '../../hooks/useProducts';

const ProductModal = ({ isOpen, onClose, product }) => {
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();

  const handleSubmit = async (data) => {
    if (product) {
      await updateMutation.mutateAsync({ id: product.id, data });
    } else {
      await createMutation.mutateAsync(data);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={product ? 'Edit Product' : 'Add New Product'}
    >
      <ProductForm 
        initialValues={product}
        onSubmit={handleSubmit}
        isLoading={createMutation.isPending || updateMutation.isPending}
        onCancel={onClose}
      />
    </Modal>
  );
};

export default ProductModal;
