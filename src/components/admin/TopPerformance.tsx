import React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Define interfaces for our data structure
interface VendorPerformance {
  id: string;
  name: string;
  role: string;
  isOnline: boolean;
  totalCoinsRemitted: string;
  totalTransactions: number;
  totalEarnings: string;
  mostPopularCrypto: string;
  recentTransaction: string;
  imageUrl: string;
}

// Sample data - you would typically fetch this from an API
const vendorData: VendorPerformance[] = [
  {
    id: '1',
    name: 'John Taylor',
    role: 'Vendor',
    isOnline: true,
    totalCoinsRemitted: '5.4 BTC',
    totalTransactions: 35,
    totalEarnings: '$150,000 USD',
    mostPopularCrypto: 'BTC',
    recentTransaction: '1.5 BTC remitted to Rachel Smith',
    imageUrl: '/flower.jpg'
  },
  {
    id: '2',
    name: 'Funke Adewale ',
    role: 'Buyer',
    isOnline: true,
    totalCoinsRemitted: '5.5 BTC',
    totalTransactions: 40,
    totalEarnings: '$15,000 USD',
    mostPopularCrypto: 'BTC',
    recentTransaction: '1.5 BTC remitted to Rachel Smith',
    imageUrl: '/flower.jpg'
  },
  {
    id: '3',
    name: 'John Taylor',
    role: 'Vendor',
    isOnline: true,
    totalCoinsRemitted: '5.4 BTC',
    totalTransactions: 35,
    totalEarnings: '$155,000 USD',
    mostPopularCrypto: 'BTC',
    recentTransaction: '1.5 BTC remitted to Rachel Smith',
    imageUrl: '/flower.jpg'
  },
  // Add other vendor data here
];

const TopPerformance: React.FC = () => {
  return (
    <Card className="bg-white rounded-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Top Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {vendorData.map((vendor) => (
            <div key={vendor.id} className="border rounded">
              <div className="relative w-full h-36">
                <Image
                  src={vendor.imageUrl}
                  alt={`${vendor.name}'s profile`}
                  fill
                  className="rounded-t object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={false}
                />
              </div>
              <div className="grid space-y-3 py-4 px-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-xs text-[#00353E]">
                    {vendor.name} . <span className="font-light">{vendor.role}</span>
                  </h3>
                  <p className="text-[#118331] font-semibold text-xs">
                    {vendor.isOnline ? 'Online' : 'Offline'}
                  </p>
                </div>
                
                {/* Performance Metrics */}
                <VendorMetric
                  label="Total Coins Remitted"
                  value={vendor.totalCoinsRemitted}
                />
                <VendorMetric
                  label="Total Transaction"
                  value={`${vendor.totalTransactions} completed transactions`}
                />
                <VendorMetric
                  label="Total earnings"
                  value={vendor.totalEarnings}
                />
                <VendorMetric
                  label="Most Popular Crypto"
                  value={vendor.mostPopularCrypto}
                />
                <VendorMetric
                  label="Recent Transaction"
                  value={vendor.recentTransaction}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

// Helper component for consistent metric display
interface VendorMetricProps {
  label: string;
  value: string;
}

const VendorMetric: React.FC<VendorMetricProps> = ({ label, value }) => (
  <h2 className="font-semibold text-xs text-[#00353E]">
    {label}: <span className="font-light">{value}</span>
  </h2>
);

export default TopPerformance;