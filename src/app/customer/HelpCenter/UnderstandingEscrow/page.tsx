'use client'

import React from 'react';
import Head from 'next/head';

const UnderstandingEscrow: React.FC = () => {
  return (
    <div className="min-h-screen pb-10 px-5 text-sm text-[#00353E] font-light">
    <h1 className="text-[#00353E] text-3xl font-semibold pb-4">
    Understanding Escrow and Payment on Hagull
    </h1>
    <p className="text-sm text-[#00353E] font-light ">
    What is Escrow?
    </p>
    <p className="text-sm text-[#00353E] font-light ">
    Escrow is a financial arrangement where a third party holds and regulates payment of the funds required for two parties involved in a transaction. This ensures that both parties fulfill their obligations in the transaction. On Hagull, escrow provides security and peace of mind for both vendors and buyers, ensuring a smooth and fair transaction process.
    </p>
    
    <main className="">
      <section className="mb-6">
        <h2 className="text-sm text-[#00353E] font-light ">
        How Does the Escrow Process Work on Hagull?
        </h2>
        <ol className="mt-1 space-y-2  ">
          <li className="flex items-center text-sm text-[#00353E] font-light">
          Step 1: Initiating a Purchase
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            When a buyer decides to purchase a product or service from a vendor on Hagull, the payment is sent to an escrow account managed by Hagull.
          </li>
          <li className="">Holding Funds in Escrow</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            The funds are securely held in the escrow account while the vendor prepares and ships the product or provides the service.
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
          Step 3: Order Fulfillment
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            The vendor is notified of the purchase and proceeds to fulfill the order. For physical products, this includes packaging and shipping. For digital products or services, this may involve delivering the service or providing access to digital goods.
          </li>
          <li className="">Step 4: Confirmation of Delivery</li>

          <li className="flex items-center text-sm text-[#00353E] font-light">
          Once the buyer receives the product or service, they confirm the delivery by marking the order as "Received" on the platform. This step is crucial for releasing the funds from escrow.
          </li>
          <li className=" text-sm text-[#00353E] font-light">Step 5:Release of Funds</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
          After the buyer confirms receipt, the funds held in escrow are released to the vendor. If there is a dispute, the funds remain in escrow until the issue is resolved.
          </li>
          <li className="">Step 6: Dispute Resolution</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
          In cases where there is a disagreement between the buyer and the vendor (e.g., the product is not as described, damaged, or not received), Hagull's support team will mediate the dispute. The funds will remain in escrow until a resolution is reached.
          </li>
        </ol>
      </section>

      <section className="mb-6">
        <h2 className="text-sm text-[#00353E] font-light">
        Payment Methods
        </h2>
        <ol className="mt-1 list-inside">
          <li>Hagull supports various payment methods to provide flexibility and convenience for both buyers and vendors. These methods include:</li>
          <li className="text-sm text-[#00353E] font-light">
          Step 1: Credit/Debit Cards
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Buyers can use major credit and debit cards to make payments. This method is fast and secure, with immediate confirmation.
          </li>
          <li className="text-sm text-[#00353E] font-light">Step 2: Bank Transfers</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            For larger transactions, bank transfers are an option. This method may take longer for funds to clear, depending on the bank.
          </li>
          <li className="">Step 3: Cryptocurrencies</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
          Hagull supports payments in popular cryptocurrencies, providing an additional layer of security and anonymity for users who prefer this method.
          </li>
         
        </ol>
      </section>

      <section className="mb-6 text-sm text-[#00353E] font-light">
        <h2 className="text-sm text-[#00353E] font-light">
        Withdrawing Earnings
        </h2>
        <ol className="mt-1 ">
          <li>As a vendor, you can withdraw your earnings from Hagull to your preferred payment method once the funds have been released from escrow. Here's how:</li>
          <li>Step 1: Go to the "Earnings" Section</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            In your dashboard, navigate to the "Earnings" section where you can view your available balance.
          </li>
          <li className="">Step 2: Select Withdrawal Method</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Choose your preferred method for withdrawing funds (e.g., bank transfer, cryptocurrency wallet, etc.).
          </li>
          <li className="">Step 3: Enter Withdrawal Details</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Provide the necessary details for the withdrawal, such as bank account information or cryptocurrency wallet address.
          </li>
          <li className="">Step 4: Confirm Withdrawal</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Enter the amount you wish to withdraw and confirm the transaction. The funds will be transferred to your chosen method within the processing time specified by the platform.
          </li>
         
        </ol>
      </section>

      <section className="mb-4 text-sm text-[#00353E] font-light">
        <h2 className="">Security and Fraud Protection</h2>
        <ol className="mt-1">
          <li>Hagull implements multiple layers of security to protect both buyers and vendors. These include:</li>
          <li className="">1. Encryption: All transactions and personal information are encrypted to ensure data security.</li>
         <li>2. Two-Factor Authentication: Users are encouraged to enable two-factor authentication for added account security.</li>
          <li>3. Fraud Monitoring: Hagull's team continuously monitors transactions for any signs of fraud or suspicious activity.</li>
          <li className="">By understanding the escrow and payment processes on Hagull, vendors can confidently conduct transactions, knowing that their funds are secure and the platform is actively working to protect their interests.</li>
        </ol>
      </section>

      
    </main>
  </div>
  );
};

export default UnderstandingEscrow;

