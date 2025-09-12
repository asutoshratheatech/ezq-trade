import { createDocumentPage } from '../documents/createDocumentPage';
import { DocumentStatus } from '../../types';
import * as api from '../../services/apiService';

export default createDocumentPage({
    docType: 'Purchase Invoice',
    docTypeSlug: 'purchase-invoice',
    pageTitle: 'Purchase Invoices',
    partyType: 'supplier',
    api: {
        getAll: api.getPurchaseInvoices,
        save: api.savePurchaseInvoice,
        getParties: api.getSuppliers,
    },
    getInitialStatus: () => DocumentStatus.DRAFT,
    getDocIdPrefix: () => 'PI-',
});
