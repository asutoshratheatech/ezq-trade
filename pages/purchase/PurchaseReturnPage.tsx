import { createDocumentPage } from '../documents/createDocumentPage';
import { DocumentStatus } from '../../types';
import * as api from '../../services/apiService';

export default createDocumentPage({
    docType: 'Purchase Return',
    docTypeSlug: 'purchase-return',
    pageTitle: 'Purchase Returns',
    partyType: 'supplier',
    api: {
        getAll: api.getPurchaseReturns,
        save: api.savePurchaseReturn,
        getParties: api.getSuppliers,
    },
    getInitialStatus: () => DocumentStatus.DRAFT,
    getDocIdPrefix: () => 'PR-',
});
