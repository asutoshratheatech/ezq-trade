import React, { useContext } from 'react';
import Card from '../../components/ui/Card';
import { DollarSign, ShoppingCart, Users, PackageX } from 'lucide-react';
import InteractiveChart from '../../components/charts/DynamicChart';
import { CompanyContext } from '../../contexts/CompanyContext';
import * as api from '../../services/apiService';
import { Product } from '../../types';
import { Column } from '../../components/ui/DataTable';
import useData from '../../hooks/useData';
import ErrorDisplay from '../../components/ui/ErrorDisplay';
import Loading from '../../components/ui/Loading';

const chartBarKeys = [
    { name: 'Sales', dataKey: 'Sales', fill: 'hsl(var(--primary))' },
    { name: 'Purchases', dataKey: 'Purchases', fill: 'hsl(var(--primary) / 0.5)' }
];

export const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; change?: string; changeType?: 'increase' | 'decrease', iconBgColor?: string }> = ({ title, value, icon, change, changeType, iconBgColor = 'bg-primary/10 text-primary' }) => (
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
  
  const { data: products } = useData(api.getProducts, currentCompany?.id);
  const { data: salesData, isLoading, error } = useData(api.getDashboardSalesData, currentCompany?.id);

  const getLowStockItemsCount = () => {
    if (!products) return 0;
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

  const handleGetDrillDownData = (xAxisValue: string) => {
    if (!currentCompany) return { title: '', data: [], columns: [] };
    
    // This part can also be made async in a real app
    const detailedData = api.getDetailedTransactions(currentCompany.id, xAxisValue);
    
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

      {isLoading && <Card className="flex justify-center items-center h-80"><Loading /></Card>}
      {error && <ErrorDisplay message={error} />}
      {salesData && (
        <InteractiveChart
          title="Sales vs Purchases Overview"
          data={salesData}
          chartKeys={chartBarKeys}
          xAxisKey="name"
          getDrillDownData={handleGetDrillDownData}
        />
      )}
    </div>
  );
};

export default OverviewDashboard;