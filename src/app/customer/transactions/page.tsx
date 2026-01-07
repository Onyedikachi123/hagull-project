"use client";
import React, { useState } from "react";
import { Circle, CheckCircle, Printer } from "lucide-react";
import { Modal } from "@/app/components/Modal";

type OrderStatus = "inProgress" | "Completed";

interface Order {
  id: string; // Added a unique `id` for React keys
  transactionId: string;
  activity: string;
  amount: number;
  status: OrderStatus;
  date: string;
}

const SAMPLE_ORDERS: Order[] = [
  {
    id: "1",
    transactionId: "#123345",
    activity: "Martispet Purchased BTC",
    amount: 20000,
    status: "inProgress",
    date: "March 31, 2024",
  },
  {
    id: "2",
    transactionId: "#123346",
    activity: "Martispet Purchased BTC",
    amount: 20000,
    status: "Completed",
    date: "March 31, 2024",
  },
  {
    id: "3",
    transactionId: "#123347",
    activity: "Martispet Purchased BTC",
    amount: 20000,
    status: "inProgress",
    date: "March 31, 2024",
  },
  {
    id: "4",
    transactionId: "#123348",
    activity: "Martispet Purchased BTC",
    amount: 20000,
    status: "Completed",
    date: "March 31, 2024",
  },
  {
    id: "5",
    transactionId: "#123349",
    activity: "Martispet Purchased BTC",
    amount: 20000,
    status: "inProgress",
    date: "March 31, 2024",
  },
  {
    id: "6",
    transactionId: "#123350",
    activity: "Martispet Purchased BTC",
    amount: 20000,
    status: "Completed",
    date: "March 31, 2024",
  },
  {
    id: "7",
    transactionId: "#123351",
    activity: "Martispet Purchased BTC",
    amount: 20000,
    status: "Completed",
    date: "March 31, 2024",
  },
  {
    id: "8",
    transactionId: "#123352",
    activity: "Martispet Purchased BTC",
    amount: 20000,
    status: "Completed",
    date: "March 31, 2024",
  },
  {
    id: "9",
    transactionId: "#123353",
    activity: "Martispet Purchased BTC",
    amount: 20000,
    status: "Completed",
    date: "March 31, 2024",
  },
  {
    id: "10",
    transactionId: "#123354",
    activity: "Martispet Purchased BTC",
    amount: 20000,
    status: "Completed",
    date: "March 31, 2024",
  },
];

// ---- FILTER TABS ----
const tabs = [
  { label: "All", value: "all" },
  { label: "In Progress", value: "inProgress" },
  { label: "Completed", value: "Completed" },
];

const FilterTabs = ({
  totalOrders,
  activeTab,
  onTabChange,
}: {
  totalOrders: number;
  activeTab: string;
  onTabChange: (tab: string) => void;
}) => (
  <div className="flex flex-wrap gap-2 mb-3">
    {tabs.map((tab) => (
      <button
        key={tab.value}
        onClick={() => onTabChange(tab.value)}
        className={`px-4 py-2 rounded-full border transition-all text-sm ${
          activeTab === tab.value
            ? "bg-[#118331] text-white"
            : "bg-white border-gray-300 text-gray-700 hover:bg-gray-100"
        }`}
      >
        {tab.label}
        {tab.value === "all" && ` (${totalOrders})`}
      </button>
    ))}
  </div>
);

// ---- TABLE HEADER ----
const TableHeader = () => (
  <thead>
    <tr className="rounded bg-[#0197B2]">
      <th className="pl-4 py-4 text-sm font-normal tracking-wider text-left text-white whitespace-nowrap">
        Transaction ID
      </th>
      <th className="px-2 py-4 text-sm font-normal tracking-wider text-left text-white whitespace-nowrap">
        Activity
      </th>
      <th className="pl-4 py-4 text-sm font-normal tracking-wider text-left text-white whitespace-nowrap table-cell">
        Amount
      </th>
      <th className="pl-4 py-4 text-sm font-normal tracking-wider text-left text-white whitespace-nowrap table-cell">
        Status
      </th>
      <th className="px-4 py-4 text-sm font-normal tracking-wider text-left text-white whitespace-nowrap">
        Date
      </th>
    </tr>
  </thead>
);

// ---- ORDER ROWS ----
const OrderRow = ({ order }: { order: Order }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <tr className="text-[#0A0D14] border-b">
        <td className="pl-4 py-4 text-sm whitespace-nowrap">
          {order.transactionId}
        </td>
        <td className="px-2 py-4 text-sm">{order.activity}</td>
        <td className="pl-4 py-4 text-sm table-cell">
          ${order.amount.toLocaleString()}
        </td>
        <td className="pl-4 py-4 text-sm table-cell">
          <StatusBadge
            order={order}
            onViewDetails={() => setIsModalOpen(true)}
          />
        </td>
        <td className="px-4 py-4 text-sm">{order.date}</td>
      </tr>

      {/* Modal outside of table row for better structure */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onRequestClose={() => setIsModalOpen(false)}
          modalHeader={{
            hasHeader: true,
            modalTitle: `Transaction Details - ${order.transactionId}`,
            style: "border-b",
            textStyle: "",
          }}
        >
          <div className="p-6">
            <div>
              <TimelineItem
                title="Transaction Created"
                content={
                  <p className="text-sm">
                    Transaction with ref no {order.transactionId} created.
                  </p>
                }
                isCompleted
                isLast={false}
              />
              <TimelineItem
                title="Payment Secured"
                content={
                  <p className="text-sm">
                    Your money is safely kept until delivery.
                  </p>
                }
                isCompleted
                isLast={false}
              />
              <TimelineItem
                title="Payment Processed"
                content={
                  <p className="text-sm">Processed once confirmed by buyer.</p>
                }
                isCompleted
                isLast={false}
              />
              <TimelineItem
                title="Transaction Completed"
                content={
                  <p className="text-sm">
                    {order.status === "Completed"
                      ? "Payment released."
                      : "Awaiting confirmation."}
                  </p>
                }
                isCompleted={order.status === "Completed"}
                isLast
              />

              <div className="flex justify-end mt-4">
                <button
                  onClick={() => handlePrintInvoice(order)}
                  className="flex items-center gap-2 bg-[#01798E] text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  Print Invoice
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

// ---- STATUS BADGE ----
const StatusBadge = ({
  order,
  onViewDetails,
}: {
  order: Order;
  onViewDetails: () => void;
}) => {
  const statusStyles = {
    inProgress: "text-[#F16D22]",
    Completed: "text-[#22C55E]",
  };

  return (
    <div className="flex items-center gap-2">
      <span className={`${statusStyles[order.status]} text-sm capitalize`}>
        {order.status}
      </span>
      <button
        onClick={onViewDetails}
        className="bg-[#515151] text-xs w-16 text-center rounded-full p-1 text-white hover:bg-[#404040] transition-colors"
      >
        View
      </button>
    </div>
  );
};

// ---- TIMELINE ITEM ----
const TimelineItem = ({
  title,
  content,
  isCompleted,
  isLast,
}: {
  title: string;
  content: React.ReactNode;
  isCompleted: boolean;
  isLast: boolean;
}) => (
  <div className="flex items-start">
    <div className="flex flex-col items-center mr-4">
      {isCompleted ? (
        <CheckCircle className="w-6 h-6 text-white bg-[#50B442] rounded-full" />
      ) : (
        <Circle className="w-6 h-6 text-[#50B442]" />
      )}
      {!isLast && <div className="w-px h-20 bg-[#50B442]" />}
    </div>
    <div className="flex-1 pb-8">
      <h3 className="font-semibold">{title}</h3>
      <div className="text-gray-600 text-sm">{content}</div>
    </div>
  </div>
);

// ---- PRINTABLE INVOICE ----
const handlePrintInvoice = (order: Order) => {
  const printWindow = window.open("", "_blank");
  if (printWindow) {
    printWindow.document.write(`
      <!DOCTYPE html>
      <html><head><title>Invoice</title></head><body>
      <h1>Invoice for ${order.transactionId}</h1>
      <p>Activity: ${order.activity}</p>
      <p>Status: ${order.status}</p>
      <p>Amount: $${order.amount.toLocaleString()}</p>
      <p>Date: ${order.date}</p>
      </body></html>
    `);
    printWindow.document.close();
    printWindow.onload = () => {
      printWindow.print();
    };
  }
};

// ---- TRANSACTIONS PAGE ----
const Transactions = () => {
  const [activeTab, setActiveTab] = useState("all");

  const filteredOrders =
    activeTab === "all"
      ? SAMPLE_ORDERS
      : SAMPLE_ORDERS.filter((order) => order.status === activeTab);

  return (
    <div className="mb-5">
      <FilterTabs
        totalOrders={SAMPLE_ORDERS.length}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full min-w-max divide-y divide-[#E2E4E9]">
          <TableHeader />
          <tbody>
            {filteredOrders.map((order) => (
              <OrderRow key={order.id} order={order} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;
