import { useState } from 'react';
import Link from 'next/link';
import Modal from '../../components/Modal';
import { 
  MdOutlineEdit, 
  MdOutlineKeyboardArrowDown, 
  MdOutlineKeyboardArrowUp 
} from 'react-icons/md';
import BuyCoins from '@/components/BuyCoins';
import HagullCoins from '@/components/HagullCoins';

interface CardProps {
  title: string;
  value: string;
}

const Promo = () => {
  const [isViewDetailsModalOpen, setIsViewDetailsModalOpen] =
    useState<boolean>(false);
  const [isBuyCoinsModalOpen, setIsBuyCoinsModalOpen] =
    useState<boolean>(false);

  const [openAccordions, setOpenAccordions] = useState<string[]>([
    "hagullCoins",
  ]);

  const handleToggle = (section: string) => {
    setOpenAccordions((prevSections) =>
      prevSections.includes(section)
        ? prevSections.filter((s) => s !== section)
        : [...prevSections, section]
    );
  };

  return (
    <div className="h-full">
      <div className="flex flex-col md:flex-row md:justify-between">
        {/* Sidebar Section */}
        <div className="w-full md:w-full h-full bg-white rounded-lg py-4 px-4">
          <div className="space-y-4">
            {/* Profile Section */}
            <div>
              <div className="flex justify-between items-center my-2 cursor-pointer">
                <p className="font-semibold w-auto md:w-[90%]">
                  Complete your profile
                </p>
                <MdOutlineEdit className="h-6 w-6 text-green-600 cursor-pointer" />
              </div>
              <div className="flex justify-between items-center my-2 cursor-pointer">
                <div className="w-auto md:w-[80%] bg-gray-200 rounded-full h-1">
                  <div className="bg-[#00353E] h-1 rounded-full w-full"></div>
                </div>
                <span className="w-auto md:w-[20%] text-right">100%</span>
              </div>
            </div>

            <div className="border-b border-gray-200" />

            {/* Promote Section */}
            <div className="flex justify-between items-center my-2 cursor-pointer">
              <p className="font-semibold w-auto md:w-[90%]">
                Promote with ads
              </p>
              <MdOutlineEdit className="h-6 w-6 text-green-600 cursor-pointer" />
            </div>

            <div className=" border-gray-200" />

            {/* Hagull Coins Section */}
            <div>
              {/* <div
                className="flex justify-between items-center my-2 cursor-pointer"
                onClick={() => handleToggle("hagullCoins")}
              >
                <p className="font-semibold w-auto md:w-[90%]">Hagull coins</p>
                {openAccordions.includes("hagullCoins") ? (
                  <MdOutlineKeyboardArrowUp className="h-6 w-6 text-[#00353E]" />
                ) : (
                  <MdOutlineKeyboardArrowDown className="h-6 w-6 text-[#00353E]" />
                )}
              </div> */}
              {/* {openAccordions.includes("hagullCoins") && (
                <div className="space-y-2 mb-2 text-xs rounded-md">
                  <p>Available: 100</p>
                  <div className="flex justify-start gap-4">
                    <button
                      onClick={() => setIsViewDetailsModalOpen(true)}
                      className="text-[#50B442] underline font-semibold text-sm"
                    >
                      View details
                    </button>
                    <Modal
                      open={isViewDetailsModalOpen}
                      onClose={() => setIsViewDetailsModalOpen(false)}
                      title="Hagull Coins details"
                    >
                      <HagullCoins />
                    </Modal>
                    <button
                      onClick={() => setIsBuyCoinsModalOpen(true)}
                      className="text-[#50B442] underline font-semibold text-sm"
                    >
                      Buy coins
                    </button>
                    <Modal
                      open={isBuyCoinsModalOpen}
                      onClose={() => setIsBuyCoinsModalOpen(false)}
                      title="Buy coins"
                    >
                      <BuyCoins />
                    </Modal>
                  </div>
                </div>
              )} */}
            </div>

            <div className="border-b border-gray-200" />

            {/* Pending Transactions Section */}
            <div>
              <div
                className="flex justify-between items-center my-2 cursor-pointer"
                onClick={() => handleToggle("pendingTransactions")}
              >
                <p className="font-semibold w-auto">Pending Transactions</p>
                {openAccordions.includes("pendingTransactions") ? (
                  <MdOutlineKeyboardArrowUp className="h-6 w-6 text-[#00353E]" />
                ) : (
                  <MdOutlineKeyboardArrowDown className="h-6 w-6 text-[#00353E]" />
                )}
              </div>
              {openAccordions.includes("pendingTransactions") && (
                <div className="space-y-2 mt-1 text-sm">
                  {Array(5)
                    .fill(null)
                    .map((_, index) => (
                      <p key={index}>Martinspet deposited $20,000 for ETH</p>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Promo;
