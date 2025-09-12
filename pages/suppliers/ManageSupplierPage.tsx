import React, { useState, useContext, useEffect } from 'react';
import Button from '../../components/ui/Button';
import { Plus, Save, Edit, Trash2 } from 'lucide-react';
import Modal from '../../components/ui/Modal';
import DataTable from '../../components/ui/DataTable';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import type { Column } from '../../components/ui/DataTable';
import { CompanyContext } from '../../contexts/CompanyContext';
import * as api from '../../services/apiService';
import { Supplier } from '../../types';
import useData from '../../hooks/useData';
import ErrorDisplay from '../../components/ui/ErrorDisplay';

const ManageSupplierPage: React.FC = () => {
    const { currentCompany } = useContext(CompanyContext);
    const { data: suppliers, isLoading, error, setData: setSuppliers } = useData(api.getSuppliers, currentCompany?.id);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);

    if (error) return <ErrorDisplay message="Failed to load suppliers." />;

    const handleAddNew = () => {
        setEditingSupplier(null);
        setIsModalOpen(true);
    };

    const handleEdit = (supplier: Supplier) => {
        setEditingSupplier(supplier);
        setIsModalOpen(true);
    };

    const handleSave = async (supplierData: Omit<Supplier, 'id'> | Supplier) => {
        if (!currentCompany) return;
        const savedSupplier = await api.saveSupplier(currentCompany.id, supplierData);
        setSuppliers(prev => {
            if (!prev) return [savedSupplier];
            const exists = prev.some(s => s.id === savedSupplier.id);
            if (exists) {
                return prev.map(s => s.id === savedSupplier.id ? savedSupplier : s);
            }
            return [...prev, savedSupplier];
        });
        setIsModalOpen(false);
    };

    const columns: Column<Supplier>[] = [
        { header: 'ID', accessor: 'id' },
        { header: 'Name', accessor: 'name' },
        { header: 'City', accessor: 'city' },
        { header: 'Phone', accessor: 'phone' },
        { header: 'Balance (₹)', accessor: (item: Supplier) => item.balance.toFixed(2), className: 'text-right' },
        { header: 'Status', accessor: 'status' },
    ];
    
    const rowActions = [
        { label: 'Edit', icon: <Edit size={16}/>, onClick: handleEdit },
        { label: 'Delete', icon: <Trash2 size={16}/>, onClick: (supplier: Supplier) => alert(`Deleting ${supplier.name}`) },
    ];

    return (
        <div>
            <DataTable
                title="Manage Suppliers"
                columns={columns}
                data={suppliers || []}
                isLoading={isLoading}
                headerActions={<Button onClick={handleAddNew} icon={<Plus size={16}/>}>Add New Supplier</Button>}
                rowActions={rowActions}
            />
            {isModalOpen && (
                <SupplierFormModal 
                    isOpen={isModalOpen} 
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSave}
                    supplier={editingSupplier}
                />
            )}
        </div>
    );
};

const SupplierFormModal: React.FC<{
    isOpen: boolean, 
    onClose: () => void, 
    onSave: (supplier: Omit<Supplier, 'id'> | Supplier) => void,
    supplier: Supplier | null
}> = ({ isOpen, onClose, onSave, supplier }) => {
    const [formData, setFormData] = useState<Partial<Supplier>>({});

    useEffect(() => {
        setFormData(supplier || { status: 'Active', balance: 0 });
    }, [supplier]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFormSave = () => {
        if (!formData.name || !formData.phone) {
            alert('Name and Phone are required.');
            return;
        }
        onSave(formData as Supplier);
    };

    const modalFooter = (
        <>
            <Button variant="secondary" onClick={onClose}>Cancel</Button>
            <Button variant="primary" icon={<Save size={18}/>} onClick={handleFormSave}>Save Supplier</Button>
        </>
    );

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={supplier ? "Edit Supplier" : "Add New Supplier"}
            footer={modalFooter}
            size="2xl"
        >
             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div>
                  <h3 className="font-semibold text-lg text-foreground border-b border-border pb-2 mb-4">Supplier Details</h3>
                  <div className="space-y-4">
                    <Input label="Company Name" name="name" value={formData.name || ''} onChange={handleChange} required />
                    <Input label="City" name="city" value={formData.city || ''} onChange={handleChange} required />
                    <Input label="State" name="state" value={formData.state || ''} onChange={handleChange} required />
                    <Input label="Phone No" name="phone" value={formData.phone || ''} onChange={handleChange} />
                    <Select label="Status" name="status" value={formData.status || 'Active'} onChange={handleChange} options={[{value: 'Active', label: 'Active'}, {value: 'Inactive', label: 'Inactive'}]} />
                  </div>
                </div>
                <div>
                   <h3 className="font-semibold text-lg text-foreground border-b border-border pb-2 mb-4">Tax Details</h3>
                   <div className="space-y-4">
                    <Input label="PAN No." />
                    <Input label="GSTIN" />
                   </div>
                   <h3 className="font-semibold text-lg text-foreground border-b border-border pb-2 mt-6 mb-4">Account Details</h3>
                    <Input label="Opening Balance" name="balance" type="number" value={formData.balance || 0} onChange={handleChange} />
                </div>
              </div>
        </Modal>
    );
};


export default ManageSupplierPage;