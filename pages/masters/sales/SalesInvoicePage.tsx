import { createDocumentPage } from '../../documents/createDocumentPage';
import { DocumentStatus } from '../../../types';
import * as api from '../../../services/apiService';

export default createDocumentPage({
    docType: 'Sales Invoice',
    docTypeSlug: 'sales-invoice',
    pageTitle: 'Sales Invoices',
    partyType: 'customer',
    api: {
        getAll: api.getSalesInvoices,
        save: api.saveSalesInvoice,
        getParties: api.getCustomers,
    },
    getInitialStatus: () => DocumentStatus.DRAFT,
    getDocIdPrefix: () => 'INV-',
});
