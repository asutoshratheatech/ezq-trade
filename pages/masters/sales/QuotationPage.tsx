import { createDocumentPage } from '../../documents/createDocumentPage';
import { QuotationStatus, Role, QuotationDocument } from '../../../types';
import * as api from '../../../services/apiService';
import { CheckCircle, Eye, Send, XCircle, Edit } from 'lucide-react';

export default createDocumentPage({
    docType: 'Quotation',
    docTypeSlug: 'quotation',
    pageTitle: 'Manage Quotations',
    partyType: 'customer',
    // FIX: Casted APIs to 'any' to resolve type incompatibility between QuotationDocument and the generic Document type.
    api: {
        getAll: api.getQuotations as any,
        save: api.saveQuotation as any,
        getParties: api.getCustomers,
    },
    getInitialStatus: () => QuotationStatus.DRAFT,
    getDocIdPrefix: () => 'QUOT-',
    getRowActions: (currentUser, navigate, handleEdit, handleStatusChange) => {
        const actions = [
            { label: 'View', icon: <Eye size={16}/>, onClick: (item) => navigate(`/view/quotation/${item.id}`) },
        ];
        if (currentUser?.role === Role.SALES_REP) {
            actions.push({ label: 'Edit', icon: <Edit size={16}/>, onClick: (item) => {
                 if (item.status === QuotationStatus.DRAFT) handleEdit(item);
                 else alert("Cannot edit a quotation that has been submitted.");
            }});
        }
        if (currentUser?.role === Role.INVENTORY_MANAGER) {
            actions.push(
                { label: 'Approve', icon: <CheckCircle size={16}/>, onClick: (item) => {
                     if (item.status === QuotationStatus.PENDING_INVENTORY_APPROVAL) handleStatusChange(item, QuotationStatus.PENDING_ADMIN_APPROVAL);
                }},
                { label: 'Reject', icon: <XCircle size={16}/>, onClick: (item) => {
                     if (item.status === QuotationStatus.PENDING_INVENTORY_APPROVAL) handleStatusChange(item, QuotationStatus.REJECTED);
                }}
             );
        }
        if (currentUser?.role === Role.SUPER_ADMIN) {
             actions.push(
               { label: 'Approve', icon: <CheckCircle size={16}/>, onClick: (item) => {
                    if (item.status === QuotationStatus.PENDING_ADMIN_APPROVAL) handleStatusChange(item, QuotationStatus.APPROVED);
               }},
               { label: 'Reject', icon: <XCircle size={16}/>, onClick: (item) => {
                    if (item.status === QuotationStatus.PENDING_ADMIN_APPROVAL) handleStatusChange(item, QuotationStatus.REJECTED);
               }}
            );
        }
        return actions;
    },
    getModalFooter: (currentUser, editingDoc, handleSave, closeModal) => {
        if (!editingDoc) return null;
        
        // FIX: Cast editingDoc to QuotationDocument to correctly compare status types.
        const isDraft = (editingDoc as QuotationDocument).status === QuotationStatus.DRAFT;
        const canSubmit = isDraft && currentUser?.role === Role.SALES_REP;

        // FIX: Create a correctly typed handleSave function to satisfy onClick handler types.
        const handleSaveTyped = handleSave as (doc: any, status: QuotationStatus) => void;

        return (
            <div className="flex justify-between w-full">
                <span className="text-sm font-semibold p-2 bg-accent text-accent-foreground rounded-md">Status: {editingDoc.status}</span>
                <div>
                    <button onClick={closeModal as () => void} className="px-4 py-2 border rounded-md shadow-sm text-sm font-medium border-input text-secondary-foreground bg-secondary hover:bg-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring">Close</button>
                    {canSubmit && (
                        <>
                            <button onClick={() => handleSaveTyped(editingDoc, QuotationStatus.DRAFT)} className="ml-2 px-4 py-2 border rounded-md shadow-sm text-sm font-medium border-input text-secondary-foreground bg-secondary hover:bg-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring">Save as Draft</button>
                            <button onClick={() => handleSaveTyped(editingDoc, QuotationStatus.PENDING_INVENTORY_APPROVAL)} className="ml-2 inline-flex items-center justify-center px-4 py-2 border rounded-md shadow-sm text-sm font-medium border-transparent text-primary-foreground bg-primary hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring">
                                <Send size={16} className="mr-2" /> Submit for Approval
                            </button>
                        </>
                    )}
                </div>
            </div>
        );
    }
});