"use client"
import React,{useState} from 'react'
import Image from 'next/image'

const  PaymentMethod =()=> {
      // State to hold the selected language
  const [selectedLanguage, setSelectedLanguage] = useState<string>('debit');

  // Handler for radio button change
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedLanguage(event.target.value);
  };
  return (
   

    <>
      <div className="px-6 py-4 ">
        <div className="pb-4">
        <h1 className="font-semibold text-3xl text-[#000353E]">Payment Method</h1>
        </div>
        <div className="flex flex-col gap-4">
            <p className="text-sm">You can now access more payment methods in your region by using our new prepaid funds options. Learn more</p>
            <h3 className='font-bold text-sm'>Add payment method</h3>
            <div className="">
                <div className="flex justify-between ">
                    <div className="flex ">
                        <p className="text-sm">Debit or Credit card</p>
                        <div className="flex gap-3 items-center ml-3 pb-4">
                            <Image  src="./../visa.svg" alt=""  width={24} height={16}/>
                            <Image  src="./../mastercard.svg" alt=""  width={24} height={16}/>
                            <Image  src="./../paypal.svg" alt=""  width={24} height={16}/>
                        </div>
                    </div>
                    <input 
            type="radio" 
            value="debit" 
            checked={selectedLanguage === 'debit'} 
             className="accent-[#0223DF]"
            onChange={handleChange} 
          />
                </div>
                <div className="flex justify-between items-center">
                    <div className="flex items-center">
                        <p className="text-sm">Naira payment with Mastercard/Visa</p>
                        <div className="ml-3">
                            <Image  src="./../fontisto_payu.svg" alt="" width={24} height={16}/>

                        </div>
                    </div>
                    <input 
            type="radio" 
            value="payment" 
            checked={selectedLanguage === 'payment'} 
             className="accent-[#0223DF]"
            onChange={handleChange} 
          />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <Image src="./../padlock.svg"  alt="padlock" width={18} height={18} />
                <p className="text-sm">Your payment methods are saved and stored securely. <span className="text-[#00B1FD]">Terms apply</span></p>
            </div>
            <hr/>
            <div className="flex justify-between pt-4">
                <h1 className="text-bold text-sm">Debit or Credit card</h1>
                <div className="flex gap-4">
                            <Image  src="./../visa.svg" alt=""  width={24} height={16}/>
                            <Image  src="./../mastercard.svg" alt=""  width={24} height={16}/>
                            <Image  src="./../paypal.svg" alt=""  width={24} height={16}/>
                </div>
            </div>
            <div className="">
            <h1 className="text-bold text-sm">Card Details</h1>
            <div className='w-3/4 border border-gray-300 rounded-lg py-4 px-3 mt-4'>
                <input type="text"  placeholder="Card details" className="w-full" />
            </div>
            <div className='w-3/4 border  border-gray-300 rounded-lg py-4 px-3 mt-4'>
                <input type="text"  placeholder="Card number" className="w-full" />
            </div>
            <div className="flex gap-4">
            <div className='w-1/4 border border-gray-300 rounded-lg py-4 px-3 mt-4'>
                <input type="text"  placeholder="MM/YY" className="w-full" />
            </div>
            <div className='w-1/4 border  border-gray-300 rounded-lg py-4 px-3 mt-4'>
                <input type="text"  placeholder="CVV" className="w-full" />
            </div>
            </div>
            <button className="mt-4 mb-12 bg-[#0223DF] text-white font-bold text-base py-4 px-6 rounded-lg">Save</button>

            <p className="font-bold text-sm pb-3">Payment cards added</p>
            <div className="flex justify-between items-center w-3/4 pb-10">
                <p className="text-sm">Mastercard. <span className="text-[#515151] font-light">1597</span></p>
                <button className="bg-[#EEEEEE] text-xs border px-4 py-1 border-gray-300 rounded-lg text-[#515151]">Edit</button>
            </div>
            <hr />
            </div>
        </div>
        <div className="grid gap-2">
            <h1 className="py-5 font-bold text-sm">Business info</h1>
            <div className="flex justify-between items-center">
<div className="grid gap-2">
    <h1 className="font-bold text-sm">Business Name</h1>
<p>Hagull</p>
</div>
<div className="grid gap-2">
    <h1 className="font-bold text-sm text-[#515151]">Address</h1>
    <p className='text-[#515151] text-sm'>Nigeria</p>
</div>
<div className="grid gap-2">
    <h1 className="font-bold text-sm">Currency</h1>
    <p className="text-[#515151] text-sm">United states USD</p>
</div>
<div className="grid gap-2">
    <h1 className="font-bold text-sm ">Tax ID</h1>
<p className='text-[#515151] text-sm'>2397t3</p>
</div>
            </div>
        </div>
      </div>
    </>
  )
}

export default PaymentMethod
