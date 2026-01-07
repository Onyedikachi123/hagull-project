"use client"
import { useState } from 'react';
import Image from 'next/image';

const Wallet = () => {
  const [popupStates, setPopupStates] = useState<
    { withdrawOpen: boolean; depositOpen: boolean }[]
  >(Array(4).fill({ withdrawOpen: false, depositOpen: false }));

  const togglePopup = (index: number, type: "withdraw" | "deposit") => {
    const newPopupStates = [...popupStates];

    newPopupStates.forEach((state, i) => {
      if (i === index) {
        // For the clicked row: toggle the clicked type, close the other type
        state.withdrawOpen = type === "withdraw" ? !state.withdrawOpen : false;
        state.depositOpen = type === "deposit" ? !state.depositOpen : false;
      } else {
        // For other rows: close both withdraw and deposit popups
        state.withdrawOpen = false;
        state.depositOpen = false;
      }
    });

    setPopupStates(newPopupStates);
  };

  const currencies = [
    {
      flag: "../../../../america.svg",
      name: "United State dollars",
      balance: "$200.99",
    },
    {
      flag: "../../../../uk.svg",
      name: "British Pound",
      balance: "$200.99",
    },
    {
      flag: "../../../../Euro.svg",
      name: "Euro",
      balance: "$120.99",
    },
    {
      flag: "../../../../nigeria.svg",
      name: "Naira",
      balance: "$120.99",
    },
  ];

  return (
    <>
      <div className="flex flex-col gap-10">
        <div className="bg-white w-full p-6 md:p-10 rounded-lg">
          <h1 className="text-[#00353E] text-xl font-medium pb-4">
            Your Balance
          </h1>
          <div className="flex flex-col gap-4">
            {currencies.map((currency, index) => (
              <div
                key={index}
                className="bg-[#E5E5E5] w-full flex flex-col md:flex-row md:justify-between md:items-center rounded-lg py-6 px-4 gap-4 relative"
              >
                <div className="flex items-center gap-2 text-[#00353E] font-light text-base">
                  <img src={currency.flag} alt="" width={20} height={20} />
                  {currency.name}
                </div>

                <div className="text-[#00353E] font-light text-base">
                  <p>{currency.balance}</p>
                </div>

                <div className="flex flex-col md:flex-row relative bg-[#0188A0] rounded-full">
                  <div className="relative">
                    <button
                      onClick={() => togglePopup(index, "withdraw")}
                      className="text-white bg-[#0188A0] md:rounded-full py-2 px-6 w-full md:w-auto"
                    >
                      Withdraw
                    </button>
                    {popupStates[index].withdrawOpen && (
                      <div className="absolute z-10 bg-white text-black p-2 mt-2 rounded shadow-lg right-0 w-40">
                        <p className="text-sm text-[#00353E] pb-2.5">
                          Withdraw to bank
                        </p>
                        <p className="text-sm text-[#00353E]">
                          Withdraw to Hagullbank
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="relative">
                    <button
                      onClick={() => togglePopup(index, "deposit")}
                      className="text-[#00353E] bg-[#E6F5F7] rounded-full py-2 px-6 w-full md:w-auto"
                    >
                      Deposit
                    </button>
                    {popupStates[index].depositOpen && (
                      <div className="absolute z-10 bg-white text-black p-2 mt-2 rounded shadow-lg right-0 w-40">
                        <p className="text-sm text-[#00353E]">
                          Deposit using bank
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white w-full p-6 md:p-10 rounded-lg">
          <h1 className="text-[#00353E] text-xl font-medium pb-4">
            Quick Action
          </h1>
          <div className="flex flex-col md:flex-row gap-5">
            <div className="bg-[#E5E5E5] py-4 px-7 rounded grid gap-1 w-full md:w-80">
              <Image
                src="../../../../share.svg"
                alt=""
                width={20}
                height={20}
              />
              <p className="text-base text-[#00353E] font-medium">Send Money</p>
              <p className="text-[#004450] text-sm font-light">
                Send money to 100+ countries instantly
              </p>
            </div>

            <div className="bg-[#E5E5E5] py-4 px-7 rounded grid gap-1 w-full md:w-80">
              <Image
                src="../../../../paybills.svg"
                alt=""
                width={20}
                height={20}
              />
              <p className="text-base text-[#00353E] font-medium">Pay Bills</p>
              <p className="text-[#004450] text-sm font-light">
                Pay for your internet, cable subscription, utility bills and
                more
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Wallet;