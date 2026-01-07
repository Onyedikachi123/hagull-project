"use client"
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowBigLeftIcon, ArrowBigRightIcon } from "lucide-react";

interface MenuItem {
    icon: string;
    label: string;
    href: string;
}

interface MenuSection {
    title: string;
    items: MenuItem[];
}

const menuItems: MenuSection[] = [
    {
        title: "Menu",
        items: [
            {
                icon: "/dashboard.svg",
                label: "Dashboard",
                href: "/customer/dashboard",
            },
            {
                icon: "/group.svg",
                label: "Profile",
                href: "/customer/profile",
            },
        
            {
                icon: "/chat_bubble.svg",
                label: "Transactions",
                href: "/customer/transactions",
            },
             {
                icon: "/account_balance_wallet.svg",
                label: "Wallet",
                href: "/customer/wallet",
            },
            {
                icon: "/account_tree.svg",
                label: "Chats",
                href: "/customer/chat",
            },
            {
                icon: "/brand_awareness.svg",
                label: "Vendors",
                href: "/customer/vendors",
            },
            // {
            //     icon: "/brand_awareness.svg",
            //     label: "Analysis",
            //     href: "/customer/analysis",
            // },
            // {
            //     icon: "/clarity_settings-line.svg",
            //     label: "Settings",
            //     href: "/customer/settings",
            // },
           
        ]
    }
];

const CustomerMenu = ({ 
    isCollapsed, 
    setIsCollapsed 
}: { 
    isCollapsed: boolean, 
    setIsCollapsed: (value: boolean) => void 
}) => {
    const pathname = usePathname();

    return (
        <div className={`
            text-sm h-full flex flex-col transition-all duration-300
            ${isCollapsed ? 'w-20' : 'w-64'}
        `}>
            {/* Collapse button - visible on desktop only */}
            <div className="hidden md:flex justify-end p-2 mb-2">
                <button 
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="flex items-center justify-center p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label={isCollapsed ? "Expand menu" : "Collapse menu"}
                >
                    {isCollapsed ? (
                        <ArrowBigLeftIcon/>
                      
                    ) : (
                        <ArrowBigRightIcon/>
                       
                    )}
                </button>
            </div>

            {/* Menu Sections */}
            <div className="flex-1 px-3">
                {menuItems.map((section) => (
                    <div className="mb-6" key={section.title}>
                        {!isCollapsed && (
                            <h3 className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                {section.title}
                            </h3>
                        )}
                        <div className="space-y-1">
                            {section.items.map(item => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link 
                                        className={`
                                            group flex items-center gap-3 w-full py-3 px-3 rounded-lg transition-all duration-200
                                            ${isCollapsed ? 'justify-center' : 'justify-start'}
                                            ${isActive 
                                                ? 'bg-[#D47506] text-white shadow-sm' 
                                                : 'text-gray-600 hover:bg-[#D47506] hover:text-white hover:shadow-sm'
                                            }
                                        `}
                                        href={item.href} 
                                        key={item.label}
                                        title={isCollapsed ? item.label : undefined}
                                    >
                                        <div className="w-5 h-5 relative flex-shrink-0">
                                            <Image 
                                                src={item.icon} 
                                                alt={`${item.label} icon`}
                                                width={20}
                                                height={20}
                                                className={`
                                                    object-contain transition-all duration-200
                                                    ${isActive 
                                                        ? 'brightness-0 invert' 
                                                        : 'group-hover:brightness-0 group-hover:invert'
                                                    }
                                                `}
                                            />
                                        </div>
                                        {!isCollapsed && (
                                            <span className="font-medium truncate">{item.label}</span>
                                        )}
                                        
                                        {/* Active indicator */}
                                        {isActive && !isCollapsed && (
                                            <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full flex-shrink-0" />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomerMenu;