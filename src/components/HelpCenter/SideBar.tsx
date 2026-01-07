"use client";

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

const SideBar = () => {
    // Set default active item to 'Faqs'
    const [activeItem, setActiveItem] = useState<string>('Faqs');
    const [openContact, setOpenContact] = useState<boolean>(false); // Change to boolean

    const handleItemClick = (item: string) => {
        setActiveItem(item);
    };

    const toggleContactDropdown = () => {
        setOpenContact(prev => !prev); // Toggle the dropdown
    };

    return (
        <div className="sticky top-0 pl-12 pt-12 h-screen ">
            <div className="flex flex-col">
                <Link href='/HelpCenter'>
                    <div 
                        className={`flex justify-between py-6 cursor-pointer ${activeItem === 'Faqs' ? 'text-orange-500' : 'text-[#00353E]'}`}
                        onClick={() => handleItemClick('Faqs')}
                    >
                        <h1 className="font-semibold text-sm">FAQS</h1>
                    </div>
                </Link>
                <hr />
                
                <div 
                    onClick={toggleContactDropdown} // Toggle dropdown on click
                    className={`flex justify-between py-6 cursor-pointer ${activeItem === 'relevant-documents' ? 'text-orange-500' : 'text-[#00353E]'}`}
                >
                    <h1 className="font-semibold text-sm">Contact Support</h1>
                    <Image src="/arrowdown.svg" alt="Toggle Dropdown" width={30} height={30} className='pr-3' />
                </div>
                
                {/* Dropdown Menu */}
                {openContact && (
                    <div className="pl-6">
                        <ul className="grid gap-1 mb-4">
                           <Link href='/HelpCenter/GettingStarted'>
                           <li 
                                className={`text-xs cursor-pointer ${activeItem === 'Getting Started' ? 'text-orange-500' : 'text-[#00353E]'}`} 
                                onClick={() => handleItemClick('Getting Started')}
                            >
                                Getting Started
                            </li>
                           </Link>
                           <Link href="/HelpCenter/ManagingListings">
                           <li 
                                className={` text-xs cursor-pointer ${activeItem === 'Managing Listings' ? 'text-orange-500' : 'text-[#00353E]'}`} 
                                onClick={() => handleItemClick('Managing Listings')}
                            >
                                Managing Listings
                            </li>
                           </Link>
                           <Link  href="/HelpCenter/UnderstandingEscrow">
                           <li 
                                className={`text-xs cursor-pointer ${activeItem === 'Understanding Escrow and Payment' ? 'text-orange-500' : 'text-[#00353E]'}`} 
                                onClick={() => handleItemClick('Understanding Escrow and Payment')}
                            >
                                Understanding Escrow and Payment
                            </li>
                           </Link>
                          <Link  href="/HelpCenter/OrderManagement">
                          <li 
                                className={`text-xs cursor-pointer ${activeItem === 'Order Management' ? 'text-orange-500' : 'text-[#00353E]'}`} 
                                onClick={() => handleItemClick('Order Management')}
                            >
                                Order Management
                            </li>
                          </Link>
                          <Link href="/HelpCenter/AccountSettings">
                            <li 
                                className={`text-xs cursor-pointer ${activeItem === 'Account settings' ? 'text-orange-500' : 'text-[#00353E]'}`} 
                                onClick={() => handleItemClick('Account settings')}
                            >
                                Account settings
                            </li>
                            </Link>
                        </ul>
                    </div>
                )}
             
                <hr />
               
                <div 
                    className={`text-xs flex justify-between py-6 cursor-pointer ${activeItem === 'language' ? 'text-orange-500' : 'text-[#00353E]'}`}
                >
                    <h1 className="font-semibold text-sm">Trouble Shooting</h1>
                    <Image src="/arrowdown.svg" alt="" width={30} height={30} className='pr-3' />
                </div>

                <hr />
            </div>
        </div>
    );
};

export default SideBar;