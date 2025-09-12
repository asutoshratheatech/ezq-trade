
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import { GstType } from '../../types';
import { User, Save } from 'lucide-react';
import { CompanyContext } from '../../contexts/CompanyContext';
import { addCustomer } from '../../data/mockData';
import Textarea from '../../components/ui/Textarea';

const AddCustomerPage: React.FC = () => {
    const navigate = useNavigate();
    const { currentCompany } = useContext(CompanyContext);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        city: '',
        state: 'Odisha',
        phone: '',
        contact: '',
        pan: '',
        gstin: '',
        gstType: GstType.UNREGISTERED,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        if (!formData.name || !formData.address || !formData.contact) {
            alert('Please fill all required fields: Full Name, Billing Address, and Contact No.');
            return;
        }
        if (!currentCompany) {
            alert('No active company selected.');
            return;
        }

        addCustomer(currentCompany.id, {
            name: formData.name,
            city: formData.city,
            state: formData.state,
            phone: formData.contact,
            balance: 0,
            status: 'Active',
        });
        
        alert('Customer saved successfully!');
        navigate('/customers/manage');
    };

    return (
        <Card>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Profile Pic Section */}
                <div className="lg:col-span-1 flex flex-col items-center">
                    <h3 className="font-semibold text-foreground mb-2">Profile Pic</h3>
                    <div className="w-32 h-32 rounded-full bg-secondary flex items-center justify-center mb-4">
                        <User size={64} className="text-muted-foreground" />
                    </div>
                </div>

                {/* Form Section */}
                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                    <div className="md:col-span-2">
                        <h3 className="font-semibold text-lg text-foreground border-b border-border pb-2">Customer Details</h3>
                    </div>
                    <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} required />
                    <Input label="Email ID" name="email" type="email" value={formData.email} onChange={handleChange} />
                    <div className="md:col-span-2">
                        <Textarea label="Billing Address" name="address" rows={3} value={formData.address} onChange={handleChange} required />
                    </div>
                    <Input label="City" name="city" value={formData.city} onChange={handleChange} />
                    <Select label="State" name="state" value={formData.state} onChange={handleChange} options={[{ value: 'Odisha', label: 'Odisha' }, { value: 'Other', label: 'Other' }]} required />
                    <Input label="Phone No" name="phone" value={formData.phone} onChange={handleChange} />
                    <Input label="Contact No" name="contact" value={formData.contact} onChange={handleChange} required />

                    <div className="md:col-span-2 mt-4">
                        <h3 className="font-semibold text-lg text-foreground border-b border-border pb-2">Tax Details</h3>
                    </div>
                    <Input label="PAN No." name="pan" value={formData.pan} onChange={handleChange} />
                    <Input label="GSTIN" name="gstin" value={formData.gstin} onChange={handleChange} />
                    <Select label="GST Type" name="gstType" value={formData.gstType} onChange={handleChange} options={Object.values(GstType).map(v => ({ value: v, label: v }))} />
                </div>
            </div>
            <div className="mt-8 pt-4 border-t border-border flex justify-end">
                <Button variant="primary" icon={<Save size={18} />} onClick={handleSave}>Save Customer</Button>
            </div>
        </Card>
    );
};

export default AddCustomerPage;