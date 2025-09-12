
import React from 'react';

interface StatementPaperProps {
    children: React.ReactNode;
}

const StatementPaper: React.FC<StatementPaperProps> = ({ children }) => {
    return (
        <div className="bg-background p-4 sm:p-8 print:p-0">
             <div className="bg-card text-card-foreground p-6 sm:p-8 rounded-lg shadow-lg max-w-4xl mx-auto printable-area print:shadow-none print:rounded-none">
                 {children}
             </div>
        </div>
    );
}

export default StatementPaper;