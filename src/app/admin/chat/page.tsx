"use client";
import searchMessage from "../../../../public/searchicon.svg";
import Image from 'next/image';
import Chart from '@/components/chat/Chart';
import ChartMessage from "@/components/chat/ChartMessage";

const Chat = () => {   
    return (
        <>
            <div className="flex bg-white h-screen">
                <div className="w-2/4 p-5">
                    <h1 className="py-4">Messages <span className="px-3">(12)</span></h1>
                    <div className="flex items-center gap-2 text-xs rounded-lg ring-[1.5px] ring-gray-300 px-2 bg-gray-200 mb-4">
                        <Image src="/icon.svg" alt="search Icon" width={14} height={14} />
                        <input 
                            type="text" 
                            placeholder="Search Message..." 
                            className="w-[200px] p-2 bg-transparent outline-none"
                        />
                    </div>
                    <div className="overflow-y-auto h-[calc(100vh-150px)]"> {/* Adjust height as needed */}
                        <Chart />
                    </div>
                </div>
                <div className="w-px h-screen bg-[#B0DFE7] flex justify-end" />
                <div className="w-3/4 p-5">
                    <div className="h-full overflow-y-auto"> {/* Make this area scrollable */}
                        <ChartMessage />
                    </div>
                </div>
            </div>   
        </>
    );
}

export default Chat;