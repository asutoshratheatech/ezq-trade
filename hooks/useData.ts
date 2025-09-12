import { useState, useEffect, useContext } from 'react';
import { CompanyContext } from '../contexts/CompanyContext';

type ApiFunction<T> = (companyId: number, ...args: any[]) => Promise<T>;

export default function useData<T>(
    apiFunc: ApiFunction<T> | ((companyId: number) => T), 
    ...params: any[]
) {
    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const { currentCompany } = useContext(CompanyContext);

    useEffect(() => {
        const fetchData = async () => {
            if (!currentCompany) {
                // Don't fetch if there's no company, but stop loading.
                setIsLoading(false);
                return;
            };

            setIsLoading(true);
            setError(null);

            try {
                const result = await apiFunc(currentCompany.id, ...params);
                setData(result);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An unknown error occurred.');
                console.error("API call failed:", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [currentCompany?.id, ...params]); // Rerun if company or params change

    return { data, isLoading, error, setData };
}
