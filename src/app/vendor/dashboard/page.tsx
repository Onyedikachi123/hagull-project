"use client";

import Revenue from "@/app/components/Revenue";
import UserCard from "../../components/UserCard";
import TradingActivity from "@/app/components/TradingActivity";
import Promo from "@/app/components/Promo";
import { NextPage } from "next";

import { useUserDisplay } from "@/hooks/useUserDisplay";

const DashboardPage: NextPage = () => {
  const { greetingName } = useUserDisplay();

  return (
    <div className="">
      <div className="p- flex gap-4 flex-col ">
        <h2 className="text-xl font-semibold text-gray-800">
          Hi – {greetingName}
        </h2>
        {/* User Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <UserCard type="Total Earnings" quantity={15000} />
          <UserCard type="Monthly Sales" quantity={12220} />
          <UserCard type="Weekly Sales" quantity={12220} />
          <UserCard type="Daily Sales" quantity={12220} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 grid-rows-2 gap-4">
          <div className="col-span-1 md:col-span-3 row-span-2">
            <Revenue />
          </div>
          <div className="col-span-1 md:col-start-4 row-span-2">
            <Promo />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4">
          <TradingActivity />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
