import React, { useContext, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import * as api from '../../services/apiService';
import GenericDocumentView from '../views/GenericDocumentView';
import { CompanyContext } from '../../contexts/CompanyContext';
import Card from '../../components/ui/Card';
import useData from '../../hooks/useData';
import ErrorDisplay from '../../components/ui/ErrorDisplay';
import Loading from '../../components/ui/Loading';
import StatementPaper from '../../components/ui/StatementPaper';

const docTypeConfig = {
    'quotation': { title: 'Quotation', getDoc: api.getQuotationById, getParty: api.getCustomerById },
    'proforma-invoice': { title: 'Proforma Invoice', getDoc: api.getProformaInvoiceById, getParty: api.getCustomerById },
    'sales-order': { title: 'Sales Order', getDoc: api.getSalesOrderById, getParty: api.getCustomerById },
    'delivery-note': { title: 'Delivery Note', getDoc: api.getDeliveryNoteById, getParty: api.getCustomerById },
    'sales-invoice': { title: 'Sales Invoice', getDoc: api.getSalesInvoiceById, getParty: api.getCustomerById },
    'sales-return': { title: 'Sales Return', getDoc: api.getSalesReturnById, getParty: api.getCustomerById },
    'purchase-order': { title: 'Purchase Order', getDoc: api.getPurchaseOrderById, getParty: api.getSupplierById },
    'purchase-invoice': { title: 'Purchase Invoice', getDoc: api.getPurchaseInvoiceById, getParty: api.getSupplierById },
    'purchase-return': { title: 'Purchase Return', getDoc: api.getPurchaseReturnById, getParty: api.getSupplierById },
};

const DocumentViewPage: React.FC = () => {
    const { docType, id } = useParams<{ docType: string; id: string }>();
    const { currentCompany } = useContext(CompanyContext);

    const config = docType ? docTypeConfig[docType as keyof typeof docTypeConfig] : null;

    // Memoize the API functions to prevent re-fetching on re-renders
    const getDocFunction = useMemo(() => config ? config.getDoc : () => Promise.resolve(null), [config]);
    
    const { data: document, isLoading: isLoadingDoc, error: docError } = useData(getDocFunction, id);
    
    const partyId = document ? ('customerId' in document ? document.customerId : document.supplierId) : null;
    const getPartyFunction = useMemo(() => partyId && config ? config.getParty : () => Promise.resolve(null), [partyId, config]);

    const { data: party, isLoading: isLoadingParty, error: partyError } = useData(getPartyFunction, partyId);

    if (!docType || !id || !config) {
        return <Card title="Error"><p>Invalid document type specified.</p></Card>;
    }
    
    if (!currentCompany) {
         return <Card title="Error"><p>No company selected.</p></Card>;
    }

    const isLoading = isLoadingDoc || isLoadingParty;
    const error = docError || partyError;

    if (isLoading) {
        return <StatementPaper><Loading /></StatementPaper>;
    }

    if (error) {
         return <StatementPaper><ErrorDisplay message={error} /></StatementPaper>;
    }

    return (
        <GenericDocumentView 
            title={config.title}
            document={document}
            party={party}
            company={currentCompany}
        />
    );
};

export default DocumentViewPage;