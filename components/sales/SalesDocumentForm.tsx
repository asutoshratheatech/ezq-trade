import React, { useState, useContext, useEffect } from 'react';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { Plus, Trash2, Edit } from 'lucide-react';
import { LineItem, Customer, Supplier, QuotationStatus, DocumentStatus } from '../../types';
import LineItemFormModal from './LineItemFormModal';
import { CompanyContext } from '../../contexts/CompanyContext';
import { getCustomerById, getSupplierById } from '../../data/mockData';
import Textarea from '../ui/Textarea';

interface SalesDocumentFormProps {
  title: string;
  documentType: string;
  partyType?: 'customer' | 'supplier';
  parties: (Customer | Supplier)[];
  initialData: {
      id?: string;
      customerId?: number;
      supplierId?: number;
      date?: string;
      lineItems?: LineItem[];
      status?: QuotationStatus | DocumentStatus;
  };
  onSave: (data: any, newStatus: QuotationStatus | DocumentStatus) => void;
  footerActions: React.ReactNode;
}

const SalesDocumentForm: React.FC<SalesDocumentFormProps> = ({ title, documentType, partyType = 'customer', parties, initialData, onSave, footerActions }) => {
  const [lineItems, setLineItems] = useState<LineItem[]>(initialData.lineItems || []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<LineItem | null>(null);
  
  const initialPartyId = initialData.customerId || initialData.supplierId || (parties.length > 0 ? parties[0].id : null);
  const [selectedPartyId, setSelectedPartyId] = useState<number | null>(initialPartyId);

  const [date, setDate] = useState(initialData.date || new Date().toISOString().split('T')[0]);
  const { currentCompany } = useContext(CompanyContext);
  
  // Update line items if initial data changes (e.g., when switching between edit/create)
  useEffect(() => {
    setLineItems(initialData.lineItems || []);
  }, [initialData.lineItems]);

  const handleAddItem = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEditItem = (item: LineItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };
  
  const handleSaveItem = (item: LineItem) => {
    setLineItems(prev => {
        const existing = prev.find(i => i.id === item.id);
        if (existing) {
            return prev.map(i => i.id === item.id ? item : i);
        }
        return [...prev, item];
    });
    setIsModalOpen(false);
  };
  
  const handleDeleteItem = (id: number) => {
    setLineItems(prev => prev.filter(item => item.id !== id));
  };
  
  const selectedParty = selectedPartyId ? (partyType === 'customer' ? getCustomerById(currentCompany!.id, selectedPartyId) : getSupplierById(currentCompany!.id, selectedPartyId)) : null;
  const isInterState = currentCompany && selectedParty ? currentCompany.state !== selectedParty.state : false;

  let subTotal = 0;
  let totalDiscount = 0;
  let totalCgst = 0;
  let totalSgst = 0;
  let totalIgst = 0;
  let totalCess = 0;

  lineItems.forEach(item => {
      const itemBaseTotal = item.quantity * item.salePrice;
      const itemDiscountAmount = itemBaseTotal * (item.discountPercent / 100);
      const taxableValue = itemBaseTotal - itemDiscountAmount;
      
      subTotal += itemBaseTotal;
      totalDiscount += itemDiscountAmount;

      if (isInterState) {
          totalIgst += taxableValue * (item.taxPercent / 100);
      } else {
          totalCgst += taxableValue * (item.taxPercent / 200);
          totalSgst += taxableValue * (item.taxPercent / 200);
      }
      totalCess += taxableValue * (item.cessPercent / 100);
  });

  const taxableValue = subTotal - totalDiscount;
  const totalTax = totalIgst + totalCgst + totalSgst;
  const grandTotal = taxableValue + totalTax + totalCess;

  const partyLabel = partyType === 'customer' ? 'Customer' : 'Supplier';

  return (
    <>
      <div className="space-y-6">
        <Card title={title}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Input label={`${documentType} No.`} defaultValue={initialData.id || `AUTO-${documentType.substring(0,4).toUpperCase()}`} disabled />
            <Input label="Date" type="date" value={date} onChange={e => setDate(e.target.value)} />
            <Select 
                label={`${partyLabel} Name`}
                options={parties.map(c => ({ value: c.id, label: c.name }))}
                value={selectedPartyId || ''}
                onChange={(e) => setSelectedPartyId(Number(e.target.value))}
            />
            <Input label="Reference No." />
            </div>
        </Card>

        <Card title="Line Items">
            <div className="flex justify-end mb-4">
            <Button onClick={handleAddItem} icon={<Plus size={16} />}>Add Item</Button>
            </div>
            <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
                <thead className="bg-muted">
                <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground uppercase">Item Name</th>
                    <th className="px-4 py-2 text-right text-xs font-medium text-muted-foreground uppercase">Qty</th>
                    <th className="px-4 py-2 text-right text-xs font-medium text-muted-foreground uppercase">Price</th>
                    <th className="px-4 py-2 text-right text-xs font-medium text-muted-foreground uppercase">Discount (%)</th>
                    <th className="px-4 py-2 text-right text-xs font-medium text-muted-foreground uppercase">Tax (%)</th>
                    <th className="px-4 py-2 text-right text-xs font-medium text-muted-foreground uppercase">Amount</th>
                    <th className="px-4 py-2 text-center text-xs font-medium text-muted-foreground uppercase">Actions</th>
                </tr>
                </thead>
                <tbody className="bg-card divide-y divide-border">
                {lineItems.map(item => (
                    <tr key={item.id}>
                    <td className="px-4 py-2 text-sm">{item.itemName}</td>
                    <td className="px-4 py-2 text-right text-sm">{item.quantity} {item.unit}</td>
                    <td className="px-4 py-2 text-right text-sm">₹{item.salePrice.toFixed(2)}</td>
                    <td className="px-4 py-2 text-right text-sm">{item.discountPercent.toFixed(2)}</td>
                    <td className="px-4 py-2 text-right text-sm">{item.taxPercent.toFixed(2)}</td>
                    <td className="px-4 py-2 text-right text-sm font-semibold">₹{item.amount.toFixed(2)}</td>
                    <td className="px-4 py-2 text-center text-sm">
                        <button onClick={() => handleEditItem(item)} className="p-1 text-primary hover:opacity-80" aria-label="Edit item"><Edit size={16} /></button>
                        <button onClick={() => handleDeleteItem(item.id)} className="p-1 text-destructive hover:opacity-80 ml-2" aria-label="Delete item"><Trash2 size={16} /></button>
                    </td>
                    </tr>
                ))}
                {lineItems.length === 0 && (
                    <tr><td colSpan={7} className="text-center py-4 text-muted-foreground">No items added.</td></tr>
                )}
                </tbody>
            </table>
            </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-2" title="Notes">
            <Textarea rows={4} placeholder="Add any notes or terms and conditions here..."></Textarea>
            </Card>
            <Card title="Summary">
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>Sub Total:</span> <span>₹{subTotal.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span>Discount:</span> <span className="text-destructive">- ₹{totalDiscount.toFixed(2)}</span></div>
                    <div className="flex justify-between font-medium border-t border-border pt-1"><span>Taxable Value:</span> <span>₹{taxableValue.toFixed(2)}</span></div>
                    {isInterState ? (
                        <div className="flex justify-between"><span>IGST:</span> <span>+ ₹{totalIgst.toFixed(2)}</span></div>
                    ) : (
                        <>
                        <div className="flex justify-between"><span>CGST:</span> <span>+ ₹{totalCgst.toFixed(2)}</span></div>
                        <div className="flex justify-between"><span>SGST:</span> <span>+ ₹{totalSgst.toFixed(2)}</span></div>
                        </>
                    )}
                    {totalCess > 0 && <div className="flex justify-between"><span>Cess:</span> <span>+ ₹{totalCess.toFixed(2)}</span></div>}
                    <div className="flex justify-between font-bold text-lg border-t border-border pt-2 mt-2"><span>Grand Total:</span> <span>₹{grandTotal.toFixed(2)}</span></div>
                </div>
            </Card>
        </div>
      </div>
       <div className="flex justify-end space-x-4 pt-4 mt-6 border-t border-border">
         {footerActions}
       </div>
      {isModalOpen && (
        <LineItemFormModal 
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSaveItem}
            itemToEdit={editingItem}
        />
      )}
    </>
  );
};

export default SalesDocumentForm;