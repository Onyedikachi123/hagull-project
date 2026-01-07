import { FaSortAmountDown } from "react-icons/fa";



const recentAds = [
{
    header: "DODGE Discount 20%",
    description:"Get a discount when you make payments with DOGE coins. 20% available for...",
    amountreach:500,
    reach:"Reach",
    messaging:4,
    messagingdescription:"Link Clicks",
    amount:"USD$20.80",
    FaSortAmountDown:"Spend of USD$3.00 per Day"
},
{
    header: "Discount available",
    description:"Get a discount when you make payments with DOGE coins. 20% available for...",
    amountreach:500,
    reach:"Reach",
    messaging:4,
    messagingdescription:"Messaging Conversation",
    amount:"USD$20.80",
    FaSortAmountDown:"Spend of USD$3.00 per Day"
},
{
    header: "Discount available",
    description:"Get a discount when you make payments with DOGE coins. 20% available for...",
    amountreach:500,
    reach:"Reach",
    messaging:4,
    messagingdescription:"Link Clicks",
    amount:"USD$20.80",
    FaSortAmountDown:"Spend of USD$3.00 per Day"
},
{
    header: "DODGE Discount 20%",
    description:"Get a discount when you make payments with DOGE coins. 20% available for...",
    amountreach:500,
    reach:"Reach",
    messaging:4,
    messagingdescription:"Messaging Conversation",
    amount:"USD$20.80",
    FaSortAmountDown:"Spend of USD$3.00 per Day"
},
]

const RecentAds = ()=>{
    return (
        <>
        <div className="px-6 grid gap-4 pb-10">
            <h1 className="font-bold text-base text-[#00353E] pt-3 pb-5 ">Recent ads</h1>
          {
            recentAds.map((recentAd,index)=>(
                <div key={index} className="border rounded-lg">
                <div className="flex justify-between items-center px-3">
                    <div className="flex gap-2 items-center">
                        <button className="text-[#00353E] bold text-xs bg-[#EEEEEE] rounded-lg px-1 py-1">Completed</button>
                        <span className="bg-black rounded-full h-1 w-1"></span>
                        <span className="text-[#C9C9C9] font-light text-xs">July 17</span>
                    </div>
                    <div className="flex gap-2 py-2">
                    <button className="text-[#00353E] bold text-sm bg-[#EEEEEE] rounded-lg px-2  py-2 border">Boost again</button>
                    <button className="text-[#00353E] bold text-sm bg-[#EEEEEE] rounded-lg px-2 py-2 border ">View Result</button>
                    </div>
                </div>
                <hr className="py-1 mx-2"/>

<div className="flex items-center justify-between px-2 py-4">
<div className="">
    <h1 className="text-[#00353E] text-sm font-medium pb-2">{recentAd.header}</h1>
    <p className="w-64 text-[#00353E] text-xs">{recentAd.description}</p>
</div>
<div className="">
    <h1 className="text-[#00353E] text-sm font-medium pb-2">{recentAd.amountreach}</h1>
    <p className="text-[#00353E] text-xs">{recentAd.reach}</p>
</div>
<div className="">
    <h1 className="text-[#00353E] text-sm font-medium pb-2">{recentAd.messaging}</h1>
    <p className="text-[#00353E] text-xs">{recentAd.messagingdescription}</p>
</div>
<div className="">
    <h1 className="text-[#00353E] text-sm font-medium pb-2">{recentAd.amount}</h1>
    <p className="text-[#00353E] text-xs">{recentAd.FaSortAmountDown}</p>
</div>
</div>
            </div>
            ))
               
          }
        </div>
        </>
    )
}
export default RecentAds;
