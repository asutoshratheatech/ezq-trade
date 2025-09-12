
import React, { useState, useContext, useEffect } from 'react';
import Button from '../../components/ui/Button';
import { Save, Plus, Edit, Trash2 } from 'lucide-react';
import Modal from '../../components/ui/Modal';
import { getBrands, addBrand } from '../../data/mockData';
import { Brand } from '../../types';
import Input from '../../components/ui/Input';
import DataTable, { Column } from '../../components/ui/DataTable';
import { CompanyContext } from '../../contexts/CompanyContext';

export const BrandForm: React.FC<{
  data: { name: string };
  onDataChange: (data: { name: string }) => void;
  onSave: (brand: Brand) => void;
  onCancel: () => void;
}> = ({ data, onDataChange, onSave, onCancel }) => {
  const { currentCompany } = useContext(CompanyContext);

  const handleSave = () => {
    if (!data.name?.trim()) {
      alert('Brand name is required.');
      return;
    }
    const newBrand = addBrand(currentCompany!.id, data.name);
    onSave(newBrand);
  };

  return (
    <div className="space-y-4">
      <Input 
        label="Brand Name" 
        value={data.name || ''} 
        onChange={e => onDataChange({ name: e.target.value })} 
        required 
        autoFocus
      />
      <div className="flex justify-end space-x-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button icon={<Save size={16} />} onClick={handleSave}>Save Brand</Button>
      </div>
    </div>
  );
};

export const BrandFormModal: React.FC<{
  isOpen: boolean, 
  onClose: () => void, 
  onSave: (brand: Brand) => void,
  level?: number,
  brandToEdit?: Brand | null;
}> = ({ isOpen, onClose, onSave, level=1, brandToEdit }) => {
  const [data, setData] = useState({ name: '' });

  React.useEffect(() => {
    if(isOpen) {
      setData({ name: brandToEdit?.name || '' });
    }
  }, [isOpen, brandToEdit]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={brandToEdit ? "Edit Brand" : "Add New Brand"}
      size="md"
      level={level}
    >
      <BrandForm 
        data={data}
        onDataChange={(newData) => setData(prev => ({...prev, ...newData}))}
        onSave={(brand) => { onSave(brand); onClose(); }} 
        onCancel={onClose} 
      />
    </Modal>
  );
};


const BrandMasterPage: React.FC = () => {
  const { currentCompany } = useContext(CompanyContext);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  
  useEffect(() => {
    if (currentCompany) {
      setBrands(getBrands(currentCompany.id));
    }
  }, [currentCompany]);

  const handleSaveBrand = (brand: Brand) => {
    setBrands(getBrands(currentCompany!.id));
  };
  
  const handleAddNew = () => {
    setEditingBrand(null);
    setIsModalOpen(true);
  }
  
  const handleEdit = (brand: Brand) => {
    setEditingBrand(brand);
    setIsModalOpen(true);
  }

  const columns: Column<Brand>[] = [
    { header: 'ID', accessor: 'id' },
    { header: 'Brand Name', accessor: 'name' },
  ];

  const rowActions = [
    { label: 'Edit', icon: <Edit size={16}/>, onClick: handleEdit },
    { label: 'Delete', icon: <Trash2 size={16}/>, onClick: (brand: Brand) => alert(`Deleting ${brand.name}`) },
  ];

  return (
    <div>
      <DataTable
        title="Product Brands"
        columns={columns}
        data={brands}
        headerActions={<Button onClick={handleAddNew} icon={<Plus size={16}/>}>Add New Brand</Button>}
        rowActions={rowActions}
      />
      {isModalOpen && (
        <BrandFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveBrand}
          brandToEdit={editingBrand}
        />
      )}
    </div>
  );
};

export default BrandMasterPage;
