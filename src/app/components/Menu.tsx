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
        href: "/dashboard",
      },
      {
        icon: "/group.svg",
        label: "Profile",
        href: "/profile",
      },
      {
        icon: "/account_balance_wallet.svg",
        label: "Wallet",
        href: "/wallet",
      },
      {
        icon: "garden_cart.svg",
        label: "Orders",
        href: "/orders",
      },
      {
        icon: "/contract.svg",
        label: "Transaction",
        href: "/transactions",
      },
      {
        icon: "/chat_bubble.svg",
        label: "Chat",
        href: "/chat",
      },
      {
        icon: "/bid_landscape.svg",
        label: "Analysis",
        href: "/analysis",
      },
      {
        icon: "/brand_awareness.svg",
        label: "Promotions",
        href: "/promotions",
      },
      {
        icon: "/clarity_settings-line.svg",
        label: "Settings",
        href: "/settings",
      },
      {
        icon: "/logout.svg",
        label: "Log out",
        href: "/",
      },
    ],
  },
];

const Menu = () => {
  const pathname = usePathname();

  return (
    <div className="h-full">
      {menuItems.map((section) => (
        // <div
        //   className="flex flex-col gap-3 h-full last:items-stretch"
        //   key={section.title}
        // >
        //   {section.items.map((item) => {
        //     const isActive = pathname === item.href;
        //     return (
        //       <Link
        //         className={`
        //           group flex items-center justify-start gap-3 w-full py-2 px-4 md:pl-10 rounded-lg rounded-ss-none rounded-es-none transition-all duration-200
        //           ${
        //             isActive
        //               ? "bg-[#D47506] text-white"
        //               : "text-gray-500 hover:bg-[#D47506] hover:text-white"
        //           }
        //         `}
        //         href={item.href}
        //         key={item.label}
        //       >
        //         <div className="w-5 h-5 relative flex-shrink-0">
        //           <Image
        //             src={item.icon}
        //             alt={`${item.label} icon`}
        //             fill
        //             className={`
        //                                     object-contain transition-all duration-200
        //                                     ${
        //                                       isActive
        //                                         ? "brightness-0 invert"
        //                                         : "group-hover:brightness-0 group-hover:invert"
        //                                     }
        //                                 `}
        //           />
        //         </div>
        //         <span className="text-sm hidden lg:block">{item.label}</span>
        //       </Link>
        //     );
        //   })}
        // </div>
        <div className="flex flex-col h-full" key={section.title}>
          <div className="flex flex-col gap-3 flex-1">
            {section.items.slice(0, -1).map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  className={`
            group flex items-center justify-start gap-3 w-full py-2 px-4 md:pl-10 rounded-lg rounded-ss-none rounded-es-none transition-all duration-200
            ${
              isActive
                ? "bg-[#D47506] text-white"
                : "text-gray-500 hover:bg-[#D47506] hover:text-white"
            }
          `}
                  href={item.href}
                  key={item.label}
                >
                  <div className="w-5 h-5 relative flex-shrink-0">
                    <Image
                      src={item.icon}
                      alt={`${item.label} icon`}
                      fill
                      className={`
                object-contain transition-all duration-200
                ${
                  isActive
                    ? "brightness-0 invert"
                    : "group-hover:brightness-0 group-hover:invert"
                }
              `}
                    />
                  </div>
                  <span className="text-sm">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Last link goes here */}
          <div className="mt-auto">
            {section.items.slice(-1).map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  className={`
            group flex items-center justify-start gap-3 w-full py-2 px-4 md:pl-10 rounded-lg rounded-ss-none rounded-es-none transition-all duration-200
            ${
              isActive
                ? "bg-[#D47506] text-white"
                : "text-gray-500 hover:bg-[#D47506] hover:text-white"
            }
          `}
                  href={item.href}
                  key={item.label}
                >
                  <div className="w-5 h-5 relative flex-shrink-0">
                    <Image
                      src={item.icon}
                      alt={`${item.label} icon`}
                      fill
                      className={`
                object-contain transition-all duration-200
                ${
                  isActive
                    ? "brightness-0 invert"
                    : "group-hover:brightness-0 group-hover:invert"
                }
              `}
                    />
                  </div>
                  <span className="text-sm hidden lg:block">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Menu;