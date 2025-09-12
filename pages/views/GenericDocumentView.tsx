import React from 'react';
import { Printer } from 'lucide-react';
import Button from '../../components/ui/Button';
import StatementPaper from '../../components/ui/StatementPaper';
import { Company, Customer, Supplier, LineItem, QuotationDocument, TradeDocument, PurchaseDocument } from '../../types';

type Document = QuotationDocument | TradeDocument | PurchaseDocument;

interface GenericDocumentViewProps {
    title: string;
    document: Document | null | undefined;
    party: Customer | Supplier | null | undefined;
    company: Company | null;
}

const GenericDocumentView: React.FC<GenericDocumentViewProps> = ({ title, document, party, company }) => {
    
    if (!document || !party || !company) {
        return (
            <StatementPaper>
                <p className="text-center text-destructive">Document data could not be loaded.</p>
            </StatementPaper>
        );
    }

    const { lineItems, id, date } = document;

    const isPurchase = 'supplierId' in document;
    const isInterState = company.state !== party.state;

    let subTotal = 0;
    let totalCgst = 0;
    let totalSgst = 0;
    let totalIgst = 0;
    let totalCess = 0;

    lineItems.forEach((item: LineItem) => {
        const itemBaseTotal = item.quantity * item.salePrice;
        const itemDiscountAmount = itemBaseTotal * (item.discountPercent / 100);
        const taxableValue = itemBaseTotal - itemDiscountAmount;
        
        subTotal += itemBaseTotal;

        if (isInterState) {
            totalIgst += taxableValue * (item.taxPercent / 100);
        } else {
            totalCgst += taxableValue * (item.taxPercent / 200);
            totalSgst += taxableValue * (item.taxPercent / 200);
        }
        totalCess += taxableValue * (item.cessPercent / 100);
    });
    
    const taxableValue = subTotal - lineItems.reduce((acc, item) => acc + (item.quantity * item.salePrice * (item.discountPercent / 100)), 0);
    const totalTax = totalIgst + totalCgst + totalSgst;
    const grandTotal = taxableValue + totalTax + totalCess;

    const numberToWords = (num: number): string => {
        // Placeholder implementation
        return `Rupees ${num.toFixed(2)} Only`;
    }

    return (
      <>
        <div className="flex justify-end mb-4 print-hidden">
             <Button onClick={() => window.print()} icon={<Printer size={16} />}>Print</Button>
        </div>
        <StatementPaper>
          <div>
            <h2 className="text-center font-bold text-xl mb-4 uppercase">{title}</h2>
            
            <header className="flex justify-between items-start mb-4 border-b border-border pb-4">
                <div className="w-1/2">
                    {/* <img src={company.logoUrl} alt="Company Logo" className="mr-4 h-12"/> */}
                </div>
                <div className="text-right text-xs w-1/2">
                    <p className="font-bold text-lg">{company.name}</p>
                    <p>{company.address}</p>
                    <p className="font-bold">GSTIN: {company.gstin}</p>
                </div>
            </header>

            <section className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div className="border border-border p-2">
                    <p className="font-bold">{isPurchase ? "Supplier" : "Bill To"}:</p>
                    <p className="font-bold">{party.name}</p>
                    <p>{`${party.city}, ${party.state}`}</p>
                    <p>Contact: {party.phone}</p>
                </div>
                <div className="border border-border p-2">
                     <p><span className="font-bold">Doc No.:</span> {id}</p>
                     <p><span className="font-bold">Date:</span> {date}</p>
                </div>
            </section>

            <table className="w-full text-sm mb-4 border-collapse border border-border">
                <thead>
                    <tr className="bg-muted">
                        <th className="p-2 border border-border text-left">Item</th>
                        <th className="p-2 border border-border">HSN</th>
                        <th className="p-2 border border-border text-right">Qty</th>
                        <th className="p-2 border border-border text-right">Price</th>
                        <th className="p-2 border border-border text-right">Amount</th>
                    </tr>
                </thead>
                <tbody className="bg-card">
                    {lineItems.map((item, index) => (
                        <tr key={index} className="hover:bg-accent">
                            <td className="p-2 border border-border">{item.itemName}</td>
                            <td className="p-2 border border-border text-center">-</td>
                            <td className="p-2 border border-border text-right">{item.quantity} {item.unit}</td>
                            <td className="p-2 border border-border text-right">₹{item.salePrice.toFixed(2)}</td>
                            <td className="p-2 border border-border text-right font-bold">₹{item.amount.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            <div className="flex justify-between items-start">
                <div className="text-sm w-3/5">
                    <p className="font-bold mt-4">Amount in Words:</p>
                    <p>{numberToWords(grandTotal)}</p>
                </div>
                <div className="w-2/5 text-sm">
                    <div className="flex justify-between p-1"><span>Sub Total</span> <span>₹{subTotal.toFixed(2)}</span></div>
                     {isInterState ? (
                        <div className="flex justify-between p-1"><span>IGST:</span> <span>+ ₹{totalIgst.toFixed(2)}</span></div>
                    ) : (
                        <>
                        <div className="flex justify-between p-1"><span>CGST:</span> <span>+ ₹{totalCgst.toFixed(2)}</span></div>
                        <div className="flex justify-between p-1"><span>SGST:</span> <span>+ ₹{totalSgst.toFixed(2)}</span></div>
                        </>
                    )}
                    {totalCess > 0 && <div className="flex justify-between p-1"><span>Cess:</span> <span>+ ₹{totalCess.toFixed(2)}</span></div>}
                    <div className="flex justify-between p-2 bg-muted font-bold text-base mt-1"><span>TOTAL</span> <span>₹{grandTotal.toFixed(2)}</span></div>
                </div>
            </div>

            <footer className="mt-8 pt-4 border-t border-border text-xs">
                <div className="text-center">
                    <p className="font-bold mt-16 border-t border-border pt-1">Authorised Signatory</p>
                </div>
            </footer>
        </div>
        </StatementPaper>
      </>
    );
};

export default GenericDocumentView;