
import React, { useContext, useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Save } from 'lucide-react';
import { CompanyContext } from '../contexts/CompanyContext';
import { Company } from '../types';
import { updateCompany as saveCompany } from '../data/mockData';
import Textarea from '../components/ui/Textarea';

const SettingsPage: React.FC = () => {
  const { currentCompany, updateCurrentCompany } = useContext(CompanyContext);
  const [formData, setFormData] = useState<Partial<Company>>({});

  useEffect(() => {
    if (currentCompany) {
      setFormData(currentCompany);
    }
  }, [currentCompany]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!formData.name || !formData.state || !formData.gstin) {
        alert("Please fill all required fields.");
        return;
    }
    const saved = saveCompany(formData as Company);
    updateCurrentCompany(saved);
    alert("Company details updated successfully!");
  };

  if (!currentCompany) {
    return <Card title="Settings">Loading company data...</Card>;
  }

  return (
    <Card title={`Settings for: ${currentCompany.name}`}>
      <div className="space-y-6 max-w-2xl mx-auto">
        <div>
          <h3 className="font-semibold text-lg text-foreground border-b border-border pb-2 mb-4">Company Profile</h3>
          <div className="space-y-4">
            <Input label="Company Name" name="name" value={formData.name || ''} onChange={handleChange} required />
            <Textarea 
                label="Address"
                id="address"
                name="address" 
                rows={3} 
                value={formData.address || ''} 
                onChange={handleChange}
            />
            <Input label="State" name="state" value={formData.state || ''} onChange={handleChange} required />
            <Input label="GSTIN" name="gstin" value={formData.gstin || ''} onChange={handleChange} required />
          </div>
        </div>
        <div className="mt-8 pt-4 border-t border-border flex justify-end">
            <Button variant="primary" icon={<Save size={18} />} onClick={handleSave}>Save Changes</Button>
        </div>
      </div>
    </Card>
  );
};

export default SettingsPage;