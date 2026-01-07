"use client"
import React, { useState } from 'react';
import { X, Calendar, Filter, Plus } from 'lucide-react';

interface Promotion {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Scheduled' | 'Expired';
}

const PromotionsDashboard: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    promotionType: '',
    targetAudience: 'All Users',
    startDate: '',
    endDate: '',
    details: ''
  });

  const promotions: Promotion[] = [
    {
      id: '1',
      title: 'Holiday Crypto Bonus',
      description: 'Buyers get a 10% Hagull Coin bonus on purchases above $500.',
      startDate: 'Dec 1, 2024',
      endDate: 'Dec 31, 2024',
      status: 'Active'
    },
    {
      id: '2',
      title: 'Vendor Fee Waiver',
      description: 'Vendors with 5+ successful transactions get their platform fee waived for one week.',
      startDate: 'Dec 5, 2024',
      endDate: 'Dec 12, 2024',
      status: 'Active'
    },
    {
      id: '3',
      title: 'New Year Discount',
      description: '15% platform fee discount for all users during New Year\'s Day.',
      startDate: 'Jan 1, 2025',
      endDate: 'Jan 1, 2025',
      status: 'Scheduled'
    },
    {
      id: '4',
      title: 'Black Friday Hagull Coin Sale',
      description: '20% off on Hagull Coin purchases above $1,000.',
      startDate: 'Nov 24, 2024',
      endDate: 'Nov 30, 2024',
      status: 'Expired'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-600';
      case 'Scheduled': return 'text-yellow-600';
      case 'Expired': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-500';
      case 'Scheduled': return 'bg-yellow-500';
      case 'Expired': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTargetAudienceChange = (audience: string) => {
    setFormData(prev => ({ ...prev, targetAudience: audience }));
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    setIsModalOpen(false);
    // Reset form
    setFormData({
      title: '',
      promotionType: '',
      targetAudience: 'All Users',
      startDate: '',
      endDate: '',
      details: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter size={20} />
              Filters
            </button>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Create new promotion
            <Plus size={20} />
          </button>
        </div>

        {/* All Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">All</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {promotions.map((promotion) => (
              <div key={promotion.id} className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{promotion.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{promotion.description}</p>
                  
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Start Date:</span> {promotion.startDate}</p>
                    <p><span className="font-medium">End Date:</span> {promotion.endDate}</p>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-4">
                    <div className={`w-2 h-2 rounded-full ${getStatusDot(promotion.status)}`}></div>
                    <span className={`text-sm font-medium ${getStatusColor(promotion.status)}`}>
                      {promotion.status}
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-2 text-sm">
                  <button className="text-green-600 hover:text-green-700">View Details</button>
                  <span className="text-gray-300">•</span>
                  {promotion.status === 'Expired' ? (
                    <>
                      <button className="text-green-600 hover:text-green-700">View Performance</button>
                      <span className="text-gray-300">•</span>
                      <button className="text-green-600 hover:text-green-700">Duplicate</button>
                    </>
                  ) : promotion.status === 'Scheduled' ? (
                    <>
                      <button className="text-green-600 hover:text-green-700">Edit</button>
                      <span className="text-gray-300">•</span>
                      <button className="text-green-600 hover:text-green-700">Cancel</button>
                    </>
                  ) : (
                    <>
                      <button className="text-green-600 hover:text-green-700">Pause</button>
                      <span className="text-gray-300">•</span>
                      <button className="text-green-600 hover:text-green-700">Edit</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Enter title</h2>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Form */}
              <div className="space-y-6">
                {/* Title */}
                <div>
                  <input
                    type="text"
                    name="title"
                    placeholder="Enter title of promotion"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Promotion Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Promotion type
                  </label>
                  <select
                    name="promotionType"
                    value={formData.promotionType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Enter promotion type</option>
                    <option value="discount">Discount</option>
                    <option value="bonus">Bonus</option>
                    <option value="fee-waiver">Fee Waiver</option>
                    <option value="cashback">Cashback</option>
                  </select>
                </div>

                {/* Target Audience */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Target Audience:
                  </label>
                  <div className="flex gap-6">
                    {['All Users', 'Buyers Only', 'Vendors Only'].map((audience) => (
                      <label key={audience} className="flex items-center">
                        <input
                          type="radio"
                          name="targetAudience"
                          value={audience}
                          checked={formData.targetAudience === audience}
                          onChange={() => handleTargetAudienceChange(audience)}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">{audience}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Start Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                    <Calendar className="absolute right-3 top-2.5 h-5 w-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                {/* End Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                    <Calendar className="absolute right-3 top-2.5 h-5 w-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                {/* Details */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Details
                  </label>
                  <textarea
                    name="details"
                    rows={4}
                    value={formData.details}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Enter promotion details..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  className="w-full bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
                >
                  Create Promotion
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PromotionsDashboard;