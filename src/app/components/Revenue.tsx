// "use client"
// import Image from 'next/image';
// import React, { PureComponent } from 'react';
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// const data = [
//     {
//         name: 'Jan',
//         revenue: 106,
//         cost: 50,
//       },
//       {
//         name: 'Feb',
//         revenue: 186,
//         cost: 100,
//       },
//       {
//         name: 'Mar',
//         revenue: 176,
//         cost: 10,
//       },
//       {
//         name: 'Apr',
//         revenue: 164,
//         cost: 60,
//       },
//       {
//         name: 'May',
//         revenue: 106,
//         cost: 10,
//       },
//       {
//         name: 'Jun',
//         revenue: 106,
//         cost: 10,
//       },
//       {
//         name: 'Jul',
//         revenue: 106,
//         cost: 10,
//       },
//       {
//         name: 'Aug',
//         revenue: 106,
//         cost: 10,
//       },
//       {
//         name: 'Sep',
//         revenue: 106,
//         cost: 10,
//       },
//       {
//         name: 'Oct',
//         revenue: 106,
//         cost: 10,
//       },
//       {
//         name: 'Nov',
//         revenue: 106,
//         cost: 10,
//       },
//       {
//         name: 'Dec',
//         revenuee: 106,
//         cost: 10,
//       },

// ];

// const  Revenue= ()=>{
//     return (
//       <div className="bg-white rounded-lg w-full h-full p-4">
//         {/* Title */}
//         <div className="flex justify-between items-center pb-6">
//           <h1 className="font-semibold text-lg">Month Revenue & Cost</h1>
//         </div>

//         <ResponsiveContainer width="100%" height="60%">
//           <LineChart width={500} height={300} data={data}>
//             <CartesianGrid strokeDasharray="0 0" stroke="#ddd" />
//             <XAxis
//               dataKey="name"
//               axisLine={false}
//               tick={{ fill: "#000000" }}
//               tickLine={true}
//               tickMargin={15}
//             />
//             <YAxis
//               axisLine={false}
//               tick={{ fill: "#000000" }}
//               tickLine={false}
//               tickMargin={20}
//             />
//             <Tooltip />

//             <Line
//               type="monotone"
//               dataKey="revenue"
//               stroke="#00B1FD"
//               strokeWidth={2}
//             />
//             <Line
//               type="monotone"
//               dataKey="cost"
//               stroke="#50B442"
//               strokeWidth={2}
//             />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>
//     );

// }

// export default Revenue;
// components/RevenueCostChart.tsx

"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", revenue: 400, cost: 630 },
  { name: "Feb", revenue: 380, cost: 240 },
  { name: "Mar", revenue: 300, cost: 80 },
  { name: "Apr", revenue: 510, cost: 230 },
  { name: "May", revenue: 850, cost: 600 },
  { name: "Jun", revenue: 840, cost: 370 },
  { name: "Jul", revenue: 100, cost: 140 },
  { name: "Aug", revenue: 800, cost: 910 },
  { name: "Sep", revenue: 320, cost: 780 },
  { name: "Oct", revenue: 210, cost: 580 },
  { name: "Nov", revenue: 990, cost: 190 },
  { name: "Dec", revenue: 540, cost: 590 },
];

export default function Revenue() {
  return (
    <div className="bg-white rounded-lg w-full h-full p-4">
      <h2 className="text-2xl font-bold text-[#093D4C] mb-6">
        Month Revenue & Cost
      </h2>
      <ResponsiveContainer width="100%" height="80%">
        <LineChart
          width={800}
          height={300}
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid stroke="#ccc" strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis domain={[0, 1000]} />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#00C3FF"
            strokeWidth={2}
            activeDot={{ r: 5 }}
            dot={{ r: 5, strokeWidth: 2, fill: "white" }}
          />
          <Line
            type="monotone"
            dataKey="cost"
            stroke="#4CAF50"
            strokeWidth={2}
            activeDot={{ r: 5 }}
            dot={{ r: 5, strokeWidth: 2, fill: "white" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
