import {
    Company, User, Role, Customer, Supplier, Product, QuotationDocument, QuotationStatus,
    TradeDocument, PurchaseDocument, DocumentStatus, Brand, Group, SubGroup, Godown
} from '../types';

// Multi-company data store
const DB: {
    companies: Company[],
    users: User[],
    customers: { [companyId: number]: Customer[] },
    suppliers: { [companyId: number]: Supplier[] },
    products: { [companyId: number]: Product[] },
    quotations: { [companyId: number]: QuotationDocument[] },
    brands: { [companyId: number]: Brand[] },
    groups: { [companyId: number]: Group[] },
    subGroups: { [companyId: number]: SubGroup[] },
    godowns: { [companyId: number]: Godown[] },
    // A generic store for other documents
    documents: { [docType: string]: { [companyId: number]: (TradeDocument | PurchaseDocument)[] } }
} = {
    companies: [
        { id: 1, name: 'Eatech', address: 'Plot No. 123, Infocity', state: 'Odisha', gstin: '21ABCDE1234F1Z5' },
        { id: 2, name: 'SHIVAJYOTI CONPRO', address: '456, Industrial Area', state: 'West Bengal', gstin: '19FGHIJ5678K1Z9' },
    ],
    users: [
        { id: 1, name: 'Rakesh', role: Role.SALES_REP },
        { id: 2, name: 'Suresh', role: Role.INVENTORY_MANAGER },
        { id: 3, name: 'Admin User', role: Role.SUPER_ADMIN },
    ],
    customers: {
        1: [
            { id: 101, name: 'Alpha Customer', city: 'Bhubaneswar', state: 'Odisha', phone: '9876543210', balance: 15000, status: 'Active' },
            { id: 102, name: 'Beta Customer', city: 'Kolkata', state: 'West Bengal', phone: '9123456789', balance: -5000, status: 'Active' },
            { id: 103, name: 'Crimson Retail', city: 'Cuttack', state: 'Odisha', phone: '9123456788', balance: 22000, status: 'Active' },
        ],
        2: [
            { id: 201, name: 'Gamma Customer', city: 'Howrah', state: 'West Bengal', phone: '9988776655', balance: 25000, status: 'Active' },
            { id: 202, name: 'Delta Logistics', city: 'Kolkata', state: 'West Bengal', phone: '9988776654', balance: 18000, status: 'Active' },
        ]
    },
    suppliers: {
        1: [
            { id: 101, name: 'National Hardware', city: 'Delhi', state: 'Delhi', phone: '9876543210', balance: 5000.00, status: 'Active' },
            { id: 102, name: 'Pipe Masters Inc.', city: 'Mumbai', state: 'Maharashtra', phone: '9938670035', balance: 0.00, status: 'Active' },
        ],
        2: [
             { id: 201, name: 'Steel Beams Co.', city: 'Kolkata', state: 'West Bengal', phone: '9123456789', balance: -25000.00, status: 'Active' },
             { id: 202, name: 'Cement Distributors', city: 'Asansol', state: 'West Bengal', phone: '9123456788', balance: 10000.00, status: 'Active' },
        ]
    },
    brands: { 1: [{id: 1, name: 'Generic Brand'}, {id: 2, name: 'Premium Brand'}], 2: [{id:1, name: 'Local Brand'}] },
    groups: { 1: [{id: 1, name: 'Hardware', hsn: '7307', gst: 18, cess: 0}, {id: 2, name: 'Cement', hsn: '2523', gst: 28, cess: 0}], 2: [{id:1, name: 'Steel' , hsn: '7204', gst: 18, cess: 0}, {id:2, name: 'Aggregates' , hsn: '2517', gst: 5, cess: 0}] },
    subGroups: { 1: [{id: 1, name: 'Pipes', parentGroupId: 1}, {id: 2, name: 'Fittings', parentGroupId: 1}], 2: [] },
    godowns: { 1: [{id: 1, name: 'Main Godown', location: 'Bhubaneswar'}, {id: 2, name: 'Warehouse B', location: 'Cuttack'}], 2: [{id: 1, name: 'Primary Warehouse', location: 'Howrah'}] },
    products: {
        1: [
            { id: 'PROD-001', name: '1/2" GI Pipe', groupId: 1, brandId: 1, hsn: '7307', unit: 'MTR', salePrice: 150, purchasePrice: 120, mrp: 160, stockDetails: [{ godownId: 1, currentStock: 500, minCapacity: 50, maxCapacity: 1000 }, { godownId: 2, currentStock: 200, minCapacity: 20, maxCapacity: 500 }] },
            { id: 'PROD-002', name: 'ACC Cement', groupId: 2, brandId: 2, hsn: '2523', unit: 'BAG', salePrice: 450, purchasePrice: 420, mrp: 480, stockDetails: [{ godownId: 1, currentStock: 100, minCapacity: 200, maxCapacity: 500 }] },
            { id: 'PROD-004', name: '1" Brass Nipple', groupId: 1, brandId: 2, hsn: '7307', unit: 'PCS', salePrice: 80, purchasePrice: 60, mrp: 90, stockDetails: [{ godownId: 1, currentStock: 1500, minCapacity: 200, maxCapacity: 2000 }] },
        ],
        2: [
            { id: 'PROD-003', name: 'TMT Steel Bar', groupId: 1, brandId: 1, hsn: '7204', unit: 'KG', salePrice: 80, purchasePrice: 70, mrp: 85, stockDetails: [{ godownId: 1, currentStock: 1000, minCapacity: 200, maxCapacity: 5000 }] },
            { id: 'PROD-005', name: 'Stone Chips', groupId: 2, brandId: 1, hsn: '2517', unit: 'CFT', salePrice: 60, purchasePrice: 50, mrp: 65, stockDetails: [{ godownId: 1, currentStock: 800, minCapacity: 100, maxCapacity: 2000 }] },
        ]
    },
    quotations: {
        1: [
            { id: 'QUOT-1672532400000', customerId: 101, date: '2025-07-20', status: QuotationStatus.DRAFT, createdBy: 1, lineItems: [
                { id: 1, itemName: '1/2" GI Pipe', quantity: 10, unit: 'MTR', salePrice: 150, discountPercent: 5, taxPercent: 18, cessPercent: 0, amount: 1681.50, groupId: 1 },
            ]},
            { id: 'QUOT-1672532500000', customerId: 102, date: '2025-07-21', status: QuotationStatus.APPROVED, createdBy: 1, lineItems: []},
        ],
        2: []
    },
    documents: {
        proformaInvoices: { 1: [], 2: [] },
        salesOrders: { 1: [], 2: [] },
        deliveryNotes: { 1: [], 2: [] },
        salesReturns: { 1: [], 2: [] },
        purchaseOrders: { 1: [], 2: [] },
        purchaseReturns: { 1: [], 2: [] },
        salesInvoices: { 1: [], 2: []},
        purchaseInvoices: { 1: [], 2: []},
    }
};

// --- Generic Document DB Handler ---
class DocumentDB<T extends {id: string}> {
    private docType: string;
    constructor(docType: string) {
        this.docType = docType;
    }
    getAll(companyId: number): T[] {
        return (DB.documents[this.docType]?.[companyId] as unknown as T[] | undefined) || [];
    }
    getById(companyId: number, id: string): T | undefined {
        return this.getAll(companyId).find(doc => doc.id === id);
    }
    save(companyId: number, doc: T): T {
        if (!DB.documents[this.docType]) DB.documents[this.docType] = {};
        if (!DB.documents[this.docType][companyId]) DB.documents[this.docType][companyId] = [];

        const docs = DB.documents[this.docType][companyId] as unknown as T[];
        const index = docs.findIndex(d => d.id === doc.id);
        if (index > -1) {
            docs[index] = doc;
        } else {
            docs.push(doc);
        }
        return doc;
    }
}
export const proformaInvoicesDB = new DocumentDB<TradeDocument>('proformaInvoices');
export const salesOrdersDB = new DocumentDB<TradeDocument>('salesOrders');
export const deliveryNotesDB = new DocumentDB<TradeDocument>('deliveryNotes');
export const salesReturnsDB = new DocumentDB<TradeDocument>('salesReturns');
export const purchaseOrdersDB = new DocumentDB<PurchaseDocument>('purchaseOrders');
export const purchaseReturnsDB = new DocumentDB<PurchaseDocument>('purchaseReturns');
export const salesInvoicesDB = new DocumentDB<TradeDocument>('salesInvoices');
export const purchaseInvoicesDB = new DocumentDB<PurchaseDocument>('purchaseInvoices');


// --- Accessor Functions ---
export const getCompanies = (): Company[] => DB.companies;
export const updateCompany = (company: Company): Company => {
    const index = DB.companies.findIndex(c => c.id === company.id);
    if(index > -1) {
        DB.companies[index] = company;
    }
    return company;
}
export const getUsers = (): User[] => DB.users;
export const getUserById = (id: number): User | undefined => DB.users.find(u => u.id === id);

export const getCustomers = (companyId: number): Customer[] => DB.customers[companyId] || [];
export const getCustomerById = (companyId: number, id: number): Customer | undefined => getCustomers(companyId).find(c => c.id === id);
export const addCustomer = (companyId: number, customerData: Omit<Customer, 'id'>): Customer => {
    const newCustomer = { id: Date.now(), ...customerData };
    if (!DB.customers[companyId]) DB.customers[companyId] = [];
    DB.customers[companyId].push(newCustomer);
    return newCustomer;
};
export const updateCustomer = (companyId: number, customer: Customer): Customer => {
    const customers = getCustomers(companyId);
    const index = customers.findIndex(c => c.id === customer.id);
    if (index > -1) {
        customers[index] = customer;
    }
    return customer;
};

export const getSuppliers = (companyId: number): Supplier[] => DB.suppliers[companyId] || [];
export const getSupplierById = (companyId: number, id: number): Supplier | undefined => getSuppliers(companyId).find(s => s.id === id);
export const addSupplier = (companyId: number, supplierData: Omit<Supplier, 'id'>): Supplier => {
    const newSupplier = { id: Date.now(), ...supplierData };
    if (!DB.suppliers[companyId]) DB.suppliers[companyId] = [];
    DB.suppliers[companyId].push(newSupplier);
    return newSupplier;
};
export const updateSupplier = (companyId: number, supplier: Supplier): Supplier => {
    const suppliers = getSuppliers(companyId);
    const index = suppliers.findIndex(s => s.id === supplier.id);
    if (index > -1) {
        suppliers[index] = supplier;
    }
    return supplier;
};

export const getGodowns = (companyId: number): Godown[] => DB.godowns[companyId] || [];
export const addGodown = (companyId: number, godown: Omit<Godown, 'id'>): Godown => {
    const newGodown = { id: Date.now(), ...godown };
    DB.godowns[companyId].push(newGodown);
    return newGodown;
};

export const getBrands = (companyId: number): Brand[] => DB.brands[companyId] || [];
export const addBrand = (companyId: number, name: string): Brand => {
    const newBrand = { id: Date.now(), name };
    DB.brands[companyId].push(newBrand);
    return newBrand;
};

export const getGroups = (companyId: number): Group[] => DB.groups[companyId] || [];
export const getGroupById = (companyId: number, id: number): Group | undefined => getGroups(companyId).find(g => g.id === id);
export const addGroup = (companyId: number, group: Omit<Group, 'id'>): Group => {
    const newGroup = { id: Date.now(), ...group };
    DB.groups[companyId].push(newGroup);
    return newGroup;
};

export const getSubGroups = (companyId: number): SubGroup[] => DB.subGroups[companyId] || [];
export const addSubGroup = (companyId: number, subGroup: Omit<SubGroup, 'id'>): SubGroup => {
    const newSubGroup = { id: Date.now(), ...subGroup };
    DB.subGroups[companyId].push(newSubGroup);
    return newSubGroup;
};

export const getProducts = (companyId: number): Product[] => DB.products[companyId] || [];
export const getProductById = (companyId: number, id: string): Product | undefined => getProducts(companyId).find(p => p.id === id);
export const getTotalStock = (product: Product): number => product.stockDetails.reduce((sum, detail) => sum + detail.currentStock, 0);

export const addProduct = (companyId: number, productData: Omit<Product, 'id'>): Product => {
    const newProduct = { id: `PROD-${Date.now()}`, ...productData };
    DB.products[companyId].push(newProduct);
    return newProduct;
};
export const updateProduct = (companyId: number, product: Product): Product => {
    const products = getProducts(companyId);
    const index = products.findIndex(p => p.id === product.id);
    if (index > -1) {
        products[index] = product;
    }
    return product;
};

export const getQuotations = (companyId: number): QuotationDocument[] => DB.quotations[companyId] || [];
export const getQuotationById = (companyId: number, id: string): QuotationDocument | undefined => getQuotations(companyId).find(q => q.id === id);
export const saveQuotation = (companyId: number, quotation: QuotationDocument): QuotationDocument => {
    const quotations = getQuotations(companyId);
    const index = quotations.findIndex(q => q.id === quotation.id);
    if (index > -1) {
        quotations[index] = quotation;
    } else {
        quotations.push(quotation);
    }
    // FIX: Changed function to return the saved/updated quotation.
    return quotation;
};

const generateLedgerForCustomer = (customerId: number): any[] => {
    const baseBalance = (customerId % 10) * 1250 + 5000;
    const entries = [
        { id: 1, date: '2025-08-01', particulars: 'Opening Balance', vchType: '', vchNo: '', debit: 0, credit: 0, balance: baseBalance, balType: 'Dr' },
        { id: 2, date: '2025-08-05', particulars: 'Sales Invoice', vchType: 'Sale', vchNo: `INV-0${customerId}-1`, debit: 5000.00, credit: 0 },
        { id: 3, date: '2025-08-10', particulars: 'Payment Received', vchType: 'Receipt', vchNo: `RCPT-0${customerId}-1`, debit: 0, credit: 10000.00 },
        { id: 4, date: '2025-08-15', particulars: 'Sales Invoice', vchType: 'Sale', vchNo: `INV-0${customerId}-2`, debit: 7500.00, credit: 0 },
        { id: 5, date: '2025-08-20', particulars: 'Sales Return', vchType: 'Credit Note', vchNo: `CN-0${customerId}-1`, debit: 0, credit: 1500.00 },
        { id: 6, date: '2025-08-25', particulars: 'Payment Received', vchType: 'Receipt', vchNo: `RCPT-0${customerId}-2`, debit: 0, credit: 10000.00 },
    ];
    // Calculate running balance
    let runningBalance = 0;
    return entries.map(entry => {
        if (entry.particulars === 'Opening Balance') {
            runningBalance = entry.balance;
            return entry;
        }
        runningBalance = runningBalance + entry.debit - entry.credit;
        return { ...entry, balance: runningBalance, balType: runningBalance >= 0 ? 'Dr' : 'Cr' };
    });
};

export const getLedgerForCustomer = (companyId: number, customerId: number, fromDate: string, toDate: string): any[] => {
    // For now, ignore dates and companyId, just return generated data for the customer
    if (!customerId) return [];
    return generateLedgerForCustomer(customerId);
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const currentMonth = new Date().getMonth();

const generateMonthlyData = (base: number, variation: number) => {
    return months.slice(0, currentMonth + 1).map(month => ({
        name: month,
        value: Math.floor(base + (Math.random() - 0.4) * variation),
    }));
};

export const getDashboardSalesData = (companyId: number) => {
    const salesBase = companyId === 1 ? 40000 : 60000;
    const purchaseBase = companyId === 1 ? 24000 : 32000;

    return months.slice(0, currentMonth + 1).map(month => ({
        name: month,
        Sales: Math.floor(salesBase + (Math.random() - 0.4) * salesBase),
        Purchases: Math.floor(purchaseBase + (Math.random() - 0.4) * purchaseBase),
    }));
};

export const getPerformanceAnalytics = (companyId: number) => {
    const revenueBase = companyId === 1 ? 80000 : 120000;
    return months.slice(0, currentMonth + 1).map(month => {
        const revenue = Math.floor(revenueBase + (Math.random() - 0.4) * revenueBase);
        const cost = Math.floor(revenue * (0.6 + Math.random() * 0.15));
        const profit = revenue - cost;
        return { name: month, Revenue: revenue, Cost: cost, Profit: profit };
    });
};

export const getCustomerAnalytics = (companyId: number) => {
    const customers = getCustomers(companyId);
    return customers.map(c => ({
        name: c.name,
        value: Math.floor(5000 + Math.random() * 25000)
    })).sort((a,b) => b.value - a.value).slice(0, 5);
};

export const getSupplierAnalytics = (companyId: number) => {
    const suppliers = getSuppliers(companyId);
    return suppliers.map(s => ({
        name: s.name,
        value: Math.floor(8000 + Math.random() * 30000)
    })).sort((a,b) => b.value - a.value).slice(0, 5);
};

export const getInventoryAnalytics = (companyId: number) => {
    const products = getProducts(companyId);
    const groups = getGroups(companyId);
    const analytics: {[key: string]: number} = {};

    products.forEach(p => {
        const groupName = groups.find(g => g.id === p.groupId)?.name || 'Unknown';
        const stockValue = getTotalStock(p) * p.purchasePrice;
        if (!analytics[groupName]) {
            analytics[groupName] = 0;
        }
        analytics[groupName] += stockValue;
    });

    return Object.entries(analytics).map(([name, value]) => ({name, value}));
};

export const getDetailedTransactions = (companyId: number, month: string) => {
    const customers = getCustomers(companyId);
    const products = getProducts(companyId);
    const transactions = [];
    const count = 5 + Math.floor(Math.random() * 10);

    for (let i = 0; i < count; i++) {
        const customer = customers[Math.floor(Math.random() * customers.length)];
        const product = products[Math.floor(Math.random() * products.length)];
        const quantity = 1 + Math.floor(Math.random() * 10);
        const amount = quantity * product.salePrice;
        transactions.push({
            id: `INV-${month.toUpperCase()}-${1000 + i}`,
            Date: `2025-${months.indexOf(month) + 1}-${1 + Math.floor(Math.random() * 28)}`,
            Customer: customer.name,
            Product: product.name,
            Quantity: quantity,
            Amount: amount,
        });
    }
    return transactions;
};