"use client"
import React, { useState } from 'react';
import Modal from '@/components/Modal';
import { Circle, CheckCircle ,Printer} from 'lucide-react';

type OrderStatus = 'inProgress' | 'Completed';

interface Order {
  transactionId: string;
  activity: string;
  amount: number;
  status: OrderStatus;
  date: string;
}

const SAMPLE_ORDERS: Order[] = [
  {
    transactionId: "#123345",
    activity: "Martispet Purchased BTC",
    amount: 20000,
    status: "inProgress",
    date: "march 31,2024"
  },
  {
    transactionId: "#123346",
    activity: "Martispet Purchased BTC",
    amount:20000,
    status: "Completed",
    date: "march 31,2024"
  },
  {
    transactionId: "#123347",
    activity: "Martispet Purchased BTC",
    amount:20000,
    status: "inProgress",
    date: "march 31,2024"
  },
  {
    transactionId: "#123348",
    activity: "Martispet Purchased BTC",
    amount:20000,
    status: "Completed",
    date: "march 31,2024"
  },
  {
    transactionId: "#123349",
    activity: "Martispet Purchased BTC",
    amount:20000,
    status: "inProgress",
    date: "march 31,2024"
  },
  {
    transactionId: "#123350",
    activity: "Martispet Purchased BTC",
    amount:20000,
    status: "Completed",
    date: "march 31,2024"
  },
  
];

// Filter tabs component
const FilterTabs = ({ totalOrders }: { totalOrders: number }) => (
  <div className="flex gap-4 p-4">
    <p className="bg-[#118331] rounded-full p-2">All({totalOrders})</p>
    <p className="bg-white rounded-full p-2">in Progress</p>
    <p className="bg-white rounded-full p-2">Completed</p>
  </div>
);

const TableHeader = () => (
  <thead>
    <tr className="rounded bg-[#0197B2]">
      <th className="pl-6 py-7 text-sm font-normal tracking-wider text-left text-white min-w-fit">
        Transaction ID.
      </th>
      <th className="mx-1 py-7 text-sm font-normal tracking-wider text-left text-white min-w-fit">
        Activity
      </th>
      <th className="pl-6 py-7 font-normal tracking-wider text-left text-white text-sm">
        Amount
      </th>
      <th className="pl-5 py-7 font-normal tracking-wider text-left text-white text-sm hidden lg:table-cell">
        Status
      </th>
      <th className="px-6 py-7 font-normal tracking-wider text-left text-white text-sm">
        Date
      </th>
    </tr>
  </thead>
);

const PrintableInvoice = ({ order }: { order: Order }) => {
  const invoiceHTML = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Invoice - ${order.transactionId}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            padding: 2rem;
            max-width: 800px;
            margin: 0 auto;
          }
          .invoice-header {
            text-align: center;
            margin-bottom: 2rem;
            padding-bottom: 1rem;
            border-bottom: 2px solid #eee;
          }
          .company-details {
            margin-bottom: 2rem;
          }
          .invoice-details {
            margin-bottom: 2rem;
            display: flex;
            justify-content: space-between;
          }
          .transaction-details {
            margin-bottom: 2rem;
            border: 1px solid #eee;
            padding: 1rem;
          }
          .amount {
            font-size: 1.5rem;
            font-weight: bold;
            text-align: right;
            margin-top: 1rem;
          }
          .footer {
            margin-top: 2rem;
            text-align: center;
            color: #666;
            font-size: 0.875rem;
          }
          @media print {
            body { print-color-adjust: exact; }
          }
        </style>
      </head>
      <body>
        <div class="invoice-header">
          <h1>INVOICE</h1>
        </div>
        
       

        <div class="invoice-details">
          <div>
            <h3>Invoice Details</h3>
            <p>Transaction ID: ${order.transactionId}</p>
            <p>Date: ${order.date}</p>
            <p>Status: ${order.status}</p>
          </div>
        </div>

        <div class="transaction-details">
          <h3>Transaction Information</h3>
          <p>${order.activity}</p>
          <div class="amount">
            <p>Total Amount: $${order.amount.toLocaleString()}</p>
          </div>
        </div>

        <div class="footer">
          <p>Thank you for your business!</p>
          
        </div>
      </body>
    </html>
  `;

  return invoiceHTML;
};

const TimelineItem = ({ 
  title, 
  content, 
  isCompleted, 
  isLast 
}: { 
  title: string;
  content: React.ReactNode;
  isCompleted: boolean;
  isLast: boolean;
}) => (
  <div className="flex items-start">
    <div className="flex flex-col items-center mr-4">
      {isCompleted ? (
        <CheckCircle className="w-6 h-6 rounded-full text-white bg-[#50B442]" />
      ) : (
        <Circle className="w-6 h-6 text-[#50B442]" />
      )}
      {!isLast && <div className="w-px h-20 bg-[#50B442] " />}
    </div>
    <div className="flex-1 pb-8">
      <h3 className="font-medium text-gray-900">{title}</h3>
      <div className="mt-1 text-gray-600">{content}</div>
    </div>
  </div>
);

const StatusBadge = ({ order }: { order: Order }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const statusStyles = {
    inProgress: "text-[#F16D22]",
    Completed: "text-[#22C55E]"
  };

  const handlePrintInvoice = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const invoiceContent = PrintableInvoice({ order });
      printWindow.document.write(invoiceContent);
      printWindow.document.close();
      // Wait for content to load before printing
      printWindow.onload = () => {
        printWindow.print();
      };
    }
  };

  const isCompleted = order.status === 'Completed';

  return (
    <div className="flex items-center gap-2">
      <span className={`${statusStyles[order.status]}`}>
        {order.status}
      </span>
      <button 
        onClick={() => setIsModalOpen(true)}
        className="bg-[#515151] text-xs w-20 text-center rounded-full p-2 text-white hover:bg-[#404040] transition-colors"
      >
        View
      </button>
      
      <Modal 
        open={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={`Transaction Details - ${order.transactionId} In Progress`}
      >
        <div className="p-6">
         
          
          <div className="space-y-2">
            <TimelineItem
              title="Transaction Created"
              content={
                <div className="space-y-1">
                  <p className="text-sm">Transaction with ref no {order.transactionId} has been created in our system</p>
                 
                </div>
              }
              isCompleted={true}
              isLast={false}
            />
            
            <TimelineItem
              title="Payment Secured"
              content={
                <div className="space-y-1">
       <p> Your money is safely kept until buyer gets his order</p>


                  {/* <p className="text-sm">{order.activity}</p>
                  <p className="text-sm font-medium">Amount: ${order.amount.toLocaleString()}</p> */}
                </div>
              }
              isCompleted={true}
              isLast={false}
            />

            <TimelineItem
              title="Payment Processed"
              content={
                <div className="space-y-1">
                  <p className="text-sm">Payment is processed when you and buyer confirm order</p>
                  {/* <p className={`text-sm text-white ${statusStyles[order.status]}`}>
                    Status: {order.status}
                  </p> */}
                </div>
              }
              isCompleted={true}
               isLast={false}
            />

            <TimelineItem
              title="Transaction Completed"
              content={
                <div className="space-y-1">
                  <p className="text-sm">
                    {isCompleted 
                      ? "Payment is sent to your account"
                      : "Awaiting completion"}
                  </p>
                </div>
              }
              isCompleted={isCompleted}
              isLast={true}
            />

<div className="flex justify-end mb-4">
            <button
              onClick={handlePrintInvoice}
              className="flex items-center gap-2 bg-[#01798E] text-white px-4 py-2 rounded-lg  transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print Invoice
            </button>
          </div>
          </div>
        </div>
      </Modal>
    </div>
  
  
  );
};

const OrderRow = ({ order }: { order: Order }) => (
  <tr className="text-[#0A0D14] px-6">
    <td className="px-6 py-6 text-sm">{order.transactionId}</td>
    <td className="px-1 py-6 text-sm">{order.activity}</td>
    <td className="px-6 py-6 text-sm">{order.amount}</td>
    <td className="px-6 py-6 text-sm">
      <StatusBadge order={order} />
    </td>
    <td className="px-6 py-6 text-sm">{order.date}</td>
  </tr>
);

const Transactions = () => {
  return (
    <div>
      <FilterTabs totalOrders={SAMPLE_ORDERS.length} />
      <div>
        <table className="flex-col w-full min-w-full divide-y divide-[#E2E4E9] bg-white rounded-lg">
          <TableHeader />
          <tbody className="divide-y divide-[#E2E4E9]">
            {SAMPLE_ORDERS.map((order) => (
              <OrderRow key={order.transactionId} order={order} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;