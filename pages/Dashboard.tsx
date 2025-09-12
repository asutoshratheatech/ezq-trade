
import React, { useContext } from 'react';
import Card from '../components/ui/Card';
import { DollarSign, ShoppingCart, Users, PackageX } from 'lucide-react';
import InteractiveChart from '../components/charts/DynamicChart';
import { CompanyContext } from '../contexts/CompanyContext';
import { getProducts, getDashboardSalesData, getDetailedTransactions } from '../data/mockData';
import { Product } from '../types';
import { Column } from '../components/ui/DataTable';

const chartBarKeys = [
    { name: 'Sales', dataKey: 'Sales', fill: 'hsl(var(--primary))' },
    { name: 'Purchases', dataKey: 'Purchases', fill: 'hsl(var(--primary) / 0.5)' }
];

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; change?: string; changeType?: 'increase' | 'decrease', iconBgColor?: string }> = ({ title, value, icon, change, changeType, iconBgColor = 'bg-primary/10 text-primary' }) => (
    <Card>
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-muted-foreground">{title}</p>
                <p className="text-2xl font-bold text-foreground">{value}</p>
            </div>
            <div className={`p-3 rounded-full ${iconBgColor}`}>
                {icon}
            </div>
        </div>
        {change && (
          <p className={`text-sm mt-2 ${changeType === 'increase' ? 'text-success' : 'text-destructive'}`}>
              {change}
          </p>
        )}
    </Card>
);

const OverviewDashboard: React.FC = () => {
  const { currentCompany } = useContext(CompanyContext);
  
  const getLowStockItemsCount = () => {
    if (!currentCompany) return 0;
    const products = getProducts(currentCompany.id);
    let count = 0;
    products.forEach((product: Product) => {
        const isLow = product.stockDetails.some(detail => detail.currentStock < detail.minCapacity);
        if (isLow) {
            count++;
        }
    });
    return count;
  };
  
  const lowStockCount = getLowStockItemsCount();
  const salesData = currentCompany ? getDashboardSalesData(currentCompany.id) : [];

  const handleGetDrillDownData = (xAxisValue: string) => {
    if (!currentCompany) return { title: '', data: [], columns: [] };
    
    const detailedData = getDetailedTransactions(currentCompany.id, xAxisValue);
    
    const columns: Column<any>[] = [
      { header: 'ID', accessor: 'id' },
      { header: 'Date', accessor: 'Date' },
      { header: 'Customer', accessor: 'Customer' },
      { header: 'Product', accessor: 'Product' },
      { header: 'Quantity', accessor: 'Quantity', className: 'text-right' },
      { header: 'Amount', accessor: (item) => `₹${item.Amount.toFixed(2)}`, className: 'text-right' },
    ];

    return {
      title: `Detailed Sales for ${xAxisValue}`,
      data: detailedData,
      columns: columns,
      filterableColumns: ['Customer', 'Product']
    };
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value="₹1,25,430" icon={<DollarSign />} change="+2.5% this month" changeType="increase" />
        <StatCard title="Total Sales" value="3,450" icon={<ShoppingCart />} change="+5.1% this month" changeType="increase" />
        <StatCard title="Items Below Min Stock" value={lowStockCount.toString()} icon={<PackageX />} iconBgColor="bg-destructive-soft text-destructive" />
        <StatCard title="New Customers" value="82" icon={<Users />} change="-1.2% this month" changeType="decrease" />
      </div>

      <InteractiveChart
        title="Sales vs Purchases Overview"
        data={salesData}
        chartKeys={chartBarKeys}
        xAxisKey="name"
        getDrillDownData={handleGetDrillDownData}
      />
    </div>
  );
};

export default OverviewDashboard;