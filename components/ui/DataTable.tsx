import React, { useState, useRef, useEffect, useMemo } from 'react';
import { MoreVertical, Download } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import Input from './Input';
import { exportToCSV } from '../../utils/export';
import Loading from './Loading';

export interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
}

interface Action<T> {
    icon: React.ReactNode;
    label: string;
    onClick: (item: T) => void;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  title?: string;
  headerActions?: React.ReactNode;
  rowActions?: Action<T>[];
  exportable?: boolean;
  exportFilename?: string;
  filterableColumns?: string[];
  isLoading?: boolean;
}

const DataTable = <T extends { id: string | number }>({ columns, data, title, headerActions, rowActions, exportable = false, exportFilename = 'data.csv', filterableColumns, isLoading = false }: DataTableProps<T>) => {
  const [openMenu, setOpenMenu] = useState<number | string | null>(null);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
            setOpenMenu(null);
        }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
        document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  
  const handleFilterChange = (header: string, value: string) => {
    setFilters(prev => ({...prev, [header]: value}));
  };

  const filteredData = useMemo(() => {
    let dataToFilter = [...data];
    const activeFilters = Object.entries(filters).filter(([, value]) => value);

    if (activeFilters.length === 0) return dataToFilter;

    return dataToFilter.filter(item => {
        return activeFilters.every(([header, filterValue]) => {
            const column = columns.find(c => c.header === header);
            if (!column) return true;

            const value = typeof column.accessor === 'function' 
                ? column.accessor(item) 
                : (item as any)[column.accessor];
            
            const stringValue = String(value ?? '').toLowerCase();
            return stringValue.includes(filterValue.toLowerCase());
        });
    });
  }, [data, filters, columns]);


  const handleExport = () => {
      const dataToExport = filteredData.map(item => {
          const row: { [key: string]: any } = {};
          columns.forEach(col => {
              const key = typeof col.accessor === 'string' ? col.accessor : col.header;
              const value = typeof col.accessor === 'function' ? col.accessor(item) : (item as any)[col.accessor];
              row[col.header] = typeof value === 'object' ? JSON.stringify(value) : value;
          });
          return row;
      });
      exportToCSV(dataToExport, exportFilename);
  }

  return (
    <Card>
      <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
        {title && <h3 className="text-lg font-semibold text-foreground flex-grow">{title}</h3>}
        <div className="flex items-center space-x-2">
            {exportable && data.length > 0 && (
                <Button variant="secondary" onClick={handleExport} icon={<Download size={16}/>}>
                    Export
                </Button>
            )}
            {headerActions}
        </div>
      </div>
       {filterableColumns && filterableColumns.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-4 p-4 border border-border rounded-md bg-muted/50">
                {filterableColumns.map(header => (
                    <Input 
                        key={header}
                        label={`Filter by ${header}`}
                        value={filters[header] || ''}
                        onChange={(e) => handleFilterChange(header, e.target.value)}
                        placeholder={`Search ${header}...`}
                    />
                ))}
            </div>
        )}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-muted">
            <tr>
              {columns.map((col, index) => (
                <th key={index} className={`px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider ${col.className}`}>
                  {col.header}
                </th>
              ))}
              {rowActions && <th className="px-6 py-3"></th>}
            </tr>
          </thead>
          <tbody className="bg-card divide-y divide-border relative">
            {isLoading ? (
                <tr>
                    <td colSpan={columns.length + (rowActions ? 1 : 0)} className="text-center py-10">
                        <Loading />
                    </td>
                </tr>
            ) : filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-accent">
                    {columns.map((col, index) => (
                      <td key={index} className={`px-6 py-4 whitespace-nowrap text-sm text-foreground ${col.className}`}>
                        {typeof col.accessor === 'function' ? col.accessor(item) : String((item as any)[col.accessor] ?? '')}
                      </td>
                    ))}
                    {rowActions && (
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium relative">
                        <button onClick={() => setOpenMenu(openMenu === item.id ? null : item.id)} className="p-1 rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground">
                          <MoreVertical size={18} />
                        </button>
                        {openMenu === item.id && (
                           <div ref={menuRef} className="absolute right-0 mt-2 w-48 bg-popover rounded-md shadow-lg z-10 border border-border">
                               <ul>
                                   {rowActions.map((action, i) => (
                                       <li key={i}>
                                           <button 
                                                onClick={() => { action.onClick(item); setOpenMenu(null); }}
                                                className="w-full text-left flex items-center px-4 py-2 text-sm text-popover-foreground hover:bg-accent"
                                           >
                                               {action.icon}
                                               <span className="ml-2">{action.label}</span>
                                           </button>
                                       </li>
                                   ))}
                               </ul>
                           </div>
                        )}
                      </td>
                    )}
                  </tr>
                ))
            ) : (
                <tr>
                    <td colSpan={columns.length + (rowActions ? 1 : 0)} className="text-center py-10 text-muted-foreground">
                        {data.length > 0 ? "No results match your filters." : "No data available."}
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default DataTable;