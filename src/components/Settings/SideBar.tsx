"use client";

import Image from 'next/image';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';

const SideBar = () => {
    // Set default active item to 'payment-methods'
    const [activeItem, setActiveItem] = useState<string>('payment-methods');

    const handleItemClick = (item: string) => {
        setActiveItem(item);
    };

    return (
        <div className="sticky top-0 pl-12 pt-12 h-screen">
            <div className="flex flex-col">
                <Link href='/settings/PaymentMethod'>
                    <div 
                        className={`flex justify-between py-6 cursor-pointer ${activeItem === 'payment-methods' ? 'text-orange-500' : 'text-[#00353E]'}`}
                        onClick={() => handleItemClick('payment-methods')}
                    >
                        <h1 className="font-semibold text-sm">Payment Method</h1>
                       
                    </div>
                </Link>
                <hr />
                <Link href='/settings/RelevantDocuments'>
                    <div 
                        className={`flex justify-between py-6 cursor-pointer ${activeItem === 'relevant-documents' ? 'text-orange-500' : 'text-[#00353E]'}`}
                        onClick={() => handleItemClick('relevant-documents')}
                    >
                        <h1 className="font-semibold text-sm">Relevant Documents</h1>
                        <Image src="/arrowdown.svg" alt="" width={30} height={30} className='pr-3' />
                    </div>
                </Link>
                <hr />
                <Link href='/settings/Language'>
                    <div 
                        className={`flex justify-between py-6 cursor-pointer ${activeItem === 'language' ? 'text-orange-500' : 'text-[#00353E]'}`}
                        onClick={() => handleItemClick('language')}
                    >
                        <h1 className="font-semibold text-sm">Language</h1>
                        <Image src="/arrowdown.svg" alt="" width={30} height={30} className='pr-3' />
                    </div>
                </Link>
                <hr />
            </div>
        </div>
    );
};

export default SideBar;