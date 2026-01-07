"use client";
import React from 'react';


interface activity {
  user: string;
  activitys: number;
  withdrawal: number;
  transaction: number;
  quantityOftransaction: string;
}

const SAMPLE_activityS: activity[] = [
  {
    user: "Sat, March 31, 2024",
    activitys: 80,
    transaction: 20000,
    quantityOftransaction: "5 transactions",
    withdrawal: 10
  },
  {
    user: "Mon, March 31, 2024",
    activitys: 50,
    transaction: 2000,
    quantityOftransaction: "14 transactions",
    withdrawal: 10
  },
  {
    user: "Mon, March 31, 2024",
    activitys: 90,
    transaction: 20000,
    quantityOftransaction: "1 transactions",
    withdrawal: 0
  },
  {
    user: "Sun, March 31, 2024",
    activitys: 50,
    transaction: 2000,
    quantityOftransaction: "14 transactions",
    withdrawal: 0
  },
  {
    user: "Sun, March 31, 2024",
    activitys: 50,
    transaction: 2000,
    quantityOftransaction: "14 transactions",
    withdrawal: 10
  },
];

const TableHeader = () => (
  <thead>
    <tr>
      <th className="pl-6 py-7 text-sm font-normal tracking-wider text-left min-w-fit">user</th>
      <th className="mx-1 py-7 text-sm font-normal tracking-wider text-left min-w-fit">Activitys</th>
      <th className="pl-6 py-7 font-normal tracking-wider text-left text-sm">Transactions</th>
      <th className="pl-6 py-7 font-normal tracking-wider text-left text-sm">Withdrawal</th>
    </tr>
  </thead>
);

const activityRow = ({ activity }: { activity: activity }) => (
  <tr className="text-[#0A0D14] hover:bg-gray-50">
    <td className="px-6 py-6 text-sm">{activity.user}</td>
    <td className="px-1 py-6 text-sm">{activity.activitys}</td>
    <td className="flex flex-col py-6 items-center">
      <span className="px-6 text-sm">${activity.transaction}</span>
      <span className="px-6 text-sm">{activity.quantityOftransaction}</span>
    </td>
    <td className="px-6 py-6 text-sm">
      {activity.withdrawal === 0 ? '-' : activity.withdrawal}
    </td>
  </tr>
);

const DailyPerfomance = () => {
  return (
    <div>
      
      <div>
      <h1 className="text-2xl font-bold text-[#0A0D14] px-6 pb-6">Daily perfomance history</h1>
      <hr />
        <table className="flex-col w-full min-w-full divide-y divide-[#E2E4E9] bg-white rounded-lg ">
          <TableHeader />
          
        </table>
      </div>
    </div>
  );
};

export default DailyPerfomance;