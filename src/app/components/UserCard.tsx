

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
    <div className="p-4 flex bg-white rounded-lg">
      <div className="flex flex-col gap-y-1">
        <div className="text-sm text-[#00353E]">{type}</div>
        <div className="text-[#00353E] font-bold text-xl">
          {formattedQuantity}
        </div>
      </div>
    </div>
  );
};

export default UserCard;