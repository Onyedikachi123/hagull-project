"use client"
import AdsSummary from "@/components/Promotions/AdsSummary";
import PromotionsDrafts from "@/components/Promotions/PromotionsDrafts";
import RecentAds from "@/components/Promotions/RecentAds";
import Recommendations from "@/components/Promotions/Recommendations";


const  Promotions=()=>{
    return(
        <>
       <div className="">
        <div className="flex justify-between pb-4">
            <div className="flex gap-4">
                 <button className="px-12 py-2 bg-[#118331] text-white rounded-full">Ads summary</button>
                 <button className="px-16 py-2 bg-white text-[#00353E] rounded-full">All ads</button>
            </div>
            <div className="">
            <button className="px-12 py-2 bg-[#118331] text-white rounded-full">Promotions</button>
            </div>
        </div>
        <div className="bg-white rounded-lg w-3/4">
       <AdsSummary />
        </div>
        <div className="flex gap-2  py-7 ">
            <div className="bg-white w-3/4 rounded-lg">
            <RecentAds />
            </div>
            <div className="flex flex-col w-1/3 gap-4 rounded-lg">
            <div className=" bg-white rounded-lg">
            <PromotionsDrafts   />
              </div>
           <div className=" bg-white rounded-lg">
          <Recommendations />
           </div>
            </div>
        </div>

       </div>
        </>
    )
}
export default Promotions;