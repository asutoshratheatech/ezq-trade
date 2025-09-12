import { createDocumentPage } from '../documents/createDocumentPage';
import { DocumentStatus } from '../../types';
import * as api from '../../services/apiService';

export default createDocumentPage({
    docType: 'Purchase Order',
    docTypeSlug: 'purchase-order',
    pageTitle: 'Purchase Orders',
    partyType: 'supplier',
    api: {
        getAll: api.getPurchaseOrders,
        save: api.savePurchaseOrder,
        getParties: api.getSuppliers,
    },
    getInitialStatus: () => DocumentStatus.DRAFT,
    getDocIdPrefix: () => 'PO-',
});
