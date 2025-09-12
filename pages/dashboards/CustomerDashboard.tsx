
import React, { useContext } from 'react';
import InteractiveChart from '../../components/charts/DynamicChart';
import { CompanyContext } from '../../contexts/CompanyContext';
import { getCustomerAnalytics, getCustomers } from '../../data/mockData';
import { StatCard } from './OverviewDashboard';
import { Users, UserPlus, IndianRupee } from 'lucide-react';

const CustomerDashboard: React.FC = () => {
    const { currentCompany } = useContext(CompanyContext);
    const topCustomersData = currentCompany ? getCustomerAnalytics(currentCompany.id) : [];
    const totalCustomers = currentCompany ? getCustomers(currentCompany.id).length : 0;

    const chartKeys = [
        { name: 'Sales Value', dataKey: 'value', fill: 'hsl(var(--primary))' },
    ];
    
    const totalSalesFromTop = topCustomersData.reduce((sum, item) => sum + item.value, 0);
    const avgSale = totalCustomers > 0 ? totalSalesFromTop / totalCustomers : 0;

    return (
        <div className="space-y-6">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard 
                    title="Total Customers" 
                    value={totalCustomers.toString()}
                    icon={<Users />}
                />
                <StatCard 
                    title="New Customers (Month)" 
                    value="12"
                    icon={<UserPlus />}
                />
                 <StatCard 
                    title="Avg. Sale Value" 
                    value={`₹${avgSale.toLocaleString('en-IN', {minimumFractionDigits: 0, maximumFractionDigits: 0})}`}
                    icon={<IndianRupee />}
                />
            </div>
            <InteractiveChart
                title="Top 5 Customers by Sales"
                data={topCustomersData}
                chartKeys={chartKeys}
                xAxisKey="name"
            />
        </div>
    );
};

export default CustomerDashboard;