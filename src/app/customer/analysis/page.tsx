"use client"
import Revenue from "@/components/analytics/Revenue";
import UserCard from "@/components/analytics/UserCard";
import TradingActivity from "@/components/analytics/DailyPerfomance";
import Image from  'next/image'
import { NextPage } from "next";

const Analytics: NextPage = () => {
  return (
    <div className="container mx-auto ">
      <div className="p- flex gap-4 flex-col ">
        <div className="bg-white border flex justify-between items-center rounded-lg shadow py-3 px-2 w-64">
          <div className="flex items-center gap-4">
          <Image
              src="/calendar_today.svg"
              alt="Logo"
              width={10}
              height={10}
            />
          <p className="text-sm text-[#00353E]">Sunday, July, 2024</p>

          </div>
         <div className="">
          <Image
              src="/arrowdown.svg"
              alt="Logo"
              width={10}
              height={10}
            />
         </div>
        </div>
        <div className="w-full ">
          {/* User Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-">
            <UserCard type="Total Earnings" quantity={15000} />
            <UserCard type="Monthly Sales" quantity={12220} />
            <UserCard type="Weekly Sales" quantity={12220} />
            <UserCard type="Daily Sales" quantity={12220} />
          </div>
        </div>

        {/* chart */}
        <div className="flex justify-start py-4 px-2 flex-col md:flex-row gap-5 ">
        {/* Right */}
        <div className=" h-[400px] w-full">
           <Revenue/>
        </div>
      
        </div>
        {/* Trading activity */}
       <div className="h-[500px] mx-2 rounded-lg pt-10 mb-20  bg-white" >
       <TradingActivity />
       </div>
      </div>
    </div>
  );
};

export default Analytics;