// app/settings/layout.tsx

import SideBar from '@/components/HelpCenter/SideBar';
import React from 'react';


const SettingsLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex bg-white">
            <div className="w-[316px]  border-r">
            <SideBar />
            </div>
          
            <div className="flex-grow p-6 w-[617px]"> 
                {children}
            </div>
        </div>
    );
};

export default SettingsLayout;