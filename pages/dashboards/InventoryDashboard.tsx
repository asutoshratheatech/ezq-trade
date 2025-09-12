
import React, { useContext, useMemo } from 'react';
import InteractiveChart from '../../components/charts/DynamicChart';
import { CompanyContext } from '../../contexts/CompanyContext';
import { getInventoryAnalytics, getProducts, getTotalStock } from '../../data/mockData';
import Card from '../../components/ui/Card';
import { Product } from '../../types';

const InventoryDashboard: React.FC = () => {
    const { currentCompany } = useContext(CompanyContext);
    const inventoryValueData = currentCompany ? getInventoryAnalytics(currentCompany.id) : [];
    const allProducts = currentCompany ? getProducts(currentCompany.id) : [];

    const chartKeys = [
        { name: 'Stock Value', dataKey: 'value', fill: 'hsl(var(--primary))' },
    ];
    
    const sortedProducts = useMemo(() => {
        if (!allProducts) return [];
        return [...allProducts].sort((a, b) => {
            const stockA = getTotalStock(a);
            const stockB = getTotalStock(b);
            return stockB - stockA;
        });
    }, [allProducts]);

    const mostStocked = sortedProducts.slice(0, 5);
    const leastStocked = sortedProducts.slice(-5).reverse();

    const renderStockTable = (title: string, products: Product[]) => (
        <Card title={title}>
            <table className="w-full text-sm">
                <thead>
                    <tr className="border-b border-border">
                        <th className="py-2 text-left font-semibold text-muted-foreground">Product</th>
                        <th className="py-2 text-right font-semibold text-muted-foreground">Total Stock</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product.id} className="border-b border-border last:border-0 hover:bg-accent">
                            <td className="py-2 text-foreground">{product.name}</td>
                            <td className="py-2 text-right font-bold text-foreground">{getTotalStock(product)} {product.unit}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Card>
    );

    return (
        <div className="space-y-6">
            <InteractiveChart
                title="Inventory Value by Group"
                data={inventoryValueData}
                chartKeys={chartKeys}
                xAxisKey="name"
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {renderStockTable("Top 5 Most Stocked Items", mostStocked)}
                {renderStockTable("Top 5 Least Stocked Items", leastStocked)}
            </div>
        </div>
    );
};

export default InventoryDashboard;