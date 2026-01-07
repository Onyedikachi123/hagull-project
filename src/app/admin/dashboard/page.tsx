"use client"
import Revenue from "@/app/components/Revenue";
import AdminUserCard from "@/components/admin/AdminUserCard";
import TradingActivity from "@/app/components/TradingActivity";
import Promo from "@/app/components/Promo";
import { NextPage } from "next";
import TopPerformance from "@/components/admin/TopPerformance";

const DashboardPage: NextPage = () => {
  return (
    <div className="container mx-auto ">
      <div className="p- flex gap-4 flex-col ">
      <div className="flex gap-4">
  <div className="w-9/12">
  {/* Left */}
  <div className=" ">
          {/* User Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             <AdminUserCard type="Total Vendors" quantity={150} totalVendor="Total Vendors registered in a month" percentage={25} />
            <AdminUserCard type="Total Buyers" quantity={332} totalVendor="Total buyers registered in a month" percentage={25} />
            <AdminUserCard type="Transactions" quantity={667} totalVendor="Overall transaction volume" percentage={25} />
          </div>

          {/* <div className="bg-[#0197B2] font-semibold w-fit text-white rounded-full">
        <button className="px-6 py-3">Submit</button>
        <button className="bg-[#E6F5F7] text-[#1C1C1C] px-10 py-3 rounded-md rounded-ss-[1.75rem] rounded-es-[5rem] rounded-se-4xl rounded-ee-4xl">Submit</button>
      </div> */}
        </div>

        {/* chart */}
        <div className="flex justify-start py-4 px-2 flex-col md:flex-row gap-5 ">
        {/* Right */}
        <div className=" h-[400px] w-full">
           <Revenue/>
        </div>
        {/* Left */}
        {/* <div className="md:w-3/12 w-full h-[450px]">
            <Promo/>
        </div> */}
        </div>
        {/* Trading activity */}
       <div className="h-[500px] bg-white mx-2 rounded-lg py-10" >
       <TradingActivity />
       </div>
  </div>
  <div className="w-3/12">
<TopPerformance/>
  </div>

      </div>
      </div>
    </div>
  );
};

export default DashboardPage;