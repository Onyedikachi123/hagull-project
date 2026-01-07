

interface UserCardProps {
  type: string;
  quantity: number;
  totalVendor:string;
  percentage:number
}

const AdminUserCard = ({ type, quantity, totalVendor, percentage }: UserCardProps) => {
  // Format the number as currency
  // const formattedQuantity = new Intl.NumberFormat('en-US', {
  //   style: 'currency',
  //   currency: 'USD'
  // }).format(quantity);

  return (
    <div className="py-5 px-2 flex  bg-white rounded-lg   ">
      <div className="flex flex-col   ">
        {/* Type */}
        <div className=" w-full text-lg  text-[#00353E] pb-2 flex justify-between items-center ">
          <p>{type}</p>

        <img src="../../../redforward.svg" alt="" className="w-5 h-5" />
        </div>
        {/* Quantity */}
        <div className="flex gap-4">
          <p className="text-[#00353E] font-bold text-2xl pb-2">{quantity}</p>
          <button className="h-6 bg-[#AAF4C5] text-[#50B442] rounded-2xl px-2 font-medium text-[10px] flex items-center gap-2" >
            
         <img src="../../../adminpusecard.svg" alt="" className="w-5 h-5" />
        {percentage}.23%
          </button>
        </div>
        {/* Total Vendors */}
        <div className="text-[#00353E] font-light text-xs">{totalVendor}</div>
      </div>
    </div>
  );
};

export default AdminUserCard;