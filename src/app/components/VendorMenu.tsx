"use client"
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowBigLeftIcon, ArrowBigRightIcon, ChartArea, ArrowRightLeft, ShieldAlert } from "lucide-react";
import { it } from "node:test";

interface MenuItem {
    icon: string | JSX.Element;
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
                href: "/vendor/dashboard",
            },
            {
                icon: "/group.svg",
                label: "Profile",
                href: "/vendor/profile",
            },
            {
                icon: "/groups.svg",
                label: "Wallet",
                href: "/vendor/wallet",
            },
            {
                icon: "/contract.svg",
                label: "Orders",
                href: "/vendor/orders",
            },
            {
                icon: "/chat_bubble.svg",
                label: "Transactions",
                href: "/vendor/transactions",
            },
            {
                icon: "/account_tree.svg",
                label: "Chats",
                href: "/vendor/chat",
            },
            {
                icon: <ArrowRightLeft size={20} />,
                label: "Rates",
                href: "/vendor/rates",
            },
            {
                icon: <ChartArea size={20} />,
                label: "Analysis",
                href: "/vendor/analysis",
            },
            {
                icon: "/brand_awareness.svg",
                label: "Promotions",
                href: "/vendor/promotions",
            },
            {
                icon: <ShieldAlert size={20} />,
                label: "Security",
                href: "/vendor/security",
            },
            {
                icon: "/clarity_settings-line.svg",
                label: "Settings",
                href: "/vendor/settings",
            },
        ]
    }
];

const VendorMenu = ({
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
                        <ArrowBigLeftIcon />

                    ) : (
                        <ArrowBigRightIcon />

                    )}
                </button>
            </div>

            {/* Menu Sections */}
            <div className="flex-1 px-3">
                {menuItems.map((section) => (
                    <div className="mb-6" key={section.title}>
                        {/* {!isCollapsed && (
                            <h3 className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                {section.title}
                            </h3>
                        )} */}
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
                                            {typeof item.icon === "string" ? (
                                                <Image
                                                    src={item.icon}
                                                    alt={`${item.label} icon`}
                                                    width={20}
                                                    height={20}
                                                    className={`object-contain transition-all duration-200
        ${isActive
                                                            ? 'brightness-0 invert'
                                                            : 'group-hover:brightness-0 group-hover:invert'
                                                        }
      `}
                                                />
                                            ) : (
                                                <div className={`
      transition-all duration-200
      ${isActive ? 'text-white' : 'text-gray-600 group-hover:text-white'}
    `}>
                                                    {item.icon}
                                                </div>
                                            )}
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

export default VendorMenu;