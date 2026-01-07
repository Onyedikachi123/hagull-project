 "use client"

import React, { useState } from 'react';
import Modal from '@/components/Modal';
import { Circle, CheckCircle, Printer, MoreVertical, UserCircle, Ban, Edit2 } from 'lucide-react';


type OrderStatus = 'inProgress' | 'Completed';
type KYCStatus = 'Pending' | 'Active' | 'Verified';
type OrderRole = 'Vendor' | 'Buyer';

interface Order {
  userId: string;
  name: string;
  userName: string;
  role: OrderRole;
  accountStatus: OrderStatus;
  kycStatus: KYCStatus;
  lastActivity: string;

}

// Filter tabs component
// const FilterTabs = ({ totalOrders, selectedFilter, onFilterChange }: { 
//   totalOrders: number;
//   selectedFilter: string;
//   onFilterChange: (filter: string) => void;
// }) => {
//   const filters = [
//     { label: `All(${totalOrders})`, value: 'all' },
//     { label: 'In Progress', value: 'inProgress' },
//     { label: 'Completed', value: 'completed' }
//   ];

//   return (
//     <div className="flex gap-4 p-4">
//       {filters.map((filter) => (
//         <button
//           key={filter.value}
//           onClick={() => onFilterChange(filter.value)}
//           className={`rounded-full p-2 transition-colors ${
//             selectedFilter === filter.value
//               ? 'bg-[#118331] text-white'
//               : 'bg-white text-gray-700 hover:bg-gray-100'
//           }`}
//         >
//           {filter.label}
//         </button>
//       ))}
//     </div>
//   );
// };

// Table Header component
const TableHeader = () => (
  <thead>
    <tr className="bg-gray-50">
      <th className="px-6 py-4 text-sm font-medium text-gray-700 text-left">
        User ID
      </th>
      <th className="px-6 py-4 text-sm font-medium text-gray-700 text-left">
        Name
      </th>
      <th className="px-6 py-4 text-sm font-medium text-gray-700 text-left">
        Username
      </th>
      <th className="px-6 py-4 text-sm font-medium text-gray-700 text-left">
        Role
      </th>
      <th className="px-6 py-4 text-sm font-medium text-gray-700 text-left">
        KYC Status
      </th>
      <th className="px-6 py-4 text-sm font-medium text-gray-700 text-left">
        Last Activity
      </th>
      <th className="px-6 py-4 text-sm font-medium text-gray-700 text-left">
        Actions
      </th>
    </tr>
  </thead>
);

// KYC Status component with appropriate colors
const KYCStatusBadge = ({ status }: { status: KYCStatus }) => {
  const statusStyles = {
    Pending: "bg-yellow-100 text-yellow-800",
    Active: "bg-blue-100 text-blue-800",
    Verified: "bg-green-100 text-green-800"
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm ${statusStyles[status]}`}>
      {status}
    </span>
  );
};


// Actions Menu Component
const ActionModal = ({ 
    isOpen,
    onClose,
    onViewProfile,
    onBan,
    onEdit 
  }: { 
    isOpen: boolean;
    onClose: () => void;
    onViewProfile: () => void;
    onBan: () => void;
    onEdit: () => void;
  }) => {
    const handleAction = (action: () => void) => {
      action();
      onClose();
    };
  
    return (
      <Modal open={isOpen} onClose={onClose} title="Actions">
        <div className="p-4 space-y-2">
          <button 
            onClick={() => handleAction(onViewProfile)}
            className="w-full text-left px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          >
            <UserCircle className="w-4 h-4" />
            View Profile
          </button>
          <button 
            onClick={() => handleAction(onEdit)}
            className="w-full text-left px-4 py-2 flex items-center gap-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
          >
            <Edit2 className="w-4 h-4" />
            Edit
          </button>
          <button 
            onClick={() => handleAction(onBan)}
            className="w-full text-left px-4 py-2 flex items-center gap-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
          >
            <Ban className="w-4 h-4" />
            Ban User
          </button>
        </div>
      </Modal>
    );
  };
  
  // Update OrderRow component
  const OrderRow = ({ order }: { order: Order }) => {
    const [isActionsModalOpen, setIsActionsModalOpen] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isBanModalOpen, setIsBanModalOpen] = useState(false);
  
    const handleBanUser = () => {
      setIsBanModalOpen(true);
    };
  
    return (
      <tr className="text-[#0A0D14] px-6">
        <td className="px-6 py-6 text-sm">{order.userId}</td>
        <td className="px-1 py-6 text-sm">{order.name}</td>
        <td className="px-6 py-6 text-sm">{order.userName}</td>
        <td className="px-6 py-6 text-sm">{order.role}</td>
        <td className="px-6 py-6 text-sm">
          <KYCStatusBadge status={order.kycStatus} />
        </td>
        <td className="px-6 py-6 text-sm">{order.lastActivity}</td>
        <td className="px-6 py-6 text-sm">
            <p className='text-green-700'>View Profile</p>
            <p className="text-red-700">Edit</p>
            <p className="text-blue-600">Ban</p>
         
        </td>
  
        <ActionModal 
          isOpen={isActionsModalOpen}
          onClose={() => setIsActionsModalOpen(false)}
          onViewProfile={() => setIsProfileModalOpen(true)}
          onBan={handleBanUser}
          onEdit={() => setIsEditModalOpen(true)}
        />
  
        {/* <ProfileModal 
          order={order}
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
        />
  
        <EditModal 
          order={order}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
        /> */}
  
        <Modal 
          open={isBanModalOpen} 
          onClose={() => setIsBanModalOpen(false)}
          title="Ban User"
        >
          <div className="p-6">
            <p className="text-gray-700 mb-4">Are you sure you want to ban this user? This action cannot be undone.</p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setIsBanModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Handle ban logic here
                  setIsBanModalOpen(false);
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
              >
                Ban User
              </button>
            </div>
          </div>
        </Modal>
      </tr>
    );
  };

// Sample data
const SAMPLE_ORDERS: Order[] = [
  {
    userId: "001234",
    name: "Martispet Purchased BTC",
    userName: 'Ayodele_n',
    role: 'Vendor',
    accountStatus: "inProgress",
    kycStatus: "Pending",
    lastActivity: "3 hours ago",
  },
  {
    userId: "001235",
    name: "John Smith",
    userName: 'john_s',
    role: 'Buyer',
    accountStatus: "Completed",
    kycStatus: "Active",
    lastActivity: "2 days ago",
  },
  {
    userId: "001236",
    name: "Sarah Wilson",
    userName: 'sarah_w',
    role: 'Vendor',
    accountStatus: "inProgress",
    kycStatus: "Verified",
    lastActivity: "1 hour ago",
  },
  {
    userId: "001237",
    name: "Sarah Wilson",
    userName: 'sarah_w',
    role: 'Vendor',
    accountStatus: "inProgress",
    kycStatus: "Verified",
    lastActivity: "5 hours ago",
  },
  {
    userId: "001238",
    name: "Sarah Wilson",
    userName: 'sarah_w',
    role: 'Vendor',
    accountStatus: "inProgress",
    kycStatus: "Verified",
    lastActivity: "1 hour ago",
  },
  {
    userId: "001239",
    name: "Sarah Wilson",
    userName: 'sarah_w',
    role: 'Vendor',
    accountStatus: "inProgress",
    kycStatus: "Verified",
    lastActivity: "10 minutes ago",
  }
];

// Main Accounts component
const Accounts = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const handleFilterChange = (filter: string) => {
    setSelectedFilter(filter);
  };

  return (
    <div>
      {/* <FilterTabs 
        totalOrders={SAMPLE_ORDERS.length} 
        selectedFilter={selectedFilter}
        onFilterChange={handleFilterChange}
      /> */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-full divide-y divide-[#E2E4E9] bg-white rounded-lg">
          <TableHeader />
          <tbody className="divide-y divide-[#E2E4E9]">
            {SAMPLE_ORDERS.map((order) => (
              <OrderRow key={order.userId} order={order} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Accounts;