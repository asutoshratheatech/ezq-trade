
import React, { useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Menu, ChevronsUpDown, Sun, Moon } from 'lucide-react';
import { NAV_LINKS } from '../../constants';
import { CompanyContext } from '../../contexts/CompanyContext';
import { UserContext } from '../../contexts/UserContext';
import { ThemeContext } from '../../contexts/ThemeContext';

const getPageTitle = (pathname: string): string => {
  // Exact matches first
  for (const link of NAV_LINKS) {
    if (link.path === pathname) return link.name;
    if (link.subLinks) {
      for (const subLink of link.subLinks) {
        if (subLink.path === pathname) return subLink.name;
      }
    }
  }

  // Handle dynamic view pages
  const viewRouteMapping: { [key: string]: string } = {
    '/sales/quotation/view': 'Quotation',
    '/sales/proforma-invoice/view': 'Proforma Invoice',
    '/sales/sales-order/view': 'Sales Order',
    '/sales/delivery-note/view': 'Delivery Note',
    '/sales/sales-invoice/view': 'Sales Invoice',
    '/sales/sales-return/view': 'Sales Return',
    '/purchase/purchase-order/view': 'Purchase Order',
    '/purchase/purchase-invoice/view': 'Purchase Invoice',
    '/purchase/purchase-return/view': 'Purchase Return',
  };

  for (const path in viewRouteMapping) {
    if (pathname.startsWith(path)) {
      return viewRouteMapping[path];
    }
  }

  if (pathname === '/settings') return 'Settings';
  return 'Dashboard';
};


interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const location = useLocation();
  const title = getPageTitle(location.pathname);
  const { companies, currentCompany, switchCompany } = useContext(CompanyContext);
  const { users, currentUser, switchUser } = useContext(UserContext);
  const { theme, setTheme } = useContext(ThemeContext);

  const handleCompanyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const companyId = parseInt(e.target.value, 10);
    switchCompany(companyId);
  };
  
  const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const userId = parseInt(e.target.value, 10);
    switchUser(userId);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
      <div className="flex items-center">
        <button onClick={onMenuClick} className="text-muted-foreground hover:text-foreground md:hidden mr-4" aria-label="Open sidebar">
          <Menu size={24} />
        </button>
        <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      </div>
      <div className="flex items-center space-x-4">
        {currentUser && (
             <div className="relative">
             <select
               value={currentUser.id}
               onChange={handleUserChange}
               className="appearance-none bg-card border border-border text-foreground font-semibold py-2 pl-3 pr-8 rounded-md leading-tight focus:outline-none focus:bg-secondary focus:border-primary"
             >
               {users.map(user => (
                 <option key={user.id} value={user.id}>
                   {user.name} ({user.role})
                 </option>
               ))}
             </select>
             <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-muted-foreground">
                <ChevronsUpDown size={16} />
             </div>
           </div>
        )}
        {currentCompany && (
           <div className="relative">
             <select
               value={currentCompany.id}
               onChange={handleCompanyChange}
               className="appearance-none bg-card border border-border text-foreground font-semibold py-2 pl-3 pr-8 rounded-md leading-tight focus:outline-none focus:bg-secondary focus:border-primary"
             >
               {companies.map(company => (
                 <option key={company.id} value={company.id}>
                   {company.name}
                 </option>
               ))}
             </select>
             <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-muted-foreground">
                <ChevronsUpDown size={16} />
             </div>
           </div>
        )}
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-accent" aria-label="Toggle theme">
          {theme === 'light' ? <Moon size={20} className="text-muted-foreground" /> : <Sun size={20} className="text-muted-foreground" />}
        </button>
        <button className="p-2 rounded-full hover:bg-accent" aria-label="Notifications">
          <Bell size={20} className="text-muted-foreground" />
        </button>
      </div>
    </header>
  );
};

export default Header;