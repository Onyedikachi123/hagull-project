"use client"
import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';


const  Analytics = () => {
  // Sample data for charts
  const transactionData = [
    { name: 'Deposits', value: 70, color: '#60A5FA' },
    { name: 'Withdrawals', value: 20, color: '#34D399' },
    { name: 'Refunds', value: 10, color: '#FBBF24' }
  ];

  const revenueData = [
    { name: 'Promotional Fees', value: 10000 },
    { name: 'Hagull Coin Sales', value: 75000 },
    { name: 'Transaction Fees', value: 150000 }
  ];

  const userGrowthData = [
    { day: 1, users: 3000 },
    { day: 7, users: 4200 },
    { day: 14, users: 3800 },
    { day: 21, users: 4500 },
    { day: 28, users: 4800 },
    { day: 35, users: 2800 },
    { day: 42, users: 3200 },
    { day: 49, users: 4000 },
    { day: 56, users: 4200 },
    { day: 63, users: 3500 },
    { day: 70, users: 3800 },
    { day: 77, users: 2200 },
    { day: 84, users: 1800 },
    { day: 90, users: 1500 }
  ];

  const topCoins = [
    { name: 'Bitcoin (BTC)', percentage: '40%' },
    { name: 'Ethereum (ETH)', percentage: '30%' },
    { name: 'Hagull Coin (HGC)', percentage: '20%' },
    { name: 'USDT', percentage: '10%' },
    { name: 'Binance Coin (BNB)', percentage: '8%' },
    { name: 'Ripple (XRP)', percentage: '7%' },
    { name: 'Cardano (ADA)', percentage: '6%' },
    { name: 'Solana (SOL)', percentage: '5%' },
    { name: 'Polkadot (DOT)', percentage: '4%' },
    { name: 'Dogecoin (DOGE)', percentage: '3.5%' },
    { name: 'Litecoin (LTC)', percentage: '3%' }
  ];

  const COLORS = ['#60A5FA', '#34D399', '#FBBF24'];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Total Transactions</h3>
            <p className="text-2xl font-bold text-gray-900">15,234</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Total Revenue</h3>
            <p className="text-2xl font-bold text-gray-900">$1,234,567</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Hagull Coins Purchased</h3>
            <p className="text-2xl font-bold text-gray-900">500,000 HGC</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Active Users</h3>
            <p className="text-2xl font-bold text-gray-900">7,890</p>
          </div>
        </div>

        {/* Second Row Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-2">New Users</h3>
            <p className="text-2xl font-bold text-gray-900">450</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Disputes Resolved</h3>
            <p className="text-2xl font-bold text-gray-900">123</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Transaction Value</h3>
            <p className="text-2xl font-bold text-gray-900">$250</p>
          </div>
        </div>

        {/* Chart Navigation */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium">
              User Growth
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-200">
              Transaction Volume
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-200">
              Revenue Trends
            </button>
          </div>
        </div>

        {/* User Growth Chart */}
        <div className="bg-white rounded-lg p-6 shadow-sm mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">User Growth</h3>
            <span className="text-sm text-gray-500">Last 90 Days</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="users" 
                  stroke="#60A5FA" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Transaction Breakdown */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Transaction Breakdown</h3>
            <div className="flex flex-col md:flex-row items-center">
              <div className="w-48 h-48 mb-4 md:mb-0 md:mr-6">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={transactionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {transactionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1">
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-400 rounded-full mr-3"></div>
                    <span className="text-sm text-gray-600">Deposits: 70%</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-400 rounded-full mr-3"></div>
                    <span className="text-sm text-gray-600">Withdrawals: 20%</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full mr-3"></div>
                    <span className="text-sm text-gray-600">Refunds: 10%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Top Coins Traded */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Coins Traded</h3>
            <div className="space-y-3">
              {topCoins.map((coin, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{coin.name}</span>
                  <span className="text-sm font-medium text-gray-900">{coin.percentage}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Vendor Performance */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Vendor Performance</h3>
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Top Vendors (By Transaction Volume):</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">1. Chukwu Emeka</span>
                    <span className="text-sm font-medium">$25,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">2. Emily Johnson</span>
                    <span className="text-sm font-medium">$20,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">3. Ngozi Eze</span>
                    <span className="text-sm font-medium">$18,750</span>
                  </div>
                </div>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Average Vendor Fee Collected (Monthly):</span>
                  <span className="text-sm font-medium">$5,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Vendors with Pending KYC:</span>
                  <span className="text-sm font-medium text-orange-600">12</span>
                </div>
              </div>
            </div>

            {/* Dispute Management */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Dispute Management</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Disputes This Month:</span>
                  <span className="text-sm font-medium">45</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Resolved Disputes:</span>
                  <span className="text-sm font-medium text-green-600">40 (89%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Pending Disputes:</span>
                  <span className="text-sm font-medium text-orange-600">5</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Revenue Breakdown */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Breakdown</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#1F2937" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Promotion Analytics */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Promotion Analytics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Active Promotions:</span>
                  <span className="text-sm font-medium">3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Users Participating in Promotions:</span>
                  <span className="text-sm font-medium">1,200</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Revenue Generated Through Promotions:</span>
                  <span className="text-sm font-medium text-green-600">$45,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default  Analytics;