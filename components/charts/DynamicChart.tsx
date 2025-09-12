
import React, { useContext, useState } from 'react';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';
import { ThemeContext } from '../../contexts/ThemeContext';
import Button from '../ui/Button';
import { BarChart2, LineChart as LineChartIcon, AreaChart as AreaChartIcon } from 'lucide-react';
import Modal from '../ui/Modal';
import DataTable, { Column } from '../ui/DataTable';

interface ChartKey {
    dataKey: string;
    fill: string;
    name: string;
    stroke?: string;
}

type ChartType = 'bar' | 'line' | 'area';

interface DrillDownConfig {
    title: string;
    data: any[];
    columns: Column<any>[];
    filterableColumns?: string[];
}

interface InteractiveChartProps {
    data: any[];
    chartKeys: ChartKey[];
    xAxisKey: string;
    title: string;
    getDrillDownData?: (xAxisValue: string) => DrillDownConfig;
}

const InteractiveChart: React.FC<InteractiveChartProps> = ({ data, chartKeys, xAxisKey, title, getDrillDownData }) => {
    const { theme } = useContext(ThemeContext);
    const [chartType, setChartType] = useState<ChartType>('bar');
    const [drillDown, setDrillDown] = useState<DrillDownConfig | null>(null);

    const textColor = theme === 'dark' ? '#f8fafc' : '#020617';

    const handleChartClick = (payload: any) => {
        if (!getDrillDownData || !payload || !payload.activePayload || !payload.activePayload[0]) return;
        
        const xAxisValue = payload.activePayload[0].payload[xAxisKey];
        if (xAxisValue) {
            const drillDownConfig = getDrillDownData(xAxisValue);
            setDrillDown(drillDownConfig);
        }
    };

    const renderChart = () => {
        const commonProps = {
            data,
            onClick: handleChartClick,
        };

        switch(chartType) {
            case 'line':
                return (
                    <LineChart {...commonProps}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2}/>
                        <XAxis dataKey={xAxisKey} tick={{ fill: textColor, fontSize: 12 }} tickLine={{ stroke: textColor }} />
                        <YAxis tick={{ fill: textColor, fontSize: 12 }} tickLine={{ stroke: textColor }} />
                        <Tooltip contentStyle={{ background: "hsl(var(--card))", color: "hsl(var(--card-foreground))", border: "1px solid hsl(var(--border))" }} />
                        <Legend />
                        {chartKeys.map(key => <Line key={key.dataKey} type="monotone" dataKey={key.dataKey} stroke={key.stroke || key.fill} name={key.name} />)}
                    </LineChart>
                );
            case 'area':
                 return (
                    <AreaChart {...commonProps}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2}/>
                        <XAxis dataKey={xAxisKey} tick={{ fill: textColor, fontSize: 12 }} tickLine={{ stroke: textColor }} />
                        <YAxis tick={{ fill: textColor, fontSize: 12 }} tickLine={{ stroke: textColor }} />
                        <Tooltip contentStyle={{ background: "hsl(var(--card))", color: "hsl(var(--card-foreground))", border: "1px solid hsl(var(--border))" }} />
                        <Legend />
                        {chartKeys.map(key => <Area key={key.dataKey} type="monotone" dataKey={key.dataKey} stroke={key.stroke || key.fill} fill={key.fill} fillOpacity={0.6} name={key.name} />)}
                    </AreaChart>
                );
            case 'bar':
            default:
                return (
                    <BarChart {...commonProps}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2}/>
                        <XAxis dataKey={xAxisKey} tick={{ fill: textColor, fontSize: 12 }} tickLine={{ stroke: textColor }} />
                        <YAxis tick={{ fill: textColor, fontSize: 12 }} tickLine={{ stroke: textColor }} />
                        <Tooltip cursor={{fill: 'hsl(var(--primary) / 0.1)'}} contentStyle={{ background: "hsl(var(--card))", color: "hsl(var(--card-foreground))", border: "1px solid hsl(var(--border))"}} />
                        <Legend />
                        {chartKeys.map(key => <Bar key={key.dataKey} dataKey={key.dataKey} fill={key.fill} name={key.name} radius={[4, 4, 0, 0]}/>)}
                    </BarChart>
                );
        }
    }

    return (
        <>
            <Card>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <div className="flex space-x-1 bg-muted p-1 rounded-lg">
                        <Button variant={chartType === 'bar' ? 'primary' : 'secondary'} onClick={() => setChartType('bar')}><BarChart2 size={16}/></Button>
                        <Button variant={chartType === 'line' ? 'primary' : 'secondary'} onClick={() => setChartType('line')}><LineChartIcon size={16}/></Button>
                        <Button variant={chartType === 'area' ? 'primary' : 'secondary'} onClick={() => setChartType('area')}><AreaChartIcon size={16}/></Button>
                    </div>
                </div>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        {renderChart()}
                    </ResponsiveContainer>
                </div>
            </Card>

            {drillDown && (
                <Modal
                    isOpen={!!drillDown}
                    onClose={() => setDrillDown(null)}
                    title={drillDown.title}
                    size="3xl"
                >
                    <DataTable
                        columns={drillDown.columns}
                        data={drillDown.data}
                        filterableColumns={drillDown.filterableColumns}
                    />
                </Modal>
            )}
        </>
    );
};

export default InteractiveChart;
