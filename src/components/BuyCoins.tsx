import React from 'react'

function BuyCoins() {
  return (
    <>
        <div className="border rounded-lg ">
<div className="py-8 px-9 ">
  <div className="flex flex-col gap-3">
  <h1 className='font-bold text-2xl text-[#00353E] '>Available Coins</h1>
  <p className='text-base text-[#515151]'>100</p>
  <p className='text-xs font-medium'>Select the amount to by </p>



  <div className="w-1/2 flex flex-col">
    <label className='text-[#004450] mb-2'>Promo Code</label>
    <div className="flex gap-4 w-full ">
      <input 
        type="text" 
        placeholder='20 for $2.50'  
        className='flex-1 h-7 px-2 border rounded-2xl '
      />
     
     
      {/* <button className='border rounded-2xl border-[#50B442] px-3 font-medium h-7 focus:outline-none whitespace-nowrap relative top-0 bottom-20 left-4 translate-y-1/2'>
        Buy Coins
      </button> */}
    </div>
  </div>

  </div>
  <div className="flex flex-col gap-3 font-medium">
    <h1 className="text-xl text-[#004450]">Your account will be charged</h1>
    <p className="text-[#515151] text-sm" >1.50 + Tax</p>
    <p className=' text-[#004450] text-sm'>Your new Coin balance will be</p>
    <p className="text-[#515151] text-sm">120</p>
    <p className="text-[#004450] text-sm">Coin will Expire</p>
    <p className="text-[#515151] text-sm">June 30, 2024</p>
    
    <div className="w-full flex flex-col items-start gap-4">
  <div className="w-1/2 flex flex-col">
    <label className='text-[#004450] mb-2'>Promo Code</label>
    <div className="flex gap-4 w-full">
      <input 
        type="text" 
        placeholder='Enter code'  
        className='flex-1 h-7 px-2 border rounded-2xl'
      />
      <button className='border rounded-2xl border-[#50B442] px-3 font-medium h-7 focus:outline-none whitespace-nowrap'>
        Buy Coins
      </button>
    </div>
  </div>
</div>
   <div className="flex justify-end gap-4 px-8">
    <button className='text-[#50B442] text-sm font-medium'>Cancel</button>
    <button className="bg-[#50B442] text-white h-7 rounded-2xl px-6 text-sm font-medium">Buy Coin</button>
   </div>

  </div>
</div>
      </div>
    </>
  )
}

export default BuyCoins
