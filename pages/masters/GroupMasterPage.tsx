
import React, { useState, useContext, useEffect } from 'react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { Save, Plus, Edit, Trash2 } from 'lucide-react';
import Modal from '../../components/ui/Modal';
import { getGroups, addGroup } from '../../data/mockData';
import { Group } from '../../types';
import DataTable, { Column } from '../../components/ui/DataTable';
import { CompanyContext } from '../../contexts/CompanyContext';

export const GroupForm: React.FC<{
  data: Partial<Group>;
  onDataChange: (data: Partial<Group>) => void;
  onSave: (group: Group) => void;
  onCancel: () => void;
}> = ({ data, onDataChange, onSave, onCancel }) => {
  const { currentCompany } = useContext(CompanyContext);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onDataChange({ [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!data.name?.trim()) {
      alert('Group name is required.');
      return;
    }
    const newGroup = addGroup(currentCompany!.id, {
      name: data.name,
      hsn: data.hsn || '',
      gst: Number(data.gst) || 0,
      cess: Number(data.cess) || 0,
    });
    onSave(newGroup);
  };

  return (
    <div className="space-y-4">
      <Input label="Group Name" name="name" value={data.name || ''} onChange={handleChange} required autoFocus />
      <Input label="HSN / SAC Code" name="hsn" value={data.hsn || ''} onChange={handleChange} />
      <Input label="Default GST Rate (%)" name="gst" type="number" value={data.gst || ''} onChange={handleChange} />
      <Input label="Cess (%)" name="cess" type="number" value={data.cess || ''} onChange={handleChange} />
      <div className="flex justify-end space-x-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button icon={<Save size={16} />} onClick={handleSave}>Save Group</Button>
      </div>
    </div>
  );
};


export const GroupFormModal: React.FC<{
  isOpen: boolean,
  onClose: () => void,
  onSave: (group: Group) => void,
  level?: number,
  groupToEdit?: Partial<Group> | null
}> = ({ isOpen, onClose, onSave, level = 1, groupToEdit }) => {
  const [data, setData] = useState<Partial<Group>>({});
  
  React.useEffect(() => {
    if (isOpen) {
        setData(groupToEdit || { gst: 18, cess: 0 });
    }
  }, [isOpen, groupToEdit]);

  return (
     <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={groupToEdit ? "Edit Group" : "Add New Group"}
        level={level}
      >
        <GroupForm 
          data={data}
          onDataChange={(newData) => setData(prev => ({...prev, ...newData}))}
          onSave={(group) => { onSave(group); onClose(); }} 
          onCancel={onClose} 
        />
      </Modal>
  );
};

const GroupMasterPage: React.FC = () => {
  const { currentCompany } = useContext(CompanyContext);
  const [groups, setGroups] = useState<Group[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<Group | null>(null);

  useEffect(() => {
    if (currentCompany) {
        setGroups(getGroups(currentCompany.id));
    }
  }, [currentCompany]);

  const handleSaveGroup = (group: Group) => {
    setGroups(getGroups(currentCompany!.id));
  };

  const handleAddNew = () => {
    setEditingGroup(null);
    setIsModalOpen(true);
  };
  
  const handleEdit = (group: Group) => {
    setEditingGroup(group);
    setIsModalOpen(true);
  };

  const columns: Column<Group>[] = [
    { header: 'ID', accessor: 'id' },
    { header: 'Group Name', accessor: 'name' },
    { header: 'HSN / SAC', accessor: 'hsn' },
    { header: 'GST (%)', accessor: 'gst', className: 'text-right' },
    { header: 'Cess (%)', accessor: 'cess', className: 'text-right' },
  ];

  const rowActions = [
    { label: 'Edit', icon: <Edit size={16}/>, onClick: handleEdit },
    { label: 'Delete', icon: <Trash2 size={16}/>, onClick: (group: Group) => alert(`Deleting ${group.name}`) },
  ];

  return (
    <div>
      <DataTable
          title="Product Groups"
          columns={columns}
          data={groups}
          headerActions={<Button onClick={handleAddNew} icon={<Plus size={16}/>}>Add New Group</Button>}
          rowActions={rowActions}
      />
      {isModalOpen && (
        <GroupFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveGroup}
          groupToEdit={editingGroup}
        />
      )}
    </div>
  );
};

export default GroupMasterPage;
