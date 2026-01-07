"use client"
import React, { useState } from 'react';

// Define the type for a FAQ item
interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const HelpCenter: React.FC = () => {
  // Define the FAQ data with strong typing
  const faqLists: FAQItem[] = [
    {
      id: 1,
      question: "What is Hagull?",
      answer: "Hagull is a blockchain/web 3 dashboard web app designed to help vendors manage their accounts, utilize the platform efficiently, and understand escrow and payment processes."
    },
    {
      id: 2,
      question: "How do I create an account on Hagull?",
      answer: 'To create an account, click on the "Sign Up" button on the homepage. Fill in your details, verify your email, and complete the registration process.'
    },
    {
      id: 3,
      question: "How do I manage my account settings?",
      answer: 'Navigate to the "Account Settings" section in your dashboard. Here you can update your personal information, change your password, and manage notification preferences.'
    },
    {
      id: 4,
      question: "How do I list my products/services on Hagull?",
      answer: 'Go to the "Listings" section of your dashboard and click on "Add New Listing." Fill in the required details, upload images, and set your pricing. Once submitted, your listing will be reviewed and published.'
    },
    {
      id: 5,
      question: "What is the escrow process and how does it work?",
      answer: 'Hagull uses an escrow service to ensure secure transactions. When a buyer makes a purchase, the payment is held in escrow until the buyer confirms receipt of the product/service. Once confirmed, the funds are released to the vendor.'
    },
    {
      id: 6,
      question: "How can I track my orders?",
      answer: 'In the "Orders" section of your dashboard, you can view all your incoming and outgoing orders, track their status, and manage shipments.'
    },
    {
      id: 7,
      question: "How do I withdraw my earnings?",
      answer: 'Go to the "Earnings" section and click on "Withdraw." Select your preferred withdrawal method, enter the amount, and confirm the transaction. Your funds will be transferred according to the chosen method.'
    },
    {
      id: 8,
      question: "What payment methods are accepted on Hagull?",
      answer: 'Hagull accepts various payment methods, including credit/debit cards, bank transfers, and cryptocurrencies.'
    },
    {
      id: 9,
      question: "How do I contact customer support?",
      answer: 'For any issues or inquiries, go to the "Help Center" and click on "Contact Us." Fill out the form with your query, and our support team will get back to you within 24 hours.'
    },
    {
      id: 10,
      question: "What should I do if I encounter a technical issue?",
      answer: 'First, check the "Troubleshooting" section in the Help Center for common issues and solutions. If the problem persists, contact customer support.'
    }
  ];

  // State to manage expanded/collapsed FAQ items
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  // Toggle the expanded state of a FAQ item
  const toggleItem = (id: number) => {
    setExpandedItems(prev => 
      prev.includes(id) 
        ? prev.filter(itemId => itemId !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="">
        {/* Sidebar */}
      

        {/* FAQ Content */}
        <div className="w-[617px] px-8">
          <h2 className="text-3xl font-semibold pb-4 text-[#00353E]">FAQs</h2>
          
          <div className="space-y-4">
            {faqLists.map((faqItem) => (
              <div 
                key={faqItem.id} 
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div 
                  onClick={() => toggleItem(faqItem.id)}
                  className="p-4 flex justify-between items-center cursor-pointer hover:bg-gray-50"
                >
                  <div className="flex items-center">
                    <span className="mr-4 text-[#00353E] text-sm font-semibold">{faqItem.id}.</span>
                    <h3 className="text-sm font-medium text-[#00353E]">{faqItem.question}</h3>
                  </div>
                  <svg 
                    className={`w-6 h-6 transition-transform ${
                      expandedItems.includes(faqItem.id) ? 'rotate-180' : ''
                    }`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M19 9l-7 7-7-7" 
                    />
                  </svg>
                </div>
                
                {expandedItems.includes(faqItem.id) && (
                  <div className="p-4 bg-gray-50 text-[#00353E] font-light text-sm">
                    {faqItem.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;