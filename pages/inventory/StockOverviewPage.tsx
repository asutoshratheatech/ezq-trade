import React, { useState, useEffect, useContext } from 'react';
import Card from '../../components/ui/Card';
import { getProducts, getGodowns } from '../../data/mockData';
import { Product, Godown } from '../../types';
import { CompanyContext } from '../../contexts/CompanyContext';

const StockOverviewPage: React.FC = () => {
    const { currentCompany } = useContext(CompanyContext);
    const [products, setProducts] = useState<Product[]>([]);
    const [godowns, setGodowns] = useState<Godown[]>([]);

    useEffect(() => {
        if (currentCompany) {
            setProducts(getProducts(currentCompany.id));
            setGodowns(getGodowns(currentCompany.id));
        }
    }, [currentCompany]);

    const getStockCell = (product: Product, godownId: number) => {
        const detail = product.stockDetails.find(sd => sd.godownId === godownId);
        if (!detail) return <td className="px-4 py-3 text-center">-</td>;
        
        const { currentStock, minCapacity } = detail;
        const isLowStock = currentStock < minCapacity;

        return (
            <td className={`px-4 py-3 text-center ${isLowStock ? 'bg-destructive-soft text-destructive font-bold' : 'text-foreground'}`}>
                {currentStock}
            </td>
        );
    };

    const getTotalStock = (product: Product) => {
        return product.stockDetails.reduce((sum, detail) => sum + detail.currentStock, 0);
    };

    return (
        <Card title="Inventory Stock Overview">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-border">
                    <thead className="bg-muted">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Product Name</th>
                            {godowns.map(godown => (
                                <th key={godown.id} className="px-4 py-3 text-center text-xs font-medium text-muted-foreground uppercase">{godown.name}</th>
                            ))}
                            <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground uppercase">Total Stock</th>
                        </tr>
                    </thead>
                    <tbody className="bg-card divide-y divide-border">
                        {products.map(product => (
                            <tr key={product.id} className="hover:bg-accent">
                                <td className="px-4 py-3 text-sm text-foreground font-medium">{product.name}</td>
                                {godowns.map(godown => getStockCell(product, godown.id))}
                                <td className="px-4 py-3 text-center text-sm text-foreground font-bold">{getTotalStock(product)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default StockOverviewPage;