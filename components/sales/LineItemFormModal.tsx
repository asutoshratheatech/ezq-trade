import React, { useState, useEffect, useContext } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { LineItem, Product } from '../../types';
import { Save } from 'lucide-react';
import * as api from '../../services/apiService';
import SearchableSelect from '../ui/SearchableSelect';
import { CompanyContext } from '../../contexts/CompanyContext';
import useData from '../../hooks/useData';
import { ProductFormModal } from '../../pages/masters/ProductMasterPage';

interface LineItemFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: LineItem) => void;
  itemToEdit?: LineItem | null;
}

const LineItemForm: React.FC<{
  onSave: (item: Partial<LineItem>) => void;
  onCancel: () => void;
  itemToEdit?: LineItem | null;
}> = ({ onSave, onCancel, itemToEdit }) => {
  const { currentCompany } = useContext(CompanyContext);
  const { data: products, setData: setProducts } = useData(api.getProducts, currentCompany!.id);
  const [formData, setFormData] = useState<Partial<LineItem>>({});
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const initialData = itemToEdit ? itemToEdit : {
      // FIX: Added itemName to the initial data object to prevent type errors.
      id: Date.now(), quantity: 1, discountPercent: 0, cessPercent: 0, unit: 'NOS', itemName: '',
    };
    setFormData(initialData);
    if (products && initialData.itemName) {
      const existingProduct = products.find(p => p.name === initialData.itemName);
      setSelectedProductId(existingProduct?.id || null);
    }
  }, [itemToEdit, products]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    const processedValue = type === 'number' ? Number(value) : value;
    setFormData(prev => ({...prev, [name]: processedValue}));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleProductSelect = async (productId: string | number | null) => {
    setSelectedProductId(productId as string);
    if (productId && currentCompany) {
      const product = await api.getProductById(currentCompany.id, productId as string);
      const group = product ? await api.getGroupById(currentCompany.id, product.groupId) : null;
      if (product) {
        setFormData(prev => ({
          ...prev,
          itemName: product.name,
          salePrice: product.salePrice,
          mrp: product.mrp,
          unit: product.unit,
          taxPercent: group?.gst || 0,
          cessPercent: group?.cess || 0,
          groupId: product.groupId
        }));
      }
    }
  };
  
  const handleAddNewProduct = () => {
    setIsProductModalOpen(true);
  };

  const handleProductSaved = (newProduct: Product) => {
    setProducts(prev => prev ? [...prev, newProduct] : [newProduct]);
    handleProductSelect(newProduct.id);
    setIsProductModalOpen(false);
  };

  const calculateAmounts = () => {
    const quantity = Number(formData.quantity) || 0;
    const price = Number(formData.salePrice) || 0;
    const discountPercent = Number(formData.discountPercent) || 0;
    const baseAmount = quantity * price;
    const discountAmount = baseAmount * (discountPercent / 100);
    const taxableAmount = baseAmount - discountAmount;
    return { taxableAmount, totalAmount: taxableAmount * (1 + (Number(formData.taxPercent) || 0) / 100 + (Number(formData.cessPercent) || 0) / 100), baseAmount, discountAmount };
  };

  const { totalAmount, baseAmount, discountAmount, taxableAmount } = calculateAmounts();

  const validateAndSave = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.itemName?.trim()) newErrors.itemName = "Item name is required.";
    if (Number(formData.quantity) <= 0) newErrors.quantity = "Quantity must be positive.";
    if (Number(formData.salePrice) < 0) newErrors.salePrice = "Sale price cannot be negative.";
    
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      onSave({...formData, amount: totalAmount });
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <SearchableSelect
              label="Item Name"
              options={(products || []).map(p => ({ value: p.id, label: p.name }))}
              value={selectedProductId}
              onChange={handleProductSelect}
              onAddNew={handleAddNewProduct}
              placeholder="Search or add a new product..."
              required error={!!errors.itemName}
            />
             {errors.itemName && <p className="text-destructive text-xs mt-1">{errors.itemName}</p>}
          </div>
          <div>
            <Input name="quantity" label="Quantity" type="number" value={formData.quantity || ''} onChange={handleChange} error={!!errors.quantity} />
            {errors.quantity && <p className="text-destructive text-xs mt-1">{errors.quantity}</p>}
          </div>
          <Input name="unit" label="Unit" value={formData.unit || ''} onChange={handleChange} />
          <div>
            <Input name="salePrice" label="Sale Price (₹)" type="number" value={formData.salePrice || ''} onChange={handleChange} error={!!errors.salePrice} />
             {errors.salePrice && <p className="text-destructive text-xs mt-1">{errors.salePrice}</p>}
          </div>
          <Input name="mrp" label="M.R.P. (₹)" type="number" value={formData.mrp || ''} onChange={handleChange} />
          <Input name="discountPercent" label="Discount (%)" type="number" value={formData.discountPercent || ''} onChange={handleChange} />
          <Input name="taxPercent" label="Tax (%)" type="number" value={formData.taxPercent || ''} onChange={handleChange} />
        </div>
        <div className="md:col-span-1 bg-muted p-4 rounded-lg self-start">
            <h4 className="font-semibold text-foreground border-b border-border pb-2 mb-3">Summary</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex justify-between"><span>Base Amount:</span><span>₹{baseAmount.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Discount:</span><span className="text-destructive">- ₹{discountAmount.toFixed(2)}</span></div>
              <div className="flex justify-between font-medium border-t border-border pt-1 mt-1 text-foreground"><span>Taxable Value:</span><span>₹{taxableAmount.toFixed(2)}</span></div>
              <div className="flex justify-between font-bold text-base border-t border-border pt-2 mt-2 text-foreground"><span>Total Amount:</span><span>₹{totalAmount.toFixed(2)}</span></div>
            </div>
        </div>
      </div>
       <div className="flex justify-end space-x-2 pt-6 mt-6 border-t border-border">
          <Button variant="secondary" onClick={onCancel}>Cancel</Button>
          <Button onClick={validateAndSave} icon={<Save size={18} />}>
            {itemToEdit ? 'Update Item' : 'Add Item'}
          </Button>
      </div>
       {isProductModalOpen && (
            <ProductFormModal
                isOpen={isProductModalOpen}
                onClose={() => setIsProductModalOpen(false)}
                onSave={handleProductSaved}
                level={2}
            />
        )}
    </>
  );
};

const LineItemFormModal: React.FC<LineItemFormModalProps> = ({ isOpen, onClose, onSave, itemToEdit }) => {
    
  const handleSave = (item: Partial<LineItem>) => {
    onSave(item as LineItem);
    onClose();
  }

  return (
    <Modal 
        isOpen={isOpen} 
        onClose={onClose} 
        title={itemToEdit ? "Edit Item" : "Add New Item"} 
        size="3xl"
    >
      <LineItemForm
        onSave={handleSave}
        onCancel={onClose}
        itemToEdit={itemToEdit}
      />
    </Modal>
  );
};

export default LineItemFormModal;