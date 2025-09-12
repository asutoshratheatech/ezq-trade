import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Eye } from 'lucide-react';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import DataTable, { Column } from '../../components/ui/DataTable';
import SalesDocumentForm from '../../components/sales/SalesDocumentForm';
import { CompanyContext } from '../../contexts/CompanyContext';
import { UserContext } from '../../contexts/UserContext';
import { DocumentStatus, User, TradeDocument, PurchaseDocument } from '../../types';
import useData from '../../hooks/useData';
import ErrorDisplay from '../../components/ui/ErrorDisplay';

type Document = TradeDocument | PurchaseDocument;

interface PageConfig<T extends Document> {
    docType: string;
    docTypeSlug: string;
    pageTitle: string;
    partyType: 'customer' | 'supplier';
    api: {
        getAll: (companyId: number) => Promise<T[]>;
        save: (companyId: number, doc: T) => Promise<T>;
        getParties: (companyId: number) => Promise<any[]>;
    };
    getInitialStatus: (user?: User | null) => any;
    getDocIdPrefix: () => string;
    isCreatable?: (user: User | null) => boolean;
    getRowActions?: (user: User | null, navigate: Function, handleEdit: (item: T) => void, handleStatusChange: (item: T, newStatus: any) => void) => any[];
    getModalFooter?: (user: User | null, editingDoc: T | null, handleSave: Function, closeModal: Function) => React.ReactNode;
}

export function createDocumentPage<T extends Document>(config: PageConfig<T>) {
    const DocumentPageComponent: React.FC = () => {
        const { currentCompany } = useContext(CompanyContext);
        const { currentUser } = useContext(UserContext);
        const navigate = useNavigate();

        const { data: documents, isLoading, error, setData: setDocuments } = useData(config.api.getAll, currentCompany?.id);
        const { data: parties } = useData(config.api.getParties, currentCompany?.id);

        const [isModalOpen, setIsModalOpen] = useState(false);
        const [editingDoc, setEditingDoc] = useState<T | null>(null);

        if (error) return <ErrorDisplay message={`Failed to load ${config.pageTitle}.`} />;

        const handleAddNew = () => {
            if (!parties || parties.length === 0) {
                alert(`Please add a ${config.partyType} first.`);
                return;
            }
            // FIX: Restructured new document creation to ensure type correctness from the start.
            const baseDoc = {
                id: `${config.getDocIdPrefix()}${Date.now()}`,
                date: new Date().toISOString().split('T')[0],
                lineItems: [],
                status: config.getInitialStatus(currentUser),
            };

            const newDoc = config.partyType === 'customer'
                ? { ...baseDoc, customerId: parties[0].id }
                : { ...baseDoc, supplierId: parties[0].id };


            setEditingDoc(newDoc as T);
            setIsModalOpen(true);
        };

        const handleEdit = (doc: T) => {
            setEditingDoc(doc);
            setIsModalOpen(true);
        };

        const handleSave = async (data: Omit<T, 'id'>, newStatus: any) => {
            if (!currentCompany || !editingDoc) return;
            const docToSave = { ...editingDoc, ...data, status: newStatus };
            
            const savedDoc = await config.api.save(currentCompany.id, docToSave);
            
            setDocuments(prevDocs => {
                if (!prevDocs) return [savedDoc];
                const exists = prevDocs.some(d => d.id === savedDoc.id);
                if (exists) return prevDocs.map(d => d.id === savedDoc.id ? savedDoc : d);
                return [...prevDocs, savedDoc];
            });
            setIsModalOpen(false);
            setEditingDoc(null);
        };

        const handleStatusChange = async (doc: T, newStatus: any) => {
            if (!currentCompany) return;
            const updatedDoc = await config.api.save(currentCompany.id, { ...doc, status: newStatus });
            setDocuments(prev => prev!.map(d => d.id === updatedDoc.id ? updatedDoc : d));
        };

        const getPartyName = (id: number) => parties?.find(p => p.id === id)?.name || 'N/A';
        const partyKey = config.partyType === 'customer' ? 'customerId' : 'supplierId';

        const columns: Column<T>[] = [
            { header: 'ID', accessor: 'id' },
            { header: config.partyType, accessor: (item) => getPartyName((item as any)[partyKey]) },
            { header: 'Date', accessor: 'date' },
            { header: 'Status', accessor: 'status' },
        ];
        
        const defaultRowActions = [
            { label: 'View', icon: <Eye size={16}/>, onClick: (item: T) => navigate(`/view/${config.docTypeSlug}/${item.id}`) },
            { label: 'Edit', icon: <Edit size={16}/>, onClick: (item: T) => {
                if (item.status === DocumentStatus.DRAFT) handleEdit(item);
                else alert("Cannot edit a confirmed document.");
            }},
        ];

        const rowActions = config.getRowActions 
            ? config.getRowActions(currentUser, navigate, handleEdit, handleStatusChange) 
            : defaultRowActions;

        const DefaultModalFooter: React.FC = () => {
             if (!editingDoc) return null;
             return (
                <div className="flex justify-end w-full space-x-2">
                    <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                    {editingDoc.status === DocumentStatus.DRAFT && (
                        <>
                            <Button onClick={() => handleSave(editingDoc, DocumentStatus.DRAFT)}>Save as Draft</Button>
                            <Button onClick={() => handleSave(editingDoc, DocumentStatus.CONFIRMED)} variant="primary">Confirm</Button>
                        </>
                    )}
                </div>
            );
        };
        
        const canCreate = config.isCreatable ? config.isCreatable(currentUser) : true;
        
        return (
            <div>
                <DataTable
                    title={config.pageTitle}
                    columns={columns}
                    data={documents || []}
                    isLoading={isLoading || !parties}
                    headerActions={canCreate ? <Button onClick={handleAddNew} icon={<Plus size={16}/>}>Add New</Button> : null}
                    rowActions={rowActions}
                />
                {isModalOpen && editingDoc && (
                     <Modal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        title={`${editingDoc.id.startsWith(config.getDocIdPrefix()) ? "Create" : "Edit"} ${config.docType}`}
                        size="3xl"
                        footer={config.getModalFooter 
                            ? config.getModalFooter(currentUser, editingDoc, handleSave, () => setIsModalOpen(false))
                            : <DefaultModalFooter />}
                     >
                        <SalesDocumentForm 
                            title=""
                            documentType={config.docType}
                            partyType={config.partyType}
                            parties={parties || []}
                            initialData={editingDoc}
                            onSave={(data, status) => handleSave(data, status)}
                            footerActions={<></>}
                        />
                     </Modal>
                )}
            </div>
        );
    };
    return DocumentPageComponent;
}