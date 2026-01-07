import React from "react";

const OrderManagement: React.FC = () => {
  return (
    <div className="min-h-screen pb-10 px-5 text-sm text-[#00353E] font-light">
    <h1 className="text-[#00353E] text-3xl font-semibold pb-4">
    Order Management
    </h1>

    <p className="text-sm text-[#00353E] font-light ">
    Effective order management is crucial for maintaining a smooth operation and ensuring customer 
    </p>
    <p className=" text-sm text-[#00353E] font-light ">
    satisfaction on Hagull. Here's a detailed guide on how to manage orders efficiently on the platform.

    </p>
   

    <main className="">
      <section className="mb-6">
        <h2 className="text-sm text-[#00353E] font-light ">
        Tracking Orders
        </h2>
        <ol className="mt-1 space-y-2  ">
          <li className="flex items-center text-sm text-[#00353E] font-light">
          Step 1: Access the Orders Section
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Log in to your Hagull account.
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Navigate to the "Orders" tab on your dashboard to view all your incoming and outgoing orders.
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
          Step 2: View Order Details
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Click on an order to see its detailed information, including the buyer’s details, product/service purchased, quantity, and total amount.
          </li>
          <li className=" text-sm text-[#00353E] font-light">Step 3: Monitor Order Status</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
          Each order will have a status indicator (e.g., Pending, In Progress, Shipped, Delivered, Completed). Keep track of these statuses to manage your workflow effectively.
          </li>
        </ol>
      </section>

      <section className="mb-6">
        <h2 className="text-sm text-[#00353E] font-light">
        Handling New Orders
        </h2>
        <ol className="mt-1 list-inside">
          <li className="text-sm text-[#00353E] font-light">
          Step 1: Acknowledge the Order
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            When you receive a new order, acknowledge it promptly by marking it as "In Progress." This informs the buyer that their order is being processed.
          </li>
          <li className="text-sm text-[#00353E] font-light">Step 2: Prepare the Order</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            For physical products, ensure that the items are in stock, properly packaged, and ready for shipment.
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
          For digital products or services, make the necessary preparations to deliver the service or provide access to the digital content.
          </li>
          <li className="">Step 3: Ship the Order</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            For physical products, ship the order using your preferred shipping method. Be sure to choose a reliable shipping service that provides tracking information.
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            For digital products or services, deliver the product via the platform’s messaging system or provide access details.
          </li>
          <li className="  text-sm text-[#00353E] font-light">
          Step 4: Update Order Status
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Once the order is shipped or delivered, update the status to "Shipped" or "Delivered." This keeps the buyer informed of their order’s progress.
          </li>
        </ol>
      </section>

      <section className="mb-6 text-sm text-[#00353E] font-light">
        <h2 className="text-sm text-[#00353E] font-light">
        Confirming Delivery
        </h2>
        <ol className="mt-1 ">
          <li>Step 1: Await Buyer Confirmation</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            After updating the order status to "Delivered," the buyer will need to confirm receipt of the order on the platform.
          </li>
          <li className="">Step 2: Automatic Confirmation</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            If the buyer does not confirm delivery within a specified period, the system may automatically confirm it, depending on Hagull’s policies.
          </li>
          <li className="">Step 3: Release of Funds</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Once the delivery is confirmed by the buyer, the funds held in escrow will be released to your account.
          </li>
         
        </ol>
      </section>

      <section className="mb-4 text-sm text-[#00353E] font-light">
        <h2 className="">Handling Returns and Refunds</h2>
        <ol className="mt-1">
          <li className="">Step 1: Return Requests</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Buyers can request a return through the platform. When a return request is initiated, you will receive a notification.
          </li>
          <li>Step 2: Evaluate the Request</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Review the return request details, including the reason for the return and any supporting documentation or images provided by the buyer.
          </li>
          <li className="">Step 3: Approve or Deny the Request</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            If the return request is valid, approve it and provide the buyer with return instructions. If the request is invalid, communicate the reasons for denial to the buyer.
          </li>
          <li className="">Step 4: Process the Return</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Once the returned item is received and inspected, update the order status to "Returned."
          </li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Issue a refund through the platform. The refund amount will be deducted from your account balance.
          </li>
          
        </ol>
      </section>

      <section className="mb-4 text-sm text-[#00353E] font-light">
        <h2 className="">Communicating with Buyers</h2>
        <ol className="mt-4 ">
          <li className="">Step 1: Open Communication Channels</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Use the platform’s messaging system to communicate with buyers. This ensures all communication is recorded and accessible.
          </li>
          <li className="">Step 2: Timely Responses</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Respond to buyer inquiries promptly. Good communication can enhance customer satisfaction and reduce disputes.
          </li>
          <li>Step 3: Address Issues Professionally</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            If a buyer has a complaint or issue with their order, address it professionally and promptly. Aim to resolve the issue amicably to maintain a positive relationship.
          </li>
          
        </ol>
      </section>

      <section className="mb-4 text-sm text-[#00353E] font-light">
        <h2 className="">Order Management Best Practices</h2>
        <ol className="mt-4">
          <li className="">1. Keep Accurate Records</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Maintain detailed records of all orders, including order dates, shipping information, and communication with buyers.
          </li>
          <li className="">2. Automate Where Possible</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Utilize any available automation tools within Hagull to streamline order processing, such as automated status updates and notifications.
          </li>
          <li className="">3. Monitor Inventory</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Keep your inventory up-to-date to avoid overselling and ensure you can fulfill all orders promptly.
          </li>
          <li className="">4. Regularly Check for Updates</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Stay informed about any updates or changes to Hagull’s policies and features that could affect order management.
          </li>
          <li>5. Customer Feedback</li>
          <li className="flex items-center text-sm text-[#00353E] font-light">
            <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
            Encourage buyers to leave feedback and reviews. Use this feedback to improve your products, services, and overall customer experience.
          </li>
          <li>By following these steps and best practices, you can efficiently manage your orders on Hagull, leading to higher customer satisfaction and smoother operations for your business.</li>
        </ol>
      </section>
    </main>
  </div>
  );
};

export default OrderManagement;







