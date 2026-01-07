import React from 'react';
import Image from 'next/image';

const ChartMessage = () => {
  return (
    <div className="flex flex-col h-full"> {/* Use full height for scrolling */}
      <div className="flex justify-between px-3">
        <div className="flex gap-4 py-3 items-center">
          <div className="w-8 h-8 relative">
            <Image 
              src="/flower.jpg" 
              layout="fill" 
              objectFit="cover" 
              alt="User" 
              className='rounded-full' 
            />
          </div>
          <p className='text-sm text-[#00353E]'>Martinspet</p>
        </div>
        <div className="">
          <Image src="/searchicon.svg" width={30} height={30} alt="Share" />
        </div>
      </div>
      <hr className='bg-[#B0DFE7]' />

      <div className="flex flex-col gap-4 pt-8 mb-16 overflow-y-auto flex-grow"> {/* Make this area scrollable */}
        {/* Sender's Message */}
        <div className="flex items-start">
          <div className="bg-[#B0DFE7] rounded-tl-full rounded-tr-full rounded-bl-full rounded p-4 max-w-[70%] ml-2">
            Hello, how are you today?
          </div>
        </div>

        {/* Receiver's Message */}
        <div className="flex items-start justify-end">
          <div className="text-white bg-[#0188A0] rounded-tl-full rounded-tr-full rounded-bl-lg rounded-br-full p-4 max-w-[70%] mr-2">
            I am doing good!
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-[#B0DFE7] bg-white py-2 px-3 flex items-center justify-between">
        <input 
          type="text" 
          placeholder="Type a message" 
          className="flex-grow p-2 bg-transparent outline-none"
        />
        <Image src="/share.svg" width={20} height={20} alt="Share" />
      </div>
    </div>
  );
}

export default ChartMessage;