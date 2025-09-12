
import React from 'react';
import Card from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';

const mockCashBankData = [
  { id: 1, date: '2025-08-01', particulars: 'Opening Balance', debit: 0, credit: 0, balance: 50000.00 },
  { id: 2, date: '2025-08-05', particulars: 'Cash Sales', debit: 10000.00, credit: 0, balance: 60000.00 },
  { id: 3, date: '2025-08-06', particulars: 'Office Expenses', debit: 0, credit: 5000.00, balance: 55000.00 },
  { id: 4, date: '2025-08-10', particulars: 'Payment to National Hardware', debit: 0, credit: 7500.00, balance: 47500.00 },
];

type CashBankEntry = typeof mockCashBankData[0];

const CashBankBookPage: React.FC = () => {
    const columns: Column<CashBankEntry>[] = [
        { header: 'Date', accessor: 'date' },
        { header: 'Particulars', accessor: 'particulars' },
        { header: 'Receipt (₹)', accessor: (item) => item.debit > 0 ? item.debit.toFixed(2) : '-', className: 'text-right' },
        { header: 'Payment (₹)', accessor: (item) => item.credit > 0 ? item.credit.toFixed(2) : '-', className: 'text-right' },
        { header: 'Balance (₹)', accessor: (item) => item.balance.toFixed(2), className: 'text-right font-medium' },
    ];
    return (
        <Card>
            <DataTable
                title="Cash & Bank Book"
                columns={columns}
                data={mockCashBankData}
            />
        </Card>
    );
};

export default CashBankBookPage;
