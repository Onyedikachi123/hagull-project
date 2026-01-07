"use client";
import React, { useState } from "react";
import { Circle, CheckCircle } from "lucide-react";
import { Modal } from "@/app/components/Modal";

type OrderStatus = "Pending" | "Completed";

interface Order {
  id: string;
  userName: string;
  currency: string;
  quantity: number;
  amount: number;
  status: OrderStatus;
  date: string;
}

const SAMPLE_ORDERS: Order[] = [
  {
    id: "123345",
    userName: "Martinspet",
    currency: "BTC",
    quantity: 80,
    amount: 2000,
    status: "Pending",
    date: "March 31, 2024",
  },
  {
    id: "123346",
    userName: "Martinspet",
    currency: "BTC",
    quantity: 80,
    amount: 2000,
    status: "Completed",
    date: "March 31, 2024",
  },
  {
    id: "123347",
    userName: "Martinspet",
    currency: "BTC",
    quantity: 80,
    amount: 2000,
    status: "Pending",
    date: "March 31, 2024",
  },
  {
    id: "123348",
    userName: "Martinspet",
    currency: "BTC",
    quantity: 80,
    amount: 2000,
    status: "Completed",
    date: "March 31, 2024",
  },
];

interface FilterTabsProps {
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
  totalOrders: number;
}

const FilterTabs = ({
  selectedFilter,
  setSelectedFilter,
  totalOrders,
}: FilterTabsProps) => {
  const tabs = ["All", "Pending", "Completed"];

  return (
    <div className="flex flex-wrap gap-2 mb-3">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setSelectedFilter(tab)}
          className={`rounded-full px-4 py-2 text-sm font-medium ${
            selectedFilter === tab
              ? "bg-[#118331] text-white"
              : "bg-white border text-gray-700"
          }`}
        >
          {tab === "All" ? `All (${totalOrders})` : tab}
        </button>
      ))}
    </div>
  );
};

const TableHeader = () => (
  <thead>
    <tr className="bg-[#0197B2]">
      <th className="pl-6 py-4 text-sm font-medium text-left text-white">
        Order ID
      </th>
      <th className="px-4 py-4 text-sm font-medium text-left text-white">
        Username
      </th>
      <th className="px-6 py-4 text-sm font-medium text-left text-white">
        Currency
      </th>
      <th className="px-6 py-4 text-sm font-medium text-left text-white">
        Quantity
      </th>
      <th className="px-6 py-4 text-sm font-medium text-left text-white">
        Amount
      </th>
      <th className="px-6 py-4 text-sm font-medium text-left text-white">
        Status
      </th>
      <th className="px-6 py-4 text-sm font-medium text-left text-white">
        Date
      </th>
    </tr>
  </thead>
);

const StatusBadge = ({ order }: { order: Order }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const statusStyles = {
    Pending: "text-[#F16D22]",
    Completed: "text-[#22C55E]",
  };

  return (
    <div className="flex items-center gap-2">
      <span className={`text-sm font-medium ${statusStyles[order.status]}`}>
        {order.status}
      </span>

      <button
        onClick={() => setIsModalOpen(true)}
        className="bg-[#515151] text-xs px-4 py-2 rounded-full text-white hover:bg-[#404040] transition-colors"
      >
        View
      </button>

      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        modalHeader={{
          hasHeader: true,
          modalTitle: "Order Details",
          style: "border-b",
          textStyle: "",
        }}
      >
        <div className="p-6 space-y-4 text-sm text-gray-700">
          <p>
            <strong>Order ID:</strong> {order.id}
          </p>
          <p>
            <strong>User:</strong> {order.userName}
          </p>
          <p>
            <strong>Currency:</strong> {order.currency}
          </p>
          <p>
            <strong>Quantity:</strong> {order.quantity}
          </p>
          <p>
            <strong>Amount:</strong> ${order.amount}
          </p>
          <p>
            <strong>Status:</strong> {order.status}
          </p>
          <p>
            <strong>Date:</strong> {order.date}
          </p>
        </div>
      </Modal>
    </div>
  );
};

const OrderRow = ({ order }: { order: Order }) => (
  <tr className="hover:bg-gray-50 text-sm text-[#0A0D14]">
    <td className="pl-6 py-4">{order.id}</td>
    <td className="px-4 py-4">{order.userName}</td>
    <td className="px-6 py-4">{order.currency}</td>
    <td className="px-6 py-4">{order.quantity}</td>
    <td className="px-6 py-4">${order.amount}</td>
    <td className="px-6 py-4">
      <StatusBadge order={order} />
    </td>
    <td className="px-6 py-4">{order.date}</td>
  </tr>
);

const Transactions = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const filteredOrders = SAMPLE_ORDERS.filter((order) => {
    if (selectedFilter === "All") return true;
    return order.status === selectedFilter;
  });

  return (
    <div className="">
      <FilterTabs
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
        totalOrders={SAMPLE_ORDERS.length}
      />
      <div className="overflow-x-auto rounded-lg shadow">
        <table className="w-full min-w-full divide-y divide-gray-200 bg-white">
          <TableHeader />
          <tbody className="divide-y divide-gray-200">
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
