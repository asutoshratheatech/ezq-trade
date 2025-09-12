import { createDocumentPage } from '../../documents/createDocumentPage';
import { DocumentStatus } from '../../../types';
import * as api from '../../../services/apiService';

export default createDocumentPage({
    docType: 'Delivery Note',
    docTypeSlug: 'delivery-note',
    pageTitle: 'Delivery Notes',
    partyType: 'customer',
    api: {
        getAll: api.getDeliveryNotes,
        save: api.saveDeliveryNote,
        getParties: api.getCustomers,
    },
    getInitialStatus: () => DocumentStatus.DRAFT,
    getDocIdPrefix: () => 'DN-',
});
