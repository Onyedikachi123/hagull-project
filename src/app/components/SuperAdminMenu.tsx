"use client"
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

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
                href: "/admin/dashboard",
            },
            {
                icon: "/group.svg",
                label: "Profile",
                href: "/admin/profile",
            },
            {
                icon: "/groups.svg",
                label: "Accounts",
                href: "/admin/accounts",
            },
           
            {
                icon: "/contract.svg",
                label: "Transaction",
                href: "/admin/transactions",
            },
            {
                icon: "/chat_bubble.svg",
                label: "Chat",
                href: "/admin/chat",
            },
            {
                icon: "account_tree.svg",
                label: "Rates",
                href: "/admin/rates",
            },
           
           
            {
                icon: "/encypted.svg",
                label: "Security",
                href: "/admin/analysis",
            },
            {
                icon: "/brand_awareness.svg",
                label: "Promotions",
                href: "/admin/promotions",
            },
            {
                icon: "/clarity_settings-line.svg",
                label: "Analytics",
                href: "/admin/analytics",
            },
           
        ]
    }
];

const SuperAdminMenu = () => {
    const pathname = usePathname();

    return (
        <div className="text-sm">
            {menuItems.map((section) => (
                <div className="flex flex-col gap-3 " key={section.title}>
                    {section.items.map(item => {
                        const isActive = pathname === item.href;
                        return (
                            <Link 
                                className={`
                                    group flex items-center justify-start gap-4 w-full py-2 px-4 rounded-lg transition-all duration-200
                                    ${isActive 
                                        ? 'bg-[#D47506] text-white' 
                                        : 'text-gray-500 hover:bg-[#D47506] hover:text-white'
                                    }
                                `}
                                href={item.href} 
                                key={item.label}
                            >
                                <div className="w-5 h-5 md:pl-14 relative flex-shrink-0">
                                    <Image 
                                        src={item.icon} 
                                        alt={`${item.label} icon`}
                                        fill
                                        className={`
                                            object-contain transition-all duration-200
                                            ${isActive 
                                                ? 'brightness-0 invert' 
                                                : 'group-hover:brightness-0 group-hover:invert'
                                            }
                                        `}
                                    />
                                </div>
                                <span className="hidden lg:block">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            ))}
        </div>
    );
};

export default SuperAdminMenu;