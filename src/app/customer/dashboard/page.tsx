"use client"
import MyBalance from "@/components/customer/MyBalance";
import TradingActivity from "@/app/components/TradingActivity";
import { NextPage } from "next";
import Image from "next/image";
import CryptoTransfer from "@/components/customer/CryptoTransfer";
import VendorsTable from "@/components/customer/VendorsTable";

const DashboardPage: NextPage = () => {
  return (
    <div className="p-4 md:p-6">
      <div className="flex gap-6 flex-col lg:flex-row">
        {/* Left side */}
        <div className="flex-1 space-y-6">
          {/* Bitcoin Banner */}
          <div className="w-full bg-[#FDF3E6] flex justify-between items-center p-4 rounded-lg flex-col md:flex-row gap-4">
            {/* User Card */}
            <div className="flex justify-start items-center gap-4">
              <div>
                <Image
                  src={"/logos_bitcoin.svg"}
                  alt="Bitcoin Logo"
                  width={30}
                  height={30}
                />
              </div>
              <div>
                <h2 className="text-base font-semibold">Martins let&apos;s buy your first crypto</h2>
                <p className="text-xs text-gray-600">Invest $20.00 in Bitcoin, the safest haven of assets to start with.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="bg-[#00353E] text-white rounded-full px-6 py-2 flex items-center gap-2">
                Buy Bitcoin
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </button>
              
              <button className="text-[#00353E] hover:bg-gray-100 p-2 rounded-full transition">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* My Balance */}
          <div>
            <MyBalance />
          </div>

          {/* Vendors Table with spacing */}
          <div className="mt-6">
            <VendorsTable />
          </div>

        
        </div>

        {/* Right side */}
        <div className="lg:w-1/4 w-full">
          <CryptoTransfer />
        </div>
      </div>
        {/* Trading Activity */}
          <div className="bg-white rounded-lg p-4 mt-10 w-full">
            <TradingActivity />
          </div>
    </div>
  );
};

export default DashboardPage;