import { createDocumentPage } from '../../documents/createDocumentPage';
import { DocumentStatus, Role } from '../../../types';
import * as api from '../../../services/apiService';
import { Edit, Eye } from 'lucide-react';

export default createDocumentPage({
    docType: 'Sales Return',
    docTypeSlug: 'sales-return',
    pageTitle: 'Sales Returns',
    partyType: 'customer',
    api: {
        getAll: api.getSalesReturns,
        save: api.saveSalesReturn,
        getParties: api.getCustomers,
    },
    getInitialStatus: () => DocumentStatus.DRAFT,
    getDocIdPrefix: () => 'SR-',
    isCreatable: (currentUser) => currentUser?.role === Role.INVENTORY_MANAGER,
    getRowActions: (currentUser, navigate, handleEdit) => {
        const actions = [
            { label: 'View', icon: <Eye size={16}/>, onClick: (item) => navigate(`/view/sales-return/${item.id}`) },
        ];
        if (currentUser?.role === Role.INVENTORY_MANAGER) {
            actions.push({ label: 'Edit', icon: <Edit size={16}/>, onClick: (item) => {
                 if (item.status === DocumentStatus.DRAFT) handleEdit(item);
                 else alert("Cannot edit a confirmed document.");
            }});
        }
        return actions;
    },
});
