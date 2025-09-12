
export enum Role {
    SALES_REP = 'Sales Rep',
    INVENTORY_MANAGER = 'Inventory Manager',
    SUPER_ADMIN = 'Super Admin',
}

export enum GstType {
    REGISTERED = 'Registered',
    UNREGISTERED = 'Unregistered',
    COMPOSITION = 'Composition',
    CONSUMER = 'Consumer',
}

export enum DocumentType {
    QUOTATION = 'Quotation',
    PROFORMA_INVOICE = 'Proforma Invoice',
    SALES_INVOICE = 'Sales Invoice',
    SALES_ORDER = 'Sales Order',
    DELIVERY_NOTE = 'Delivery Note',
    SALES_RETURN = 'Sales Return',
    PURCHASE_ORDER = 'Purchase Order',
    PURCHASE_INVOICE = 'Purchase Invoice',
    PURCHASE_RETURN = 'Purchase Return',
}

export enum QuotationStatus {
    DRAFT = 'Draft',
    PENDING_INVENTORY_APPROVAL = 'Pending Inventory Approval',
    PENDING_ADMIN_APPROVAL = 'Pending Admin Approval',
    APPROVED = 'Approved',
    REJECTED = 'Rejected',
    CONVERTED_TO_SO = 'Converted to Sales Order',
}

export enum DocumentStatus {
    DRAFT = 'Draft',
    CONFIRMED = 'Confirmed',
    CANCELLED = 'Cancelled',
}

export interface Company {
    id: number;
    name: string;
    address: string;
    state: string;
    gstin: string;
}

export interface User {
    id: number;
    name: string;
    role: Role;
}

interface Party {
    id: number;
    name: string;
    city: string;
    state: string;
    phone: string;
    balance: number;
    status: 'Active' | 'Inactive';
}

export interface Customer extends Party {}
export interface Supplier extends Party {}

export interface Godown {
    id: number;
    name: string;
    location: string;
}

export interface StockDetail {
    godownId: number;
    currentStock: number;
    minCapacity: number;
    maxCapacity: number;
}

export interface Product {
    id: string;
    name: string;
    groupId: number;
    subGroupId?: number;
    brandId: number;
    hsn: string;
    unit: string;
    salePrice: number;
    purchasePrice: number;
    mrp: number;
    stockDetails: StockDetail[];
}

export interface LineItem {
    id: number;
    itemName: string;
    quantity: number;
    unit: string;
    salePrice: number;
    mrp?: number;
    discountPercent: number;
    taxPercent: number;
    cessPercent: number;
    amount: number;
    description?: string;
    groupId?: number;
}

interface BaseDocument {
    id: string;
    date: string;
    lineItems: LineItem[];
}

export interface QuotationDocument extends BaseDocument {
    customerId: number;
    status: QuotationStatus;
    createdBy: number;
}

export interface TradeDocument extends BaseDocument {
    customerId: number;
    status: DocumentStatus;
}

export interface PurchaseDocument extends BaseDocument {
    supplierId: number;
    status: DocumentStatus;
}

export interface Brand {
    id: number;
    name: string;
}

export interface Group {
    id: number;
    name: string;
    hsn: string;
    gst: number;
    cess: number;
}

export interface SubGroup {
    id: number;
    name: string;
    parentGroupId: number;
}
