import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface Vendor {
  id: number;
  name: string;
  crypto: string;
  price: string;
  change: string;
  chartData: { value: number }[];
}

const generateChartData = () => {
  return Array.from({ length: 20 }, () => ({
    value: Math.random() * 100 + 50
  }));
};

const vendors: Vendor[] = [
  { id: 1, name: 'Kachi', crypto: 'BTC', price: '$54264.55', change: '2.20%', chartData: generateChartData() },
  { id: 2, name: 'Chen', crypto: 'BTC', price: '$54191.06', change: '2.20%', chartData: generateChartData() },
  { id: 3, name: 'Maria', crypto: 'BTC', price: '$54267.59', change: '2.20%', chartData: generateChartData() },
  { id: 4, name: 'John', crypto: 'BTC', price: '$54198.06', change: '2.20%', chartData: generateChartData() },
];

const VendorsTable: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto bg-white p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Vendors</h1>
      
      <div className="space-y-1">
        {vendors.map((vendor) => (
          <div
            key={vendor.id}
            className="flex items-center justify-between py-4 px-6 hover:bg-gray-50 transition border-b border-gray-100"
          >
            {/* Vendor Name */}
            <div className="flex items-center gap-4 w-32">
              <span className="text-gray-900 font-semibold text-lg">
                {vendor.name}
              </span>
            </div>

            {/* Bitcoin Icon */}
            <div className="w-16 flex justify-center">
              <div className="w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center">
                <span className="text-white font-bold text-lg">₿</span>
              </div>
            </div>

            {/* Crypto Type */}
            <div className="w-24">
              <span className="text-gray-700 font-medium">{vendor.crypto}</span>
            </div>

            {/* Price */}
            <div className="w-36 text-right">
              <span className="text-gray-900 font-semibold">
                {vendor.price}
              </span>
            </div>

            {/* Chart */}
            <div className="w-32 h-12">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={vendor.chartData}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#F59E0B"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Change Percentage */}
            <div className="w-24 flex items-center gap-1">
              <span className="text-green-500 text-lg">↗</span>
              <span className="text-green-500 font-semibold">
                {vendor.change}
              </span>
            </div>

            {/* Buy Button */}
            <div className="w-24 flex justify-end">
              <button className="px-6 py-2  text-blue-600 font-semibold rounded-lg hover:bg-blue-700 transition">
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VendorsTable;