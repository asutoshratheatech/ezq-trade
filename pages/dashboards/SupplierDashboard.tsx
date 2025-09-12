
import React, { useContext } from 'react';
import InteractiveChart from '../../components/charts/DynamicChart';
import { CompanyContext } from '../../contexts/CompanyContext';
import { getSupplierAnalytics, getSuppliers } from '../../data/mockData';
import { StatCard } from './OverviewDashboard';
import { Briefcase, Truck, IndianRupee } from 'lucide-react';

const SupplierDashboard: React.FC = () => {
    const { currentCompany } = useContext(CompanyContext);
    const topSuppliersData = currentCompany ? getSupplierAnalytics(currentCompany.id) : [];
    const totalSuppliers = currentCompany ? getSuppliers(currentCompany.id).length : 0;

    const chartKeys = [
        { name: 'Purchase Value', dataKey: 'value', fill: 'hsl(var(--primary))' },
    ];
    
    const totalPurchases = topSuppliersData.reduce((sum, item) => sum + item.value, 0);
    const avgPurchase = totalSuppliers > 0 ? totalPurchases / totalSuppliers : 0;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard 
                    title="Total Suppliers" 
                    value={totalSuppliers.toString()}
                    icon={<Briefcase />}
                />
                <StatCard 
                    title="Total Purchases (YTD)" 
                    value={`₹${totalPurchases.toLocaleString('en-IN')}`}
                    icon={<IndianRupee />}
                />
                 <StatCard 
                    title="Avg. Purchase Order" 
                    value={`₹${avgPurchase.toLocaleString('en-IN', {minimumFractionDigits: 0, maximumFractionDigits: 0})}`}
                    icon={<Truck />}
                />
            </div>
            <InteractiveChart
                title="Top 5 Suppliers by Purchase Volume"
                data={topSuppliersData}
                chartKeys={chartKeys}
                xAxisKey="name"
            />
        </div>
    );
};

export default SupplierDashboard;