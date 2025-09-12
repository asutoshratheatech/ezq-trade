
import React from 'react';
import Card from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';

const mockPurchaseData = [
    { id: 'PINV-001', date: '2025-08-02', supplier: 'National Hardware', amount: 7500.00 },
    { id: 'PINV-002', date: '2025-08-05', supplier: 'Pipe Masters Inc.', amount: 15000.00 },
];
type Purchase = typeof mockPurchaseData[0];

const PurchaseBookPage: React.FC = () => {
    const columns: Column<Purchase>[] = [
        { header: 'Invoice No.', accessor: 'id'},
        { header: 'Date', accessor: 'date'},
        { header: 'Supplier', accessor: 'supplier'},
        { header: 'Amount (₹)', accessor: (item) => item.amount.toFixed(2), className: 'text-right' },
    ];
    return (
        <Card>
            <DataTable
                title="Purchase Book"
                columns={columns}
                data={mockPurchaseData}
            />
        </Card>
    );
};

export default PurchaseBookPage;
