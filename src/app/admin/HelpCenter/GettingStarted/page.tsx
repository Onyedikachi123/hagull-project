import React from 'react';

const GettingStarted = () => {
  // Steps for registration
  const registrationSteps = [
    {
      title: "Step 1: Visit the Hagull Website",
      description: (<ul className='list-disc list-inside'>
        <li className='text-sm text-[#000353E] font-light'>Open your web browser and go to  <span className='text-[#17A5E2] underline'>Hagull's website.</span></li>
      </ul>)
    },
    {
      title: "Step 2: Click on 'Sign Up'",
      description:(<ul className='list-disc list-inside'>
        <li className='text-sm text-[#000353E] font-light'> "On the homepage, locate the 'Sign Up' button, typically found at the top right corner of the page. Click on it to go to the registration page."</li> 
        </ul>)
      
    },
    {
      title: "Step 3: Fill in Your Details",
      description: (
        <ul className="list-disc list-inside font-light text-sm">
          <li>Full Name: Enter your first and last name.</li>
          <li>Email Address: Provide a valid email address.</li>
          <li>Password:Create a strong password with at least 8 characters, including letters, numbers, and special characters.</li>
          <li>Confirm Password: Re-enter the password to confirm it.</li>
        </ul>
      )
    },
    {
      title: "Step 4: Accept Terms and Conditions",
      description: (<ul className='list-disc list-inside'>
        <li className='text-sm text-[#000353E] font-light'> 
        "Read Hagull's Terms and Conditions and Privacy Policy. Check the box to agree to them."
        </li>
        </ul>)
    },
    {
      title: "Step 5: Complete the CAPTCHA",
      description: (<ul className='list-disc list-inside'>
       <li> Follow the on-screen instructions to complete the CAPTCHA and verify that you are not a robot.</li>
       </ul>
      )
    },
    {
      title: "Step 6: Click on 'Register'",
      description: (
        (<ul className='list-disc list-inside'>
       <li> After filling in all the required information, click the 'Register' button to submit your registration."
        </li>
        </ul>)
      )
    },
    {
      title: "Step 7: Verify Your Email",
      description:  (<ul className='list-disc list-inside'>
      <li>Check your email inbox for a verification email from Hagull. Open the email and click on the verification link to confirm your email address."
        </li>
        </ul>)
      
    },
    {
      title: "Step 8: Log In to Your New Account",
      description:( <ul className='list-disc list-inside'>
        <li> your email is verified, return to the Hagull website. Click on the 'Log In' button, enter your email address and password, and click 'Log In.'
          </li>
        </ul>)
    },
    {
      title: "Step 9: Set Up Your Profile",
      description: ( <ul className='list-disc list-inside'>
<li>
      Upon your first login, you may be prompted to complete your profile. Fill in additional details such as your business name, contact information, and upload a profile picture or logo.
      </li>
      </ul>
      )
    },
    {
      title: "Step 10: Explore Your Dashboard",
      description:  ( <ul className='list-disc list-inside'>

      <li>Congratulations! You have successfully created an account on Hagull. Take a moment to explore your dashboard and familiarize yourself with its features.
        </li>
        </ul>)
    }
  ];

  // Tips for a smooth registration process
  const tips = [
    "Ensure your email address is correct to receive the verification email.",
    "Use a strong password to enhance the security of your account.",
    "Check your spam/junk folder if you do not see the verification email in your inbox.",
    "Contact Hagull's support team if you encounter any issues during the registration process."
  ];

  // Dashboard navigation sections
  const dashboardSections = [
    {
      title: "1. Dashboard Overview",
      description: "Home: The main dashboard view provides a summary of your recent activities, notifications, and quick links to important sections."
    },
    {
      title: "2. Account Settings",
      items: [
        { text: "Profile: Update your personal and business information." },
        { text: "Security: Manage your password, two-factor authentication, and other security settings." },
        { text: "Notifications: Customize your notification preferences for different activities." }
      ]
    },
    {
      title: "3. Listings",
      items: [
        { text: "Add New Listing: Create new product or service listings with detailed descriptions, images, and pricing." },
        { text: "Manage Listings: View, edit, or delete existing listings. Track their performance and make necessary adjustments." }
      ]
    },
    {
      title: "4. Orders",
      items: [
        { text: "Incoming Orders: View and manage orders placed by customers. Track the status of each order and update as needed." },
        { text: "Outgoing Orders: Track orders you have placed with other vendors on the platform." }
      ]
    },
    {
      title: "5. Escrow and Payments",
      items: [
        { text: "Escrow Management: Monitor the status of transactions held in escrow. Release funds or resolve disputes as necessary." },
        { text: "Payment Methods: Add or update payment methods for receiving funds." },
        { text: "Withdraw Earnings: Initiate withdrawals of your earnings to your preferred payment method." }
      ]
    },
    {
      title: "6. Reports and Analytics",
      items: [
        { text: "Sales Reports: View detailed reports on your sales performance, including revenue, number of orders, and customer demographics." },
        { text: "Analytics: Access analytics tools to gain insights into customer behavior, popular listings, and overall business performance." }
      ]
    },
    {
      title: "7. Support and Help Center",
      items: [
        { text: "Help Center: Access guides, FAQs, and troubleshooting resources." },
        { text: "Contact Support: Submit a support request or contact customer service for assistance with any issues." }
      ]
    }
  ];

  return (
    <div className="p-6 w-[617px] font-light text-sm text-[#000353E]">
      <h1 className="text-[#00353E] font-semibold text-3xl">Step-by-Step Guide on How to Register</h1>
      
      {/* Registration Steps */}
      <div className="mt-4 space-y-4">
        {registrationSteps.map((step, index) => (
          <div key={index}>
            <h2 className="font-medium text-sm">{step.title}</h2>
            {typeof step.description === 'string' ? (
<ul className="flex items-center gap-1">
<li className='font-light text-sm'> {step.description}</li>
</ul>
            ) : (
             <ul className=' font-light text-sm text-[#000353E]'>
              <li> {step.description}</li>
             </ul> // Render list directly
            )}
          </div>
        ))}
        
        <h3 className="font-semibold text-lg mt-4">Tips for a Smooth Registration Process:</h3>
        <ul className="list-disc list-inside text-sm font-light text-[#000353E]">
          {tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>

        {/* Navigating the Dashboard */}
        <h1 className="text-[#00353E] font-light text-sm mt-6">Navigating the Dashboard</h1>
        
        {/* Dashboard Sections */}
        {dashboardSections.map((section, index) => (
          <div key={index} className="mt-4">
            <h2 className="font-light text-sm">{section.title}</h2>
            {section.description && <p className=''>{section.description}</p>}
            {section.items && (
              <ul className="list-disc list-inside">
                {section.items.map((item, idx) => (
                  <li key={idx}>{item.text}</li>
                ))}
              </ul>
            )}
          </div>
        ))}

        {/* Conclusion */}
        <p className="mt-4">By familiarizing yourself with these features, you can effectively manage your account, optimize your listings, and enhance your overall experience on Hagull.</p>
        
      </div>
    </div>
  );
};

export default GettingStarted;