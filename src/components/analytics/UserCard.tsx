

interface UserCardProps {
  type: string;
  quantity: number;
}

const UserCard = ({ type, quantity }: UserCardProps) => {
  // Format the number as currency
  const formattedQuantity = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(quantity);

  return (
    <div className="py-2 px-2 flex  bg-[#DEDEDE] rounded-lg  w-[250px] ">
      <div className="flex  items-center justify-center gap-3   ">
        {/* Type */}
        <div className="text-base  text-[#00353E] pb-">{type}</div>
        {/* Quantity */}
        <div className="text-[#00353E] font-bold text-base">{formattedQuantity}</div>
      </div>
    </div>
  );
};

export default UserCard;