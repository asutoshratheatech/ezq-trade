
import React from 'react';
import Card from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';

const mockSalesData = [
    { id: 'INV-001', date: '2025-08-01', customer: 'Alpha Traders', amount: 5000.00 },
    { id: 'INV-002', date: '2025-08-03', customer: 'Beta Solutions', amount: 12500.50 },
];
type Sale = typeof mockSalesData[0];

const SalesBookPage: React.FC = () => {
    const columns: Column<Sale>[] = [
        { header: 'Invoice No.', accessor: 'id'},
        { header: 'Date', accessor: 'date'},
        { header: 'Customer', accessor: 'customer'},
        { header: 'Amount (₹)', accessor: (item) => item.amount.toFixed(2), className: 'text-right' },
    ];
    return (
        <Card>
            <DataTable
                title="Sales Book"
                columns={columns}
                data={mockSalesData}
            />
        </Card>
    );
};

export default SalesBookPage;
