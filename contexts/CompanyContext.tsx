
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { Company } from '../types';
import { getCompanies } from '../data/mockData';

interface CompanyContextType {
  companies: Company[];
  currentCompany: Company | null;
  switchCompany: (companyId: number) => void;
  updateCurrentCompany: (updatedCompany: Company) => void;
}

export const CompanyContext = createContext<CompanyContextType>({
  companies: [],
  currentCompany: null,
  switchCompany: () => {},
  updateCurrentCompany: () => {},
});

interface CompanyProviderProps {
  children: ReactNode;
}

export const CompanyProvider: React.FC<CompanyProviderProps> = ({ children }) => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [currentCompany, setCurrentCompany] = useState<Company | null>(null);

  useEffect(() => {
    const loadedCompanies = getCompanies();
    setCompanies(loadedCompanies);
    if (loadedCompanies.length > 0) {
      const lastCompanyId = localStorage.getItem('lastCompanyId');
      const companyToSelect = lastCompanyId 
        ? loadedCompanies.find(c => c.id === parseInt(lastCompanyId, 10)) 
        : loadedCompanies[0];
      setCurrentCompany(companyToSelect || loadedCompanies[0]);
    }
  }, []);

  const switchCompany = (companyId: number) => {
    const newCompany = companies.find(c => c.id === companyId);
    if (newCompany) {
      setCurrentCompany(newCompany);
      localStorage.setItem('lastCompanyId', String(companyId));
    }
  };

  const updateCurrentCompany = (updatedCompany: Company) => {
    // Update the list of companies
    setCompanies(prev => prev.map(c => c.id === updatedCompany.id ? updatedCompany : c));
    // Update the current company state
    setCurrentCompany(updatedCompany);
  }

  return (
    <CompanyContext.Provider value={{ companies, currentCompany, switchCompany, updateCurrentCompany }}>
      {children}
    </CompanyContext.Provider>
  );
};
