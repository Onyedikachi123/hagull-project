"use client";
import Image from "next/image";
import React from "react";
import {
  LineChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
} from "recharts";

const data = [
  { name: "Jan", cost: 50 },
  { name: "Feb", cost: 100 },
  { name: "Mar", cost: 10 },
  { name: "Apr", cost: 60 },
  { name: "May", cost: 10 },
  { name: "Jun", cost: 10 },
  { name: "Jul", cost: 10 },
  { name: "Aug", cost: 10 },
  { name: "Sep", cost: 10 },
  { name: "Oct", cost: 10 },
  { name: "Nov", cost: 10 },
  { name: "Dec", cost: 10 },
];

const data2 = [
  { name: "Jan", cost: 50 },
  { name: "Feb", cost: 100 },
  { name: "Mar", cost: 10 },
  { name: "Apr", cost: 60 },
  { name: "May", cost: 10 },
  { name: "Jun", cost: 10 },
  { name: "Jul", cost: 10 },
  { name: "Aug", cost: 10 },
  { name: "Sep", cost: 10 },
  { name: "Oct", cost: 10 },
  { name: "Nov", cost: 10 },
  { name: "Dec", cost: 10 },
];

const AdsSummary = () => {
  return (
    <div className="px-4">
      <h1 className="text-[#00353E] pb-1 font-bold text-base pt-4">Ads Summary</h1>
      <p className="text-[#00353E] pb-6 text-sm">
        You spent $79.59 on 4 promotions in the last 60 days.
      </p>
      <div className="flex gap-4 pb-6">
        <div className="border w-[298px]  px-6 rounded-lg">
          <div className="pt-6 ">
            <h1 className="text-[#00353E] font-bold text-sm pb-2.5">Reach</h1>
            <p className="text-[#00353E]  text-3xl">5,337</p>
          </div>
          <div className=" w-[255px] h-[40px] pb-2.5">
            <ResponsiveContainer>
              <AreaChart
                width={730}
                height={250}
                data={data}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <defs></defs>

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="cost"
                  stroke="#000"
                  fillOpacity={2}
                  fill="url(#colorPv)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <button className="bg-[#C9C9C9] text-center px-20 rounded-lg py-2 mt-2 text-sm text-[#00353E]">
            Learn More
          </button>
        </div>
        <div className="border w-[298px]  px-6 rounded-lg pb-4">
          <div className="pt-6 ">
            <h1 className="text-[#00353E] font-bold text-sm pb-2.5">Engagement</h1>
            <p className="text-[#00353E]  text-3xl">337</p>
          </div>
          <div className=" w-[255px] h-[40px] pb-2.5">
            <ResponsiveContainer>
              <AreaChart
                width={730}
                height={250}
                data={data}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <defs></defs>

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="cost"
                  stroke="#000"
                  fillOpacity={2}
                  fill="url(#colorPv)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <button className="bg-[#C9C9C9] text-center px-20 rounded-lg py-2 mt-2 text-sm text-[#00353E]">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdsSummary;
