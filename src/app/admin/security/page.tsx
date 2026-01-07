"use client"

import React, { useState } from 'react';
import { Filter, Shield, AlertTriangle, Lock, Activity, Eye, Check, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

// Mock data for the chart
const chartData = [
  { date: '13 oct', value: 2800 },
  { date: '14 oct', value: 4200 },
  { date: '15 oct', value: 3800 },
  { date: '16 oct', value: 4800 },
  { date: '17 oct', value: 2400 },
  { date: '18 oct', value: 3200 },
  { date: '19 oct', value: 1800 },
  { date: '20 oct', value: 5200 },
];

// Types
interface Alert {
  id: string;
  time: string;
  type: string;
  description: string;
  category: 'suspicious' | 'fraud' | 'transaction';
}

// Mock alerts data
const alertsData: Alert[] = [
  {
    id: 'Alert 001',
    time: '7:45 PM',
    type: 'Potential Phishing Attempt',
    description: 'Suspicious email sent to Buyer Jane Doe by Vendor Mike Okoro.',
    category: 'suspicious'
  },
  {
    id: 'Alert 002',
    time: '5:03 PM',
    type: 'High-Risk Transaction',
    description: 'Buyer Sarah Lee attempted a withdrawal of 3 BTC flagged as unusual.',
    category: 'fraud'
  },
  {
    id: 'Alert 003',
    time: '7:45 PM',
    type: 'Potential Phishing Attempt',
    description: 'Suspicious email sent to Buyer Jane Doe by Vendor Mike Okoro.',
    category: 'suspicious'
  },
  {
    id: 'Alert 004',
    time: '5:03 PM',
    type: 'High-Risk Transaction',
    description: 'Buyer Sarah Lee attempted a withdrawal of 3 BTC flagged as unusual.',
    category: 'fraud'
  },
  {
    id: 'Alert 005',
    time: '7:45 PM',
    type: 'Potential Phishing Attempt',
    description: 'Suspicious email sent to Buyer Jane Doe by Vendor Mike Okoro.',
    category: 'suspicious'
  }
];

// Tab component
const TabButton = ({ 
  active, 
  onClick, 
  icon: Icon, 
  label, 
  color = 'red' 
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
  color?: string;
}) => {
  const colorClasses = {
    red: active ? 'bg-red-100 text-red-700 border-red-200' : 'bg-gray-100 text-gray-600 border-gray-200',
    yellow: active ? 'bg-yellow-100 text-yellow-700 border-yellow-200' : 'bg-gray-100 text-gray-600 border-gray-200',
    green: active ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200',
    blue: active ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-gray-100 text-gray-600 border-gray-200'
  };

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg border flex items-center gap-2 font-medium transition-all ${colorClasses[color as keyof typeof colorClasses]}`}
    >
      <Icon size={16} />
      {label}
    </button>
  );
};

// Alert row component
const AlertRow = ({ alert }: { alert: Alert }) => {
  const [action, setAction] = useState<'pending' | 'approved' | 'blocked' | 'declined'>('pending');

  const handleApprove = () => setAction('approved');
  const handleBlock = () => setAction('blocked');
  const handleDecline = () => setAction('declined');
  const handleView = () => {
    // In a real app, this would navigate to a detailed view
    console.log('Viewing alert:', alert.id);
  };

  const getActionButtons = () => {
    if (action === 'approved') {
      return <span className="text-green-600 font-medium">Approved</span>;
    }
    if (action === 'blocked') {
      return <span className="text-red-600 font-medium">Blocked</span>;
    }
    if (action === 'declined') {
      return <span className="text-red-600 font-medium">Declined</span>;
    }

    if (alert.category === 'fraud') {
      return (
        <div className="flex gap-2">
          <button
            onClick={handleApprove}
            className="px-3 py-1 text-green-600 hover:bg-green-50 rounded font-medium"
          >
            Approve
          </button>
          <button
            onClick={handleDecline}
            className="px-3 py-1 text-red-600 hover:bg-red-50 rounded font-medium"
          >
            Decline
          </button>
        </div>
      );
    }

    return (
      <div className="flex gap-2">
        <button
          onClick={handleView}
          className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded font-medium"
        >
          View
        </button>
        <button
          onClick={handleBlock}
          className="px-3 py-1 text-red-600 hover:bg-red-50 rounded font-medium"
        >
          Block
        </button>
      </div>
    );
  };

  return (
    <div className="border-b border-gray-100 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <span className="text-blue-600 font-medium">{alert.id}</span>
        <span className="text-gray-600">{alert.time}</span>
        <span className="font-medium text-gray-900">{alert.type}</span>
        <span className="text-gray-600 italic max-w-md truncate">{alert.description}</span>
      </div>
      <div className="flex items-center gap-2">
        {getActionButtons()}
      </div>
    </div>
  );
};

// Main Dashboard Component
const FraudDashboard = () => {
  const [activeTab, setActiveTab] = useState<'suspicious' | 'fraud' | '2fa' | 'system'>('suspicious');

  const filteredAlerts = alertsData.filter(alert => {
    if (activeTab === 'suspicious') return alert.category === 'suspicious';
    if (activeTab === 'fraud') return alert.category === 'fraud';
    return alert.category === 'transaction';
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Security Dashboard</h1>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
              <Filter size={16} />
              Filters
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-3">
            <TabButton
              active={activeTab === 'suspicious'}
              onClick={() => setActiveTab('suspicious')}
              icon={Shield}
              label="Suspicious Activities"
              color="red"
            />
            <TabButton
              active={activeTab === 'fraud'}
              onClick={() => setActiveTab('fraud')}
              icon={AlertTriangle}
              label="Fraud Alerts"
              color="yellow"
            />
            <TabButton
              active={activeTab === '2fa'}
              onClick={() => setActiveTab('2fa')}
              icon={Lock}
              label="2FA Management"
              color="green"
            />
            <TabButton
              active={activeTab === 'system'}
              onClick={() => setActiveTab('system')}
              icon={Activity}
              label="System Health"
              color="blue"
            />
          </div>
        </div>

        {/* Alerts List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="p-6">
            {filteredAlerts.length > 0 ? (
              filteredAlerts.map((alert) => (
                <AlertRow key={alert.id} alert={alert} />
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                No alerts found for this category
              </div>
            )}
          </div>
        </div>

        {/* Analytics Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Analytics</h2>
            
            {/* Stats */}
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Flagged activities resolved</h3>
              <div className="flex gap-8">
                <div>
                  <div className="text-sm text-blue-600 font-medium mb-1">Total users</div>
                  <div className="text-2xl font-bold text-gray-900">432</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 font-medium mb-1">Active users</div>
                  <div className="text-2xl font-bold text-gray-900">300</div>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis 
                    dataKey="date" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6B7280' }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6B7280' }}
                    tickFormatter={(value) => `${value/1000}K`}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FraudDashboard;