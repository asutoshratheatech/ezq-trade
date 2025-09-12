import { createDocumentPage } from '../../documents/createDocumentPage';
import { DocumentStatus } from '../../../types';
import * as api from '../../../services/apiService';

export default createDocumentPage({
    docType: 'Proforma Invoice',
    docTypeSlug: 'proforma-invoice',
    pageTitle: 'Proforma Invoices',
    partyType: 'customer',
    api: {
        getAll: api.getProformaInvoices,
        save: api.saveProformaInvoice,
        getParties: api.getCustomers,
    },
    getInitialStatus: () => DocumentStatus.DRAFT,
    getDocIdPrefix: () => 'PINV-',
});
