import React, { useState, useEffect, useContext } from 'react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { Save, Plus, Edit, Trash2 } from 'lucide-react';
import DataTable from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import Modal from '../../components/ui/Modal';
import SearchableSelect from '../../components/ui/SearchableSelect';
import * as api from '../../services/apiService';
import { Brand as BrandType, Group as GroupType, Product, SubGroup as SubGroupType, StockDetail } from '../../types';
import { CompanyContext } from '../../contexts/CompanyContext';
import useData from '../../hooks/useData';
import ErrorDisplay from '../../components/ui/ErrorDisplay';
import { BrandFormModal } from './BrandMasterPage';
import { GroupFormModal } from './GroupMasterPage';
import { SubGroupFormModal } from './SubGroupMasterPage';
import { getTotalStock } from '../../data/mockData';

export const ProductForm: React.FC<{
  productToEdit?: Partial<Product> | null;
  onSave: (product: Partial<Product>) => void;
  onCancel: () => void;
}> = ({ productToEdit, onSave, onCancel }) => {
    const { currentCompany } = useContext(CompanyContext);
    const [formData, setFormData] = useState<Partial<Product>>({});

    const { data: brands, setData: setBrands } = useData(api.getBrands, currentCompany!.id);
    const { data: groups, setData: setGroups } = useData(api.getGroups, currentCompany!.id);
    const { data: subGroups, setData: setSubGroups } = useData(api.getSubGroups, currentCompany!.id);
    const { data: godowns } = useData(api.getGodowns, currentCompany!.id);

    const [modal, setModal] = useState<'brand' | 'group' | 'subgroup' | null>(null);

    useEffect(() => {
        const initialData = productToEdit || { unit: 'NOS', stockDetails: [] };
        const updatedStockDetails = godowns?.map(g => {
            const existing = initialData.stockDetails?.find(sd => sd.godownId === g.id);
            return existing || { godownId: g.id, currentStock: 0, minCapacity: 0, maxCapacity: 0 };
        }) || [];
        setFormData({ ...initialData, stockDetails: updatedStockDetails });
    }, [productToEdit, godowns]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'number' ? Number(value) : value }));
    };

    const handleStockDetailChange = (godownId: number, field: keyof StockDetail, value: number) => {
        const updatedDetails = (formData.stockDetails || []).map(detail => 
            detail.godownId === godownId ? { ...detail, [field]: value } : detail
        );
        setFormData(prev => ({...prev, stockDetails: updatedDetails }));
    };

    const handleSelectChange = async (field: keyof Product, value: string | number | null) => {
        const newProductData: Partial<Product> = { ...formData, [field]: value };
        if (field === 'groupId' && value) {
            const selectedGroup = await api.getGroupById(currentCompany!.id, value as number);
            if (selectedGroup) {
                newProductData.hsn = selectedGroup.hsn;
            }
            newProductData.subGroupId = undefined;
        }
        setFormData(newProductData);
    };

    const handleSave = () => {
        if (formData.name && formData.groupId && formData.brandId && formData.salePrice) {
            onSave(formData);
        } else {
            alert('Please fill all required fields.');
        }
    };
    
    const filteredSubGroups = formData.groupId && subGroups ? subGroups.filter(sg => sg.parentGroupId === formData.groupId) : [];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <Input label="Product Name" name="name" required value={formData.name || ''} onChange={handleChange} autoFocus />
                    <SearchableSelect label="Group" options={(groups || []).map(g => ({ value: g.id, label: g.name }))} value={formData.groupId} onChange={(val) => handleSelectChange('groupId', val)} onAddNew={() => setModal('group')} required />
                    {formData.groupId && ( <SearchableSelect label="Sub-Group (Optional)" options={filteredSubGroups.map(g => ({ value: g.id, label: g.name }))} value={formData.subGroupId || null} onChange={(val) => handleSelectChange('subGroupId', val)} onAddNew={() => setModal('subgroup')} placeholder="Select sub-group..." /> )}
                    <SearchableSelect label="Brand" options={(brands || []).map(b => ({ value: b.id, label: b.name }))} value={formData.brandId} onChange={(val) => handleSelectChange('brandId', val)} onAddNew={() => setModal('brand')} required />
                    <Input label="HSN / SAC Code" name="hsn" value={formData.hsn || ''} onChange={handleChange} />
                    <Input label="Unit" name="unit" value={formData.unit || ''} onChange={handleChange} />
                </div>
                <div className="space-y-4">
                    <Input label="Sale Price" name="salePrice" type="number" required icon={<span>₹</span>} value={formData.salePrice || ''} onChange={handleChange}/>
                    <Input label="Purchase Price" name="purchasePrice" type="number" icon={<span>₹</span>} value={formData.purchasePrice || ''} onChange={handleChange} />
                    <Input label="M.R.P." name="mrp" type="number" icon={<span>₹</span>} value={formData.mrp || ''} onChange={handleChange} />
                </div>
            </div>
            
            <div className="lg:col-span-2">
                <h3 className="text-md font-semibold text-foreground border-b border-border pb-2 mb-3">Inventory Details</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                        <thead className="bg-muted">
                            <tr>
                                <th className="px-4 py-2 text-left font-medium text-muted-foreground">Godown</th>
                                <th className="px-4 py-2 text-right font-medium text-muted-foreground">Current Stock</th>
                                <th className="px-4 py-2 text-right font-medium text-muted-foreground">Min Capacity</th>
                                <th className="px-4 py-2 text-right font-medium text-muted-foreground">Max Capacity</th>
                            </tr>
                        </thead>
                        <tbody className="bg-card divide-y divide-border">
                            {(formData.stockDetails || []).map(detail => (
                                <tr key={detail.godownId}>
                                    <td className="px-4 py-1 text-foreground">{godowns?.find(g => g.id === detail.godownId)?.name}</td>
                                    <td className="px-4 py-1"><Input type="number" value={detail.currentStock} onChange={(e) => handleStockDetailChange(detail.godownId, 'currentStock', Number(e.target.value))} className="text-right"/></td>
                                    <td className="px-4 py-1"><Input type="number" value={detail.minCapacity} onChange={(e) => handleStockDetailChange(detail.godownId, 'minCapacity', Number(e.target.value))} className="text-right"/></td>
                                    <td className="px-4 py-1"><Input type="number" value={detail.maxCapacity} onChange={(e) => handleStockDetailChange(detail.godownId, 'maxCapacity', Number(e.target.value))} className="text-right"/></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex justify-end space-x-2 pt-4 border-t border-border">
                <Button variant="secondary" onClick={onCancel}>Cancel</Button>
                <Button variant="primary" icon={<Save size={18} />} onClick={handleSave}>Save Product</Button>
            </div>

            {/* Modals for creating related entities */}
            {modal === 'brand' && <BrandFormModal isOpen={true} onClose={() => setModal(null)} onSave={(newBrand) => { setBrands(prev => prev ? [...prev, newBrand] : [newBrand]); handleSelectChange('brandId', newBrand.id); setModal(null); }} level={2} />}
            {modal === 'group' && <GroupFormModal isOpen={true} onClose={() => setModal(null)} onSave={(newGroup) => { setGroups(prev => prev ? [...prev, newGroup] : [newGroup]); handleSelectChange('groupId', newGroup.id); setModal(null); }} level={2} />}
            {modal === 'subgroup' && <SubGroupFormModal isOpen={true} onClose={() => setModal(null)} subGroupToEdit={{ parentGroupId: formData.groupId }} onSave={(newSubGroup) => { setSubGroups(prev => prev ? [...prev, newSubGroup] : [newSubGroup]); handleSelectChange('subGroupId', newSubGroup.id); setModal(null); }} level={2} />}
        </div>
    );
};


export const ProductFormModal: React.FC<{
  isOpen: boolean,
  onClose: () => void,
  onSave: (product: Product) => void,
  productToEdit?: Product | null,
  level?: number,
}> = ({ isOpen, onClose, onSave, productToEdit, level=1 }) => {
    const { currentCompany } = useContext(CompanyContext);

    const handleSave = async (productData: Partial<Product>) => {
        if (!currentCompany) return;
        const savedProduct = await api.saveProduct(currentCompany.id, productData);
        onSave(savedProduct);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={productToEdit ? "Edit Product" : "Add New Product"} size="3xl" level={level}>
            <ProductForm onSave={handleSave} onCancel={onClose} productToEdit={productToEdit} />
        </Modal>
    );
};

const ProductMasterPage: React.FC = () => {
    const { currentCompany } = useContext(CompanyContext);
    const { data: products, isLoading, error, setData: setProducts } = useData(api.getProducts, currentCompany?.id);
    const { data: groups } = useData(api.getGroups, currentCompany?.id);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    if (error) return <ErrorDisplay message="Failed to load products." />;

    const getGroupName = (groupId: number) => groups?.find(g => g.id === groupId)?.name || '...';

    const handleAddNew = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleSaveProduct = (savedProduct: Product) => {
        setProducts(prev => {
            if (!prev) return [savedProduct];
            const exists = prev.some(p => p.id === savedProduct.id);
            if (exists) return prev.map(p => p.id === savedProduct.id ? savedProduct : p);
            return [...prev, savedProduct];
        });
    };

    const columns: Column<Product>[] = [
        { header: 'Item Code', accessor: 'id' },
        { header: 'Product Name', accessor: 'name' },
        { header: 'Group', accessor: (item: Product) => getGroupName(item.groupId) },
        { header: 'Sale Price (₹)', accessor: (item: Product) => item.salePrice.toFixed(2) },
        { header: 'Total Stock', accessor: (item) => getTotalStock(item) },
    ];
    
    const rowActions = [
        { label: 'Edit', icon: <Edit size={16}/>, onClick: handleEdit },
        { label: 'Delete', icon: <Trash2 size={16}/>, onClick: (product: Product) => alert(`Deleting ${product.name}`) },
    ];
    
    return (
        <div>
            <DataTable
                title="Product Master"
                columns={columns}
                data={products || []}
                isLoading={isLoading}
                headerActions={<Button onClick={handleAddNew} icon={<Plus size={16}/>}>Add New Product</Button>}
                rowActions={rowActions}
            />
             {isModalOpen && (
                <ProductFormModal 
                    isOpen={isModalOpen} 
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSaveProduct}
                    productToEdit={editingProduct}
                />
            )}
        </div>
    )
};

export default ProductMasterPage;