import * as db from '../data/mockData';
import { Company, Customer, Supplier, Product, QuotationDocument, TradeDocument, PurchaseDocument } from '../types';

const SIMULATED_DELAY = 300; // ms

function apiCall<T>(data: T): Promise<T> {
    return new Promise(resolve => {
        setTimeout(() => resolve(data), SIMULATED_DELAY);
    });
}

// Company & User
export const getCompanies = () => apiCall(db.getCompanies());
export const updateCompany = (company: Company) => apiCall(db.updateCompany(company));
export const getUsers = () => apiCall(db.getUsers());
export const getUserById = (id: number) => apiCall(db.getUserById(id));

// Customers
export const getCustomers = (companyId: number) => apiCall(db.getCustomers(companyId));
export const getCustomerById = (companyId: number, id: number) => apiCall(db.getCustomerById(companyId, id));
export const saveCustomer = (companyId: number, customer: Omit<Customer, 'id'> | Customer) => {
    if ('id' in customer) {
        return apiCall(db.updateCustomer(companyId, customer));
    }
    return apiCall(db.addCustomer(companyId, customer));
};

// Suppliers
export const getSuppliers = (companyId: number) => apiCall(db.getSuppliers(companyId));
export const getSupplierById = (companyId: number, id: number) => apiCall(db.getSupplierById(companyId, id));
export const saveSupplier = (companyId: number, supplier: Omit<Supplier, 'id'> | Supplier) => {
    if ('id' in supplier) {
        return apiCall(db.updateSupplier(companyId, supplier));
    }
    return apiCall(db.addSupplier(companyId, supplier));
}

// Masters
export const getGodowns = (companyId: number) => apiCall(db.getGodowns(companyId));
export const getBrands = (companyId: number) => apiCall(db.getBrands(companyId));
export const getGroups = (companyId: number) => apiCall(db.getGroups(companyId));
export const getGroupById = (companyId: number, id: number) => apiCall(db.getGroupById(companyId, id));
export const getSubGroups = (companyId: number) => apiCall(db.getSubGroups(companyId));

// Products
export const getProducts = (companyId: number) => apiCall(db.getProducts(companyId));
export const getProductById = (companyId: number, id: string) => apiCall(db.getProductById(companyId, id));
export const saveProduct = (companyId: number, product: Partial<Product>) => {
    if (product.id) {
        return apiCall(db.updateProduct(companyId, product as Product));
    }
    return apiCall(db.addProduct(companyId, product as Omit<Product, 'id'>));
}

// Document Getters
export const getQuotations = (companyId: number) => apiCall(db.getQuotations(companyId));
export const getQuotationById = (companyId: number, id: string) => apiCall(db.getQuotationById(companyId, id));
export const getProformaInvoices = (companyId: number) => apiCall(db.proformaInvoicesDB.getAll(companyId));
export const getProformaInvoiceById = (companyId: number, id: string) => apiCall(db.proformaInvoicesDB.getById(companyId, id));
export const getSalesOrders = (companyId: number) => apiCall(db.salesOrdersDB.getAll(companyId));
export const getSalesOrderById = (companyId: number, id: string) => apiCall(db.salesOrdersDB.getById(companyId, id));
export const getDeliveryNotes = (companyId: number) => apiCall(db.deliveryNotesDB.getAll(companyId));
export const getDeliveryNoteById = (companyId: number, id: string) => apiCall(db.deliveryNotesDB.getById(companyId, id));
export const getSalesInvoices = (companyId: number) => apiCall(db.salesInvoicesDB.getAll(companyId));
export const getSalesInvoiceById = (companyId: number, id: string) => apiCall(db.salesInvoicesDB.getById(companyId, id));
export const getSalesReturns = (companyId: number) => apiCall(db.salesReturnsDB.getAll(companyId));
export const getSalesReturnById = (companyId: number, id: string) => apiCall(db.salesReturnsDB.getById(companyId, id));
export const getPurchaseOrders = (companyId: number) => apiCall(db.purchaseOrdersDB.getAll(companyId));
export const getPurchaseOrderById = (companyId: number, id: string) => apiCall(db.purchaseOrdersDB.getById(companyId, id));
export const getPurchaseInvoices = (companyId: number) => apiCall(db.purchaseInvoicesDB.getAll(companyId));
export const getPurchaseInvoiceById = (companyId: number, id: string) => apiCall(db.purchaseInvoicesDB.getById(companyId, id));
export const getPurchaseReturns = (companyId: number) => apiCall(db.purchaseReturnsDB.getAll(companyId));
export const getPurchaseReturnById = (companyId: number, id: string) => apiCall(db.purchaseReturnsDB.getById(companyId, id));

// Document Savers
export const saveQuotation = (companyId: number, doc: QuotationDocument) => apiCall(db.saveQuotation(companyId, doc));
export const saveProformaInvoice = (companyId: number, doc: TradeDocument) => apiCall(db.proformaInvoicesDB.save(companyId, doc));
export const saveSalesOrder = (companyId: number, doc: TradeDocument) => apiCall(db.salesOrdersDB.save(companyId, doc));
export const saveDeliveryNote = (companyId: number, doc: TradeDocument) => apiCall(db.deliveryNotesDB.save(companyId, doc));
export const saveSalesInvoice = (companyId: number, doc: TradeDocument) => apiCall(db.salesInvoicesDB.save(companyId, doc));
export const saveSalesReturn = (companyId: number, doc: TradeDocument) => apiCall(db.salesReturnsDB.save(companyId, doc));
export const savePurchaseOrder = (companyId: number, doc: PurchaseDocument) => apiCall(db.purchaseOrdersDB.save(companyId, doc));
export const savePurchaseInvoice = (companyId: number, doc: PurchaseDocument) => apiCall(db.purchaseInvoicesDB.save(companyId, doc));
export const savePurchaseReturn = (companyId: number, doc: PurchaseDocument) => apiCall(db.purchaseReturnsDB.save(companyId, doc));


// Ledger
export const getLedgerForCustomer = (companyId: number, customerId: number, fromDate: string, toDate: string) => apiCall(db.getLedgerForCustomer(companyId, customerId, fromDate, toDate));

// Analytics (can be kept sync for now as they derive from other data)
export const getDashboardSalesData = db.getDashboardSalesData;
export const getPerformanceAnalytics = db.getPerformanceAnalytics;
export const getCustomerAnalytics = db.getCustomerAnalytics;
export const getSupplierAnalytics = db.getSupplierAnalytics;
export const getInventoryAnalytics = db.getInventoryAnalytics;
export const getDetailedTransactions = db.getDetailedTransactions;