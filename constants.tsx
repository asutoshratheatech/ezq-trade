
import React from 'react';
import {
    LayoutDashboard, ShoppingCart, Users, Briefcase, FileText, Settings, Landmark, ArrowRightLeft, Package
} from 'lucide-react';

export const NAV_LINKS = [
    {
        name: 'Dashboards',
        icon: <LayoutDashboard size={20} />,
        subLinks: [
            { name: 'Overview', path: '/dashboard/overview' },
            { name: 'Performance', path: '/dashboard/performance' },
            { name: 'Customers', path: '/dashboard/customers' },
            { name: 'Suppliers', path: '/dashboard/suppliers' },
            { name: 'Inventory', path: '/dashboard/inventory' },
        ],
    },
    {
        name: 'Sales',
        icon: <ShoppingCart size={20} />,
        subLinks: [
            { name: 'Quotation', path: '/sales/quotation' },
            { name: 'Proforma Invoice', path: '/sales/proforma-invoice' },
            { name: 'Sales Order', path: '/sales/sales-order' },
            { name: 'Delivery Note', path: '/sales/delivery-note' },
            { name: 'Sales Invoice', path: '/sales/sales-invoice' },
            { name: 'Sales Return', path: '/sales/sales-return' },
        ],
    },
    {
        name: 'Purchase',
        icon: <Briefcase size={20} />,
        subLinks: [
            { name: 'Purchase Order', path: '/purchase/purchase-order' },
            { name: 'Purchase Invoice', path: '/purchase/purchase-invoice' },
            { name: 'Purchase Return', path: '/purchase/purchase-return' },
        ],
    },
    {
        name: 'Accounts',
        icon: <Landmark size={20} />,
        subLinks: [
            { name: 'Ledger', path: '/accounts/ledger' },
            { name: 'Credit Due Report', path: '/accounts/credit-due' },
            { name: 'Sales Book', path: '/accounts/sales-book' },
            { name: 'Purchase Book', path: '/accounts/purchase-book' },
            { name: 'Day Book', path: '/accounts/day-book' },
            { name: 'Cash & Bank Book', path: '/accounts/cash-bank-book' },
        ],
    },
    {
        name: 'Inventory',
        icon: <Package size={20} />,
        subLinks: [
            { name: 'Stock Overview', path: '/inventory/stock-overview' },
        ],
    },
    {
        name: 'Masters',
        icon: <FileText size={20} />,
        subLinks: [
            { name: 'Product Master', path: '/masters/product' },
            { name: 'Product Groups', path: '/masters/group' },
            { name: 'Product Sub-Groups', path: '/masters/sub-group' },
            { name: 'Product Brands', path: '/masters/brand' },
            { name: 'Godown Master', path: '/masters/godown' },
        ],
    },
    {
        name: 'Customers',
        icon: <Users size={20} />,
        subLinks: [
            { name: 'Manage Customers', path: '/customers/manage' },
            { name: 'Add Customer', path: '/customers/add' },
        ],
    },
    {
        name: 'Suppliers',
        icon: <ArrowRightLeft size={20} />,
        subLinks: [
            { name: 'Manage Suppliers', path: '/suppliers/manage' },
            { name: 'Add Supplier', path: '/suppliers/add' },
        ],
    },
    {
        name: 'Settings',
        path: '/settings',
        icon: <Settings size={20} />,
    },
];
