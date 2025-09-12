
import React, { useContext } from 'react';
import InteractiveChart from '../../components/charts/DynamicChart';
import { CompanyContext } from '../../contexts/CompanyContext';
import { getPerformanceAnalytics } from '../../data/mockData';
import { StatCard } from './OverviewDashboard';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

const chartKeys = [
    { name: 'Revenue', dataKey: 'Revenue', fill: 'hsl(var(--primary))' },
    { name: 'Profit', dataKey: 'Profit', fill: 'hsl(var(--success))' },
    { name: 'Cost', dataKey: 'Cost', fill: 'hsl(var(--destructive))' }
];

const PerformanceDashboard: React.FC = () => {
    const { currentCompany } = useContext(CompanyContext);
    const performanceData = currentCompany ? getPerformanceAnalytics(currentCompany.id) : [];

    const totalRevenue = performanceData.reduce((sum, item) => sum + item.Revenue, 0);
    const totalProfit = performanceData.reduce((sum, item) => sum + item.Profit, 0);
    const profitMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard 
                    title="Total Revenue (YTD)" 
                    value={`₹${totalRevenue.toLocaleString('en-IN')}`}
                    icon={<DollarSign />}
                />
                <StatCard 
                    title="Total Profit (YTD)" 
                    value={`₹${totalProfit.toLocaleString('en-IN')}`}
                    icon={<TrendingUp />}
                    iconBgColor="bg-success/10 text-success"
                />
                 <StatCard 
                    title="Profit Margin" 
                    value={`${profitMargin.toFixed(2)}%`}
                    icon={<TrendingDown />}
                    iconBgColor="bg-primary/10 text-primary"
                />
            </div>

            <InteractiveChart
                title="Monthly Performance"
                data={performanceData}
                chartKeys={chartKeys}
                xAxisKey="name"
            />
        </div>
    );
};

export default PerformanceDashboard;