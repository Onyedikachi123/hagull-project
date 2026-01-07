"use client";

import {
  LineChart,
  Line,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

const data = [
  { name: "Jan", mybalance: 380 },
  { name: "Feb", mybalance: 420 },
  { name: "Mar", mybalance: 350 },
  { name: "Apr", mybalance: 480 },
  { name: "May", mybalance: 320 },
  { name: "Jun", mybalance: 280 },
  { name: "Jul", mybalance: 520 },
  { name: "Aug", mybalance: 380 },
  { name: "Sep", mybalance: 380 },
  { name: "Oct", mybalance: 380 },
  { name: "Nov", mybalance: 380 },
  { name: "Dec", mybalance: 380 },
];

export default function MyBalance() {
  return (
    <div className="bg-white w-full p-8">
      <div className="flex items-center gap-8">
        <div className="flex-shrink-0">
          <h2 className="text-sm font-medium text-[#4299E1] mb-1">
            My balance
          </h2>
          <h3 className="text-4xl font-bold text-[#1A202C]">$29.92</h3>
        </div>
        
        <div className="flex-1 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
              <ReferenceLine 
                x="Jun" 
                stroke="#4299E1" 
                strokeDasharray="5 5" 
                strokeWidth={2}
              />
              <Line
                type="natural"
                dataKey="mybalance"
                stroke="#1A202C"
                strokeWidth={2.5}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}