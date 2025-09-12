import React, { useState, useContext, useEffect } from 'react';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { Search } from 'lucide-react';
import DataTable, { Column } from '../../components/ui/DataTable';
import { CompanyContext } from '../../contexts/CompanyContext';
import { getCustomers, getLedgerForCustomer } from '../../data/mockData';
import { Customer } from '../../types';
import SearchableSelect from '../../components/ui/SearchableSelect';

// Define the type for ledger entries
type LedgerEntry = {
    id: number;
    date: string;
    particulars: string;
    vchType: string;
    vchNo: string;
    debit: number;
    credit: number;
    balance: number;
    balType: 'Dr' | 'Cr';
};

const LedgerPage: React.FC = () => {
    const { currentCompany } = useContext(CompanyContext);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);
    const [ledgerData, setLedgerData] = useState<LedgerEntry[]>([]);
    
    // Default date range to the current month
    const today = new Date().toISOString().split('T')[0];
    const firstDayOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0];
    const [fromDate, setFromDate] = useState(firstDayOfMonth);
    const [toDate, setToDate] = useState(today);

    useEffect(() => {
        if (currentCompany) {
            const companyCustomers = getCustomers(currentCompany.id);
            setCustomers(companyCustomers);
            // Reset selection when company changes
            setSelectedCustomerId(null);
            setLedgerData([]);
        }
    }, [currentCompany]);

    const handleSearch = () => {
        if (!currentCompany || !selectedCustomerId) {
            alert("Please select a customer.");
            setLedgerData([]);
            return;
        }
        const data = getLedgerForCustomer(currentCompany.id, selectedCustomerId, fromDate, toDate) as LedgerEntry[];
        setLedgerData(data);
    };

    const totalDebit = ledgerData.reduce((sum, item) => sum + item.debit, 0);
    const totalCredit = ledgerData.reduce((sum, item) => sum + item.credit, 0);
    const closingBalance = ledgerData.length > 0 ? ledgerData[ledgerData.length - 1] : { balance: 0, balType: 'Dr' };
    const selectedCustomerName = customers.find(c => c.id === selectedCustomerId)?.name || '';

    const columns: Column<LedgerEntry>[] = [
        { header: 'Date', accessor: 'date' },
        { header: 'Particulars', accessor: 'particulars' },
        { header: 'Vch Type', accessor: 'vchType' },
        { header: 'Vch No.', accessor: 'vchNo' },
        { 
            header: 'Debit (Dr.)', 
            accessor: (item) => item.debit > 0 ? `₹${item.debit.toFixed(2)}` : '-',
            className: 'text-right'
        },
        { 
            header: 'Credit (Cr.)', 
            accessor: (item) => item.credit > 0 ? `₹${item.credit.toFixed(2)}` : '-',
            className: 'text-right'
        },
        { 
            header: 'Balance', 
            accessor: (item) => `₹${Math.abs(item.balance).toFixed(2)} ${item.balType}`,
            className: 'text-right font-medium'
        },
    ];

    return (
        <div className="space-y-6">
            <Card title="Customer Ledger">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                    <SearchableSelect
                        label="Select Customer"
                        options={customers.map(c => ({ value: c.id, label: c.name }))}
                        value={selectedCustomerId}
                        onChange={(val) => setSelectedCustomerId(val as number | null)}
                        placeholder="Search for a customer..."
                        required
                    />
                    <Input label="From Date" type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} />
                    <Input label="To Date" type="date" value={toDate} onChange={e => setToDate(e.target.value)} />
                    <Button icon={<Search size={16} />} onClick={handleSearch}>Search</Button>
                </div>
            </Card>

            {selectedCustomerId ? (
                <>
                    <DataTable
                        title={`Ledger for: ${selectedCustomerName} (${fromDate} to ${toDate})`}
                        columns={columns}
                        data={ledgerData}
                        exportable={true}
                        exportFilename={`Ledger-${selectedCustomerName}-${today}.csv`}
                    />
                    
                    {ledgerData.length > 0 && (
                        <Card>
                            <div className="grid grid-cols-3 gap-4 text-center">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Total Debit</p>
                                    <p className="text-xl font-semibold text-foreground">₹{totalDebit.toFixed(2)}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Total Credit</p>
                                    <p className="text-xl font-semibold text-foreground">₹{totalCredit.toFixed(2)}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Closing Balance</p>
                                    <p className="text-xl font-bold text-primary">₹{Math.abs(closingBalance.balance).toFixed(2)} {closingBalance.balType}</p>
                                </div>
                            </div>
                        </Card>
                    )}
                </>
            ) : (
                <Card>
                    <p className="text-center text-muted-foreground py-8">Please select a customer to view their ledger.</p>
                </Card>
            )}
        </div>
    );
};

export default LedgerPage;