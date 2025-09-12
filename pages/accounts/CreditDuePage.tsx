
import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Eye, Mail, Phone, IndianRupee } from 'lucide-react';
import DataTable from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';

const creditDueData = [
  { id: 'CUST-001', name: 'Alpha Traders', contact: '9876543210', city: 'Bhubaneswar', dueAmount: 16000.00 },
  { id: 'CUST-002', name: 'Beta Solutions', contact: '9876543211', city: 'Cuttack', dueAmount: 8500.50 },
  { id: 'CUST-003', name: 'Gamma Enterprises', contact: '9876543212', city: 'Puri', dueAmount: 22300.00 },
  { id: 'CUST-004', name: 'Delta Corp', contact: '9876543213', city: 'Rourkela', dueAmount: 5200.75 },
  { id: 'CUST-005', name: 'Epsilon Services', contact: '9876543214', city: 'Bhubaneswar', dueAmount: 11250.00 },
];

type CreditDueItem = typeof creditDueData[0];

const CreditDuePage: React.FC = () => {
  const totalDue = creditDueData.reduce((acc, customer) => acc + customer.dueAmount, 0);

  const columns: Column<CreditDueItem>[] = [
    { header: 'Customer Name', accessor: 'name' },
    { header: 'Contact No.', accessor: 'contact' },
    { header: 'City', accessor: 'city' },
    { 
      header: 'Due Amount', 
      accessor: (item) => `₹${item.dueAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      className: 'text-right font-semibold text-destructive' 
    },
  ];

  const rowActions = [
      { label: 'View Details', icon: <Eye size={16}/>, onClick: (item: CreditDueItem) => alert(`Viewing ${item.name}`) },
      { label: 'Send Reminder', icon: <Mail size={16}/>, onClick: (item: CreditDueItem) => alert(`Sending reminder to ${item.name}`) },
      { label: 'Call Customer', icon: <Phone size={16}/>, onClick: (item: CreditDueItem) => alert(`Calling ${item.name}`) },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center justify-between">
            <div>
                <p className="text-lg font-medium text-muted-foreground">Total Outstanding Due</p>
                <p className="text-3xl font-bold text-destructive">₹{totalDue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            </div>
            <div className="p-4 bg-destructive/10 rounded-full text-destructive">
                <IndianRupee size={32} />
            </div>
        </div>
      </Card>

      <DataTable
        title="Customers with Outstanding Credit"
        columns={columns}
        data={creditDueData.sort((a, b) => b.dueAmount - a.dueAmount)}
        rowActions={rowActions}
      />
    </div>
  );
};

export default CreditDuePage;