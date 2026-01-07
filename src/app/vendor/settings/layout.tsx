// app/settings/layout.tsx

import SideBar from '@/components/Settings/SideBar';
import React from 'react';


const SettingsLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex bg-white">
            <div className="w-1/3  border-r">
            <SideBar />
            </div>
          
            <div className="flex-grow p-6"> 
                {children}
            </div>
        </div>
    );
};

export default SettingsLayout;