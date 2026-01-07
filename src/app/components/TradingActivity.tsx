"use client";

import { useState } from "react";

interface TradingActivity {
  id: number;
  activity: string;
  amount: number;
  currency: string;
  status: "Pending" | "Completed" | "Cancelled";
  date: string;
}

const data: TradingActivity[] = [
  {
    id: 1,
    activity: "Cash Withdrawal",
    amount: 0.01709,
    currency: "BTC",
    status: "Pending",
    date: "10:05:46Z",
  },
  {
    id: 2,
    activity: "You placed an order",
    amount: 2.33439,
    currency: "ETH",
    status: "Completed",
    date: "07:52:51Z",
  },
  {
    id: 3,
    activity: "BTC sent",
    amount: 0.84534,
    currency: "BTC",
    status: "Cancelled",
    date: "07:55:31Z",
  },
  {
    id: 4,
    activity: "Cash Withdrawal",
    amount: 4.58944,
    currency: "DASH",
    status: "Completed",
    date: "09:42:10Z",
  },
  {
    id: 5,
    activity: "You placed an order",
    amount: 4.94077,
    currency: "ETH",
    status: "Cancelled",
    date: "13:29:03Z",
  },
];

const TradingActivities = () => {
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly">("daily");

  const getStatusColor = (status: TradingActivity["status"]) => {
    switch (status) {
      case "Completed":
        return "text-[#118331]";
      case "Pending":
        return "text-[#F16D22]";
      case "Cancelled":
        return "text-[#F90404]";
      default:
        return "text-gray-500";
    }
  };

  const formatTime = (timeString: string) => {
    const date = new Date(`1970-01-01T${timeString}`);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const PeriodButton = ({ type }: { type: typeof period }) => (
    <button
      className={`py-2 px-6 rounded-md cursor-pointer text-sm ${
        period === type
          ? "bg-[#00353E] text-white"
          : "text-gray-700 hover:bg-gray-100"
      }`}
      onClick={() => setPeriod(type)}
    >
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </button>
  );

  return (
    <div className="p-2 md:p-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-xl font-bold text-gray-700">Trading Activities</h2>
        <div className="flex gap-2 md:gap-4">
          <PeriodButton type="daily" />
          <PeriodButton type="weekly" />
          <PeriodButton type="monthly" />
        </div>
      </div>

      <div className="space-y-6">
        {data.map((item) => (
          <div
            key={item.id}
            className="flex flex-col md:flex-row md:justify-between md:items-center text-base font-bold text-gray-700 gap-2 md:gap-0"
          >
            <div className="flex-1">
              <p className="font-bold">{item.activity}</p>
              <p className="text-sm font-medium text-gray-500">
                {formatTime(item.date)}
              </p>
            </div>
            <div className="flex-1">
              <p className="font-bold">
                {item.amount} {item.currency}
              </p>
            </div>
            <div className="flex-1 md:text-right">
              <span className={getStatusColor(item.status)}>{item.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TradingActivities;
