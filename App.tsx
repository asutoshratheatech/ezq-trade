import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import OverviewDashboard from './pages/dashboards/OverviewDashboard';
import PerformanceDashboard from './pages/dashboards/PerformanceDashboard';
import CustomerDashboard from './pages/dashboards/CustomerDashboard';
import SupplierDashboard from './pages/dashboards/SupplierDashboard';
import InventoryDashboard from './pages/dashboards/InventoryDashboard';
import QuotationPage from './pages/masters/sales/QuotationPage';
import ProformaInvoicePage from './pages/masters/sales/ProformaInvoicePage';
import SalesOrderPage from './pages/masters/sales/SalesOrderPage';
import DeliveryNotePage from './pages/masters/sales/DeliveryNotePage';
import SalesReturnPage from './pages/masters/sales/SalesReturnPage';
import SalesInvoicePage from './pages/masters/sales/SalesInvoicePage';

import PurchaseOrderPage from './pages/purchase/PurchaseOrderPage';
import PurchaseReturnPage from './pages/purchase/PurchaseReturnPage';
import PurchaseInvoicePage from './pages/purchase/PurchaseInvoicePage';

import AddCustomerPage from './pages/customers/AddCustomerPage';
import ManageCustomerPage from './pages/customers/ManageCustomerPage';
import AddSupplierPage from './pages/suppliers/AddSupplierPage';
import ManageSupplierPage from './pages/suppliers/ManageSupplierPage';

import ProductMasterPage from './pages/masters/ProductMasterPage';
import GroupMasterPage from './pages/masters/GroupMasterPage';
import SubGroupMasterPage from './pages/masters/SubGroupMasterPage';
import BrandMasterPage from './pages/masters/BrandMasterPage';
import GodownMasterPage from './pages/masters/GodownMasterPage';

import LedgerPage from './pages/accounts/LedgerPage';
import CreditDuePage from './pages/accounts/CreditDuePage';
import SalesBookPage from './pages/accounts/SalesBookPage';
import PurchaseBookPage from './pages/accounts/PurchaseBookPage';
import DayBookPage from './pages/accounts/DayBookPage';
import CashBankBookPage from './pages/accounts/CashBankBookPage';

import StockOverviewPage from './pages/inventory/StockOverviewPage';
import SettingsPage from './pages/SettingsPage';
import { CompanyProvider } from './contexts/CompanyContext';
import { UserProvider } from './contexts/UserContext';
import { ThemeProvider } from './contexts/ThemeContext';
import DocumentViewPage from './pages/documents/DocumentViewPage';


const App: React.FC = () => {
    return (
      <ThemeProvider>
        <CompanyProvider>
            <UserProvider>
                <HashRouter>
                    <Routes>
                        <Route path="/" element={<MainLayout />}>
                            <Route index element={<Navigate to="/dashboard/overview" replace />} />
                            
                            {/* Dashboards */}
                            <Route path="dashboard/overview" element={<OverviewDashboard />} />
                            <Route path="dashboard/performance" element={<PerformanceDashboard />} />
                            <Route path="dashboard/customers" element={<CustomerDashboard />} />
                            <Route path="dashboard/suppliers" element={<SupplierDashboard />} />
                            <Route path="dashboard/inventory" element={<InventoryDashboard />} />
                            
                            {/* Sales Routes */}
                            <Route path="sales/quotation" element={<QuotationPage />} />
                            <Route path="sales/proforma-invoice" element={<ProformaInvoicePage />} />
                            <Route path="sales/sales-order" element={<SalesOrderPage />} />
                            <Route path="sales/delivery-note" element={<DeliveryNotePage />} />
                            <Route path="sales/sales-invoice" element={<SalesInvoicePage />} />
                            <Route path="sales/sales-return" element={<SalesReturnPage />} />

                            {/* Purchase Routes */}
                            <Route path="purchase/purchase-order" element={<PurchaseOrderPage />} />
                            <Route path="purchase/purchase-invoice" element={<PurchaseInvoicePage />} />
                            <Route path="purchase/purchase-return" element={<PurchaseReturnPage />} />

                            {/* Consolidated View Route */}
                            <Route path="view/:docType/:id" element={<DocumentViewPage />} />

                            {/* Accounts Routes */}
                            <Route path="accounts/ledger" element={<LedgerPage />} />
                            <Route path="accounts/credit-due" element={<CreditDuePage />} />
                            <Route path="accounts/sales-book" element={<SalesBookPage />} />
                            <Route path="accounts/purchase-book" element={<PurchaseBookPage />} />
                            <Route path="accounts/day-book" element={<DayBookPage />} />
                            <Route path="accounts/cash-bank-book" element={<CashBankBookPage />} />
                            
                            {/* Inventory Routes */}
                            <Route path="inventory/stock-overview" element={<StockOverviewPage />} />

                            {/* Master Routes */}
                            <Route path="masters/product" element={<ProductMasterPage />} />
                            <Route path="masters/group" element={<GroupMasterPage />} />
                            <Route path="masters/sub-group" element={<SubGroupMasterPage />} />
                            <Route path="masters/brand" element={<BrandMasterPage />} />
                            <Route path="masters/godown" element={<GodownMasterPage />} />

                            {/* Customer & Supplier Routes */}
                            <Route path="customers/manage" element={<ManageCustomerPage />} />
                            <Route path="customers/add" element={<AddCustomerPage />} />
                            <Route path="suppliers/manage" element={<ManageSupplierPage />} />
                            <Route path="suppliers/add" element={<AddSupplierPage />} />

                            {/* Settings */}
                            <Route path="settings" element={<SettingsPage />} />

                            {/* Fallback Route */}
                            <Route path="*" element={<Navigate to="/dashboard/overview" replace />} />
                        </Route>
                    </Routes>
                </HashRouter>
            </UserProvider>
        </CompanyProvider>
      </ThemeProvider>
    );
};

export default App;