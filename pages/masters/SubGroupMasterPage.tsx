
import React, { useState, useContext, useEffect } from 'react';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import { Save, Plus, Edit, Trash2 } from 'lucide-react';
import Modal from '../../components/ui/Modal';
import { getSubGroups, getGroups, addSubGroup } from '../../data/mockData';
import { Group, SubGroup } from '../../types';
import SearchableSelect from '../../components/ui/SearchableSelect';
import DataTable, { Column } from '../../components/ui/DataTable';
import { CompanyContext } from '../../contexts/CompanyContext';

// New exportable, controlled form component
export const SubGroupForm: React.FC<{
  data: Partial<SubGroup>;
  onDataChange: (data: Partial<SubGroup>) => void;
  onSave: (subGroup: SubGroup) => void;
  onCancel: () => void;
}> = ({ data, onDataChange, onSave, onCancel }) => {
  const { currentCompany } = useContext(CompanyContext);
  const groupOptions = getGroups(currentCompany!.id).map(g => ({ value: g.id, label: g.name }));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onDataChange({ [name]: name === 'parentGroupId' ? Number(value) : value });
  };
  
  const handleSave = () => {
    if (!data.parentGroupId) {
      alert('A parent group is required.');
      return;
    }
    if (!data.name?.trim()) {
      alert('Sub-group name is required.');
      return;
    }
    const newSubGroup = addSubGroup(currentCompany!.id, { name: data.name, parentGroupId: data.parentGroupId });
    onSave(newSubGroup);
  };
  
  return (
    <div className="space-y-4">
      <Select
        label="Parent Group"
        name="parentGroupId"
        options={[{ value: '', label: 'Select Group' }, ...groupOptions]}
        value={data.parentGroupId || ''}
        onChange={handleChange}
        required
        disabled={!!data.parentGroupId} // Always disable; parent is context-based
      />
      <Input
        label="Sub-Group Name"
        name="name"
        value={data.name || ''}
        onChange={handleChange}
        required
        autoFocus
      />
      <div className="flex justify-end space-x-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button icon={<Save size={16} />} onClick={handleSave}>Save Sub-Group</Button>
      </div>
    </div>
  );
};

export const SubGroupFormModal: React.FC<{
  isOpen: boolean,
  onClose: () => void,
  onSave: (subGroup: SubGroup) => void,
  level?: number,
  subGroupToEdit?: Partial<SubGroup> | null
}> = ({ isOpen, onClose, onSave, level = 1, subGroupToEdit }) => {
  const [data, setData] = useState<Partial<SubGroup>>({});

  React.useEffect(() => {
    if(isOpen) {
        setData(subGroupToEdit || {});
    }
  }, [isOpen, subGroupToEdit]);

  const handleSaveAndClose = (subGroup: SubGroup) => {
    onSave(subGroup);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={subGroupToEdit?.id ? "Edit Sub-Group" : "Add New Sub-Group"}
      level={level}
    >
      <SubGroupForm 
        data={data}
        onDataChange={(newData) => setData(prev => ({...prev, ...newData}))}
        onSave={handleSaveAndClose}
        onCancel={onClose}
      />
    </Modal>
  );
};


const SubGroupMasterPage: React.FC = () => {
  const { currentCompany } = useContext(CompanyContext);
  const [allSubGroups, setAllSubGroups] = useState<SubGroup[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubGroup, setEditingSubGroup] = useState<Partial<SubGroup> | null>(null);
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);

  useEffect(() => {
    if (currentCompany) {
      setAllSubGroups(getSubGroups(currentCompany.id));
      setGroups(getGroups(currentCompany.id));
      setSelectedGroupId(null);
    }
  }, [currentCompany]);

  const handleSaveSubGroup = (subGroup: SubGroup) => {
    setAllSubGroups(getSubGroups(currentCompany!.id));
    setSelectedGroupId(subGroup.parentGroupId);
  };
  
  const getParentGroupName = (parentGroupId: number) => {
    return groups.find(g => g.id === parentGroupId)?.name || 'N/A';
  }

  const handleAddNew = () => {
    if (!selectedGroupId) return;
    setEditingSubGroup({ parentGroupId: selectedGroupId });
    setIsModalOpen(true);
  }

  const handleEdit = (subGroup: SubGroup) => {
    setEditingSubGroup(subGroup);
    setIsModalOpen(true);
  };

  const filteredSubGroups = selectedGroupId 
    ? allSubGroups.filter(sg => sg.parentGroupId === selectedGroupId)
    : [];

  const columns: Column<SubGroup>[] = [
    { header: 'ID', accessor: 'id' },
    { header: 'Sub-Group Name', accessor: 'name' },
    { header: 'Parent Group', accessor: (item) => getParentGroupName(item.parentGroupId) },
  ];

  const rowActions = [
    { label: 'Edit', icon: <Edit size={16}/>, onClick: handleEdit },
    { label: 'Delete', icon: <Trash2 size={16}/>, onClick: (item: SubGroup) => alert(`Deleting ${item.name}`) },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <div className="max-w-xs mb-4">
            <SearchableSelect
                label="Select a Parent Group to View Sub-Groups"
                placeholder="Search for a group..."
                options={groups.map(g => ({ value: g.id, label: g.name }))}
                value={selectedGroupId}
                onChange={(val) => setSelectedGroupId(val as number)}
            />
        </div>
      </Card>

      <DataTable
        title={selectedGroupId ? `Sub-Groups for "${getParentGroupName(selectedGroupId)}"` : "Sub-Groups"}
        columns={columns}
        data={filteredSubGroups}
        headerActions={
          <Button onClick={handleAddNew} icon={<Plus size={16}/>} disabled={!selectedGroupId}>
            Add New Sub-Group
          </Button>
        }
        rowActions={rowActions}
      />
      
       {isModalOpen && (
        <SubGroupFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveSubGroup}
          subGroupToEdit={editingSubGroup}
        />
       )}
    </div>
  );
};

export default SubGroupMasterPage;
