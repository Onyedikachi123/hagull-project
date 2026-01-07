"use client"

import PaymentMethod from "@/app/vendor/settings/PaymentMethod/page";
import SideBar from "@/components/Settings/SideBar";

const Settings =()=>{
    return(
        <>
      <div className="flex bg-white">
        <div className="">
        <PaymentMethod/>
        </div>
        <div className=""></div>

      </div>
        </>
    )
}
export default Settings;