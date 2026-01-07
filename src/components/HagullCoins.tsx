import React from 'react'

export default function HagullCoins() {
  return (
    <>
      <div className="border rounded-lg ">
<div className="py-8 px-9 ">
  <div className="flex flex-col gap-2.5">
  <h1 className='font-bold text-2xl text-[#00353E] '>Coins Balance</h1>
  <p className='text-base text-[#00353E]'>100</p>
  <p className='text-xs font-medium'>Learn more about how to use <span className='text-[#50B442] underline underline-[#50B442]  text-sm'>hagull coins</span></p>
 <div className="">
 <button className="h-7 bg-[#50B442] text-white rounded-2xl px-7 font-medium text-sm" >
    Buy Coins
  </button>
  <span className='px-5 text-sm font-medium underline underline-[#50B442] text-[#50B442]'>View Coins History</span>

  <div className="h-px w-full bg-gray-200 my-5"/>
 </div>
  </div>
  <div className="flex flex-col gap-3 font-medium">
    <h1 className="text-xl">Coins Experiations</h1>
    <p className='text-base'>June, 30 2024</p>
    <p className='pb-28 text-sm'>This Coin will expire one year from Today. unused coins will rollover to the next Month. <span className='text-[#50B442]'>Learn more</span></p>
  </div>
</div>
      </div>


    </>
  )
}
