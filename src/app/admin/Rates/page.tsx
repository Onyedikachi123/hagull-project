"use client"
import React, { useState } from 'react';
import { Circle, CheckCircle } from 'lucide-react';

type OrderStatus = 'Notify' | 'Approve';

interface Order {
  id: string;
  currency: string;
  market_rate: string;
  vendor_rate: string;
  deviation: number;
  vendor_name: string;
  last_update: string;
  status: OrderStatus;
}

const SAMPLE_ORDERS: Order[] = [
  {
    id: "123345",
    currency: "BTC",
    market_rate: "32,450.00",
    vendor_rate: "32,500.00",
    deviation: 0.15,
    vendor_name: "Martinspet",
    last_update: "March 31, 2024",
    status: "Approve"
  },
  {
    id: "123346",
    currency: "ETH",
    market_rate: "1,820.50",
    vendor_rate: "1,825.00",
    deviation: 0.25,
    vendor_name: "Martinspet",
    last_update: "March 31, 2024",
    status: "Approve"
  },
  {
    id: "123347",
    currency: "USDT",
    market_rate: "1.00",
    vendor_rate: "1.02",
    deviation: 2.00,
    vendor_name: "Coinbase",
    last_update: "March 31, 2024",
    status: "Notify"
  },
  {
    id: "123348",
    currency: "SOL",
    market_rate: "124.30",
    vendor_rate: "126.50",
    deviation: 1.77,
    vendor_name: "Binance",
    last_update: "March 31, 2024",
    status: "Notify"
  }
];

// Filter tabs component


const TableHeader = () => (
  <thead>
    <tr className="rounded">
      <th className="pl-6 py-7 text-sm font-normal tracking-wider text-left min-w-fit">
        Currency
      </th>
      <th className="mx-1 py-7 text-sm font-normal tracking-wider text-left min-w-fit">
        Market Rate
      </th>
      <th className="pl-6 py-7 font-normal tracking-wider text-left text-sm">
        Vendor Rate
      </th>
      <th className="pl-6 py-7 font-normal tracking-wider text-left text-sm">
        Deviation
      </th>
      <th className="pl-6 py-7 font-normal tracking-wider text-left text-sm">
        Vendor Name
      </th>
      <th className="pl-5 py-7 font-normal tracking-wider text-left text-sm hidden lg:table-cell">
        Last Update
      </th>
      <th className="px-6 py-7 font-normal tracking-wider text-left text-sm">
        Actions
      </th>
    </tr>
  </thead>
);



const StatusBadge = ({ order }: { order: Order }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const statusStyles = {
    Notify: "text-orange-500",
    Approve: "text-green-500"
  };

  return (
    <div className="flex items-center gap-2">
      <span className={`${statusStyles[order.status]}`}>
        {order.status}
      </span>
     
    </div>
  );
};

const OrderRow = ({ order }: { order: Order }) => (
  <tr className="text-gray-800 hover:bg-gray-50">
    <td className="px-6 py-6 text-sm">{order.currency}</td>
    <td className="px-1 py-6 text-sm">{order.market_rate}</td>
    <td className="px-6 py-6 text-sm">{order.vendor_rate}</td>
    <td className="px-6 py-6 text-sm">{order.deviation}%</td>
    <td className="px-6 py-6 text-sm">{order.vendor_name}</td>
    <td className="px-6 py-6 text-sm hidden lg:table-cell">{order.last_update}</td>
    <td className="px-6 py-6 text-sm">
      <StatusBadge order={order} />
    </td>
  </tr>
);

export default function Rates() {
  return (
    <div className="p-4">
    
      <div className="overflow-x-auto flex">
        <div className="w-3/4">
        <table className="min-w-full divide-y divide-gray-200 bg-white rounded-lg">
          <TableHeader />
          <tbody className="divide-y divide-gray-200">
            {SAMPLE_ORDERS.map((order) => (
              <OrderRow key={order.id} order={order} />
            ))}
          </tbody>
        </table>
        </div>
        <div className="w-1/4 ml-4 bg-white p-4">
        <p className="">Notifications</p>
        <button className="border p-2">Filters</button>


        </div>

      </div>
      <div className="text-[#00353E] font-bold mt-7 text-2xl mb-12">Coin Trends</div>
      <div className="border w-3/4 p-4 rounded-lg bg-white">
      <div className="flex justify-between ">
        <p className="font-bold text-[#00353E]">Bitcoin</p>
        <p className="text-red-500">-0.03%</p>
      </div>
      <div className="flex justify-between mb-4">
        <p className="">BTC</p>
        <p className="">$12345:00</p>
      </div>
      <div className="flex justify-between">
        <p className="font-bold text-[#00353E]">Etherium</p>
        <p className="text-green-500">+0.95%</p>
      </div>
      <div className="flex justify-between mb-4" >
        <p className="">ETH</p>
        <p className="">$347,247:00</p>
      </div>
      <div className="flex justify-between">
        <p className="font-bold text-[#00353E]">TetherUSA</p>
        <p className="text-gren-500">+0.95%</p>
      </div>
      <div className="flex justify-between mb-4">
        <p className="">USDTC</p>
        <p className="">$347,247:00</p>
      </div>
      <div className="flex justify-between">
        <p className="font-bold text-[#00353E]">Solana</p>
        <p className="text-green-500">+0.95%</p>
      </div>
      <div className="flex justify-between">
        <p className="">SOL</p>
        <p className="">$347,247:00</p>
      </div>
      </div>
    </div>
  );
}