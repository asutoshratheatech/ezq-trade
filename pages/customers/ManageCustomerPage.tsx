import React, { useState, useContext, useEffect } from 'react';
import Button from '../../components/ui/Button';
import { GstType, Customer } from '../../types';
import { Plus, Save, Edit, Trash2 } from 'lucide-react';
import Modal from '../../components/ui/Modal';
import DataTable from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import { CompanyContext } from '../../contexts/CompanyContext';
import * as api from '../../services/apiService';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import useData from '../../hooks/useData';
import ErrorDisplay from '../../components/ui/ErrorDisplay';

const ManageCustomerPage: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
    const { currentCompany } = useContext(CompanyContext);
    
    const { 
      data: customers, 
      isLoading, 
      error,
      setData: setCustomers 
    } = useData(api.getCustomers, currentCompany?.id);

    if (error) return <ErrorDisplay message="Failed to load customers." />;

    const handleAddNew = () => {
        setEditingCustomer(null);
        setIsModalOpen(true);
    };

    const handleEdit = (customer: Customer) => {
        setEditingCustomer(customer);
        setIsModalOpen(true);
    };
    
    const handleSave = async (customerData: Omit<Customer, 'id'> | Customer) => {
        if (!currentCompany) return;
        
        const savedCustomer = await api.saveCustomer(currentCompany.id, customerData);
        
        setCustomers(prevCustomers => {
            if (!prevCustomers) return [savedCustomer];
            const exists = prevCustomers.some(c => c.id === savedCustomer.id);
            if (exists) {
                return prevCustomers.map(c => c.id === savedCustomer.id ? savedCustomer : c);
            }
            return [...prevCustomers, savedCustomer];
        });
        setIsModalOpen(false);
    };
    
    const columns: Column<Customer>[] = [
        { header: 'ID', accessor: 'id' },
        { header: 'Name', accessor: 'name' },
        { header: 'City', accessor: 'city' },
        { header: 'State', accessor: 'state' },
        { header: 'Phone', accessor: 'phone' },
        { header: 'Balance (₹)', accessor: (item: Customer) => item.balance.toFixed(2), className: 'text-right' },
        { header: 'Status', accessor: 'status' },
    ];
    
    const rowActions = [
        { label: 'Edit', icon: <Edit size={16}/>, onClick: handleEdit },
        { label: 'Delete', icon: <Trash2 size={16}/>, onClick: (customer: Customer) => alert(`Deleting ${customer.name}`) },
    ];
    
    return (
        <div>
            <DataTable
                title="Manage Customers"
                columns={columns}
                data={customers || []}
                isLoading={isLoading}
                headerActions={<Button onClick={handleAddNew} icon={<Plus size={16}/>}>Add New Customer</Button>}
                rowActions={rowActions}
            />
            {isModalOpen && (
                <CustomerFormModal 
                    isOpen={isModalOpen} 
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSave}
                    customer={editingCustomer}
                />
            )}
        </div>
    );
};

// Sub-component for the form within the modal
const CustomerFormModal: React.FC<{
  isOpen: boolean, 
  onClose: () => void, 
  onSave: (customer: Omit<Customer, 'id'> | Customer) => void,
  customer: Customer | null
}> = ({ isOpen, onClose, onSave, customer }) => {
    const [formData, setFormData] = useState<Partial<Customer>>({});

    useEffect(() => {
        setFormData(customer || { status: 'Active', balance: 0 });
    }, [customer]);
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFormSave = () => {
        if (!formData.name || !formData.phone) {
            alert('Name and Phone are required.');
            return;
        }
        onSave(formData as Customer);
    };

    const modalFooter = (
        <>
            <Button variant="secondary" onClick={onClose}>Cancel</Button>
            <Button variant="primary" icon={<Save size={18}/>} onClick={handleFormSave}>Save Customer</Button>
        </>
    );

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={customer ? "Edit Customer" : "Add New Customer"}
            footer={modalFooter}
            size="2xl"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div className="md:col-span-2">
                    <h3 className="font-semibold text-lg text-foreground border-b border-border pb-2">Customer Details</h3>
                </div>
                <Input label="Full Name" name="name" value={formData.name || ''} onChange={handleChange} required />
                <Input label="City" name="city" value={formData.city || ''} onChange={handleChange} />
                <Input label="State" name="state" value={formData.state || ''} onChange={handleChange} required />
                <Input label="Phone No" name="phone" value={formData.phone || ''} onChange={handleChange} required/>
                 <Select label="Status" name="status" value={formData.status || 'Active'} onChange={handleChange} options={[{value: 'Active', label: 'Active'}, {value: 'Inactive', label: 'Inactive'}]} />

                <div className="md:col-span-2 mt-4">
                    <h3 className="font-semibold text-lg text-foreground border-b border-border pb-2">Tax Details</h3>
                </div>
                <Input label="PAN No." />
                <Input label="GSTIN" />
                <Select label="GST Type" options={Object.values(GstType).map(v => ({ value: v, label: v }))} />
            </div>
        </Modal>
    );
};

export default ManageCustomerPage;