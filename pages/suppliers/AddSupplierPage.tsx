
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import { Save } from 'lucide-react';
import { CompanyContext } from '../../contexts/CompanyContext';
import { addSupplier } from '../../data/mockData';
import Textarea from '../../components/ui/Textarea';

const AddSupplierPage: React.FC = () => {
    const navigate = useNavigate();
    const { currentCompany } = useContext(CompanyContext);
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        city: '',
        state: 'Odisha',
        phone: '',
        contactPerson: '',
        contactNo: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        if (!formData.name || !formData.city || !formData.contactNo) {
            alert('Please fill all required fields: Company Name, City, and Contact No.');
            return;
        }
        if (!currentCompany) {
            alert('No active company selected.');
            return;
        }

        addSupplier(currentCompany.id, {
            name: formData.name,
            city: formData.city,
            state: formData.state,
            phone: formData.contactNo,
            balance: 0,
            status: 'Active',
        });
        
        alert('Supplier saved successfully!');
        navigate('/suppliers/manage');
    };

  return (
    <Card title="Add New Supplier">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        {/* Left Column */}
        <div>
          <h3 className="font-semibold text-lg text-foreground border-b border-border pb-2 mb-4">Supplier Details</h3>
          <div className="space-y-4">
            <Input label="Company Name" name="name" value={formData.name} onChange={handleChange} required />
            <Textarea label="Address" name="address" rows={3} value={formData.address} onChange={handleChange} />
            <Input label="City" name="city" value={formData.city} onChange={handleChange} required />
            <Select label="State" name="state" value={formData.state} onChange={handleChange} options={[{ value: 'Odisha', label: 'Odisha' }, { value: 'Other', label: 'Other' }]} required />
            <Input label="Phone No" name="phone" value={formData.phone} onChange={handleChange} />
          </div>
        </div>
        
        {/* Right Column */}
        <div>
           <h3 className="font-semibold text-lg text-foreground border-b border-border pb-2 mb-4">Tax Details</h3>
           <div className="space-y-4">
            <Input label="PAN No." />
            <Input label="GSTIN" />
           </div>

            <h3 className="font-semibold text-lg text-foreground border-b border-border pb-2 mt-6 mb-4">Contact Details</h3>
            <div className="space-y-4">
                <Input label="Contact Person" name="contactPerson" value={formData.contactPerson} onChange={handleChange}/>
                <Input label="Contact No." name="contactNo" value={formData.contactNo} onChange={handleChange} required />
            </div>
        </div>
      </div>
       <div className="mt-8 pt-4 border-t border-border flex justify-end">
            <Button variant="primary" icon={<Save size={18} />} onClick={handleSave}>Save</Button>
        </div>
    </Card>
  );
};

export default AddSupplierPage;