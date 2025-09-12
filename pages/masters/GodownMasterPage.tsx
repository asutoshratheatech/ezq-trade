import React, { useState, useContext, useEffect } from 'react';
import Button from '../../components/ui/Button';
import { Save, Plus, Edit, Trash2 } from 'lucide-react';
import Modal from '../../components/ui/Modal';
import { getGodowns, addGodown } from '../../data/mockData';
import { Godown } from '../../types';
import Input from '../../components/ui/Input';
import DataTable, { Column } from '../../components/ui/DataTable';
import { CompanyContext } from '../../contexts/CompanyContext';

const GodownForm: React.FC<{
  onSave: (godown: Omit<Godown, 'id'>) => void;
  onCancel: () => void;
  godownToEdit?: Godown | null;
}> = ({ onSave, onCancel, godownToEdit }) => {
    const [name, setName] = useState(godownToEdit?.name || '');
    const [location, setLocation] = useState(godownToEdit?.location || '');

    const handleSave = () => {
        if (!name.trim()) {
            alert('Godown name is required.');
            return;
        }
        onSave({ name, location });
    };

    return (
        <div className="space-y-4">
            <Input 
                label="Godown Name" 
                value={name} 
                onChange={e => setName(e.target.value)} 
                required 
                autoFocus
            />
            <Input 
                label="Location" 
                value={location} 
                onChange={e => setLocation(e.target.value)} 
            />
            <div className="flex justify-end space-x-2 pt-2">
                <Button variant="secondary" onClick={onCancel}>Cancel</Button>
                <Button icon={<Save size={16} />} onClick={handleSave}>Save Godown</Button>
            </div>
        </div>
    );
};


const GodownMasterPage: React.FC = () => {
  const { currentCompany } = useContext(CompanyContext);
  const [godowns, setGodowns] = useState<Godown[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGodown, setEditingGodown] = useState<Godown | null>(null);
  
  useEffect(() => {
    if (currentCompany) {
      setGodowns(getGodowns(currentCompany.id));
    }
  }, [currentCompany]);

  const handleSaveGodown = (godownData: Omit<Godown, 'id'>) => {
    if(!currentCompany) return;
    // Here you would handle update vs create
    addGodown(currentCompany.id, godownData);
    setGodowns(getGodowns(currentCompany.id));
    setIsModalOpen(false);
  };
  
  const handleAddNew = () => {
    setEditingGodown(null);
    setIsModalOpen(true);
  }
  
  const handleEdit = (godown: Godown) => {
    setEditingGodown(godown);
    setIsModalOpen(true);
  }

  const columns: Column<Godown>[] = [
    { header: 'ID', accessor: 'id' },
    { header: 'Godown Name', accessor: 'name' },
    { header: 'Location', accessor: 'location' },
  ];

  const rowActions = [
    { label: 'Edit', icon: <Edit size={16}/>, onClick: handleEdit },
    { label: 'Delete', icon: <Trash2 size={16}/>, onClick: (godown: Godown) => alert(`Deleting ${godown.name}`) },
  ];

  return (
    <div>
      <DataTable
        title="Godown Master"
        columns={columns}
        data={godowns}
        headerActions={<Button onClick={handleAddNew} icon={<Plus size={16}/>}>Add New Godown</Button>}
        rowActions={rowActions}
      />
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={editingGodown ? "Edit Godown" : "Add New Godown"}
          size="md"
        >
          <GodownForm 
            onSave={handleSaveGodown}
            onCancel={() => setIsModalOpen(false)}
            godownToEdit={editingGodown}
          />
        </Modal>
      )}
    </div>
  );
};

export default GodownMasterPage;
