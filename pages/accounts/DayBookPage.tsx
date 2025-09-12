
import React from 'react';
import Card from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';

const mockDayBookData = [
    { id: 1, particulars: 'Sales to Alpha Traders', vchType: 'Sales', debit: 5000.00, credit: 0 },
    { id: 2, particulars: 'Purchase from National Hardware', vchType: 'Purchase', debit: 0, credit: 7500.00 },
    { id: 3, particulars: 'Cash received from Beta Solutions', vchType: 'Receipt', debit: 12500.50, credit: 0 },
];
type DayBookEntry = typeof mockDayBookData[0];

const DayBookPage: React.FC = () => {
    const columns: Column<DayBookEntry>[] = [
        { header: 'Particulars', accessor: 'particulars'},
        { header: 'Voucher Type', accessor: 'vchType'},
        { header: 'Debit (₹)', accessor: (item) => item.debit > 0 ? item.debit.toFixed(2) : '-', className: 'text-right' },
        { header: 'Credit (₹)', accessor: (item) => item.credit > 0 ? item.credit.toFixed(2) : '-', className: 'text-right' },
    ];
    return (
        <Card>
            <DataTable
                title={`Day Book for ${new Date().toLocaleDateString()}`}
                columns={columns}
                data={mockDayBookData}
            />
        </Card>
    );
};

export default DayBookPage;
