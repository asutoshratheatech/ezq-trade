import { createDocumentPage } from '../../documents/createDocumentPage';
import { DocumentStatus } from '../../../types';
import * as api from '../../../services/apiService';

export default createDocumentPage({
    docType: 'Sales Order',
    docTypeSlug: 'sales-order',
    pageTitle: 'Sales Orders',
    partyType: 'customer',
    api: {
        getAll: api.getSalesOrders,
        save: api.saveSalesOrder,
        getParties: api.getCustomers,
    },
    getInitialStatus: () => DocumentStatus.DRAFT,
    getDocIdPrefix: () => 'SO-',
});
