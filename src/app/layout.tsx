import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import UserRoleHandler from "@/components/UserRoleHandler";
import { ToastContainer } from "react-toastify";
import CookieWrapper from "@/components/CookieWrapper";
import "react-toastify/dist/ReactToastify.css";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hagull Dashboard",
  description: "Admin dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="bg-gray-100 ">
          <UserRoleHandler>
            {children}
            <CookieWrapper />

            {/* ✅ NEW: ToastContainer added for global toast support */}
            <ToastContainer
              position="top-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
          </UserRoleHandler>
        </div>
      </body>
    </html>
  );
}
