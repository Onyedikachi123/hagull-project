'use client'


import React from "react";

const AccountSettings: React.FC = () => {
  return (
    <div className="min-h-screen pb-10 px-5">
      <h1 className="text-[#00353E] text-3xl font-semibold pb-4">
        Account settings
      </h1>

      <p className="text-sm text-[#00353E] font-light ">
        Properly managing your account settings on Hagull is essential for
        maintaining security,
      </p>
      <p className=" text-sm text-[#00353E] font-light ">
        personalizing your experience, and ensuring smooth operations. Here’s a
        detailed guide on how to{" "}
      </p>
      <p className="text-sm text-[#00353E] font-light ">
        configure and manage your account settings effectively.
      </p>

      <main className="">
        <section className="mb-6">
          <h2 className="text-sm text-[#00353E] font-light ">
            Accessing Account Settings
          </h2>
          <ol className="mt-1 space-y-2  list-inside">
            <li className="flex items-center text-sm text-[#00353E] font-light">
              Step 1: Log in to your account
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>{" "}
              Open your web browser and go to the Hagull website. Log in with
              your email and password.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              Step 2: Navigate to Account Settings
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Once logged in, find and click on your profile icon or name,
              usually located at the top right corner
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              of the dashboard. Select "Account Settings" from the dropdown
              menu.
            </li>
          </ol>
        </section>

        <section className="mb-6">
          <h2 className="text-sm text-[#00353E] font-light">
            Personal Information
          </h2>
          <ol className="mt-1 list-inside">
            <li className="text-sm text-[#00353E] font-light">
              Step 1: Update Personal Details
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Full Name: Ensure your full name is correctly entered.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Email Address: Verify your email address is up-to-date. This is
              important for receiving{" "}
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              notifications and password recovery.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Phone Number: Add or update your phone number for additional
              account security and communication.
            </li>
            <li className="  text-sm text-[#00353E] font-light">
              Step 2: Save Changes.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              After updating your personal details, click the "Save" button to
              apply the changes.
            </li>
          </ol>
        </section>

        <section className="mb-6 text-sm text-[#00353E] font-light">
          <h2 className="text-sm text-[#00353E] font-light">
            Security Settings
          </h2>
          <ol className="mt-1 ">
            <li>Step 1: Change Password</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Current Password: Enter your current password.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              New Password: Create a new, strong password. It should be at least
              8 characters long and include a mix of letters, numbers, and
              special characters.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Confirm New Password: Re-enter the new password to confirm it.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Save Changes: Click "Save" to update your password.
            </li>
            <li>Step 2: Enable Two-Factor Authentication (2FA)</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Enable 2FA: Go to the 2FA settings section and click "Enable."
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Choose Method: Select your preferred 2FA method (e.g., SMS,
              authenticator app).
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Set Up 2FA: Follow the on-screen instructions to set up 2FA. This
              might include scanning a QR code with an authenticator app or
              entering a code sent to your phone.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Verify 2FA: Enter the verification code to complete the setup.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Save Changes: Ensure you save the changes to activate 2FA.
            </li>
          </ol>
        </section>

        <section className="mb-4 text-sm text-[#00353E] font-light">
          <h2 className="">Notification Preferences</h2>
          <ol className="mt-1">
            <li className="">Step 1: Access Notification Settings</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Go to the "Notifications" section within Account Settings.
            </li>
            <li>Step 2: Customize Notifications</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Order Notifications: Choose how you want to be notified about new
              orders, order status changes, and buyer messages.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Promotions and Updates: Select your preferences for receiving
              promotional emails and platform updates.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Security Alerts: Opt-in for important security alerts to stay
              informed about your account’s security status.
            </li>
            <li className="">Step 3: Save Changes</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              After customizing your notification preferences, click "Save" to
              apply the changes.
            </li>
          </ol>
        </section>

        <section className="mb-4 text-sm text-[#00353E] font-light">
          <h2 className="">Payment Methods</h2>
          <ol className="mt-4 ">
            <li className="">Step 1: Add a Payment Method</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Go to Payment Methods: In the Account Settings, navigate to the
              "Payment Methods" section.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Add Payment Method: Click on "Add Payment Method" and choose your
              preferred payment option (e.g., bank transfer, credit card,
              cryptocurrency wallet).
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Enter Details: Provide the necessary information for the selected
              payment method.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Save Payment Method: Click "Save" to add the payment method to
              your account.
            </li>
            <li className="">Step 2: Update or Remove Payment Methods</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Edit: To update a payment method, click "Edit" next to the payment
              method you want to change, make the necessary updates, and save
              the changes.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Remove: To remove a payment method, click "Remove" next to the
              payment method you wish to delete.
            </li>
          </ol>
        </section>

        <section className="mb-4 text-sm text-[#00353E] font-light">
          <h2 className="">Business Information</h2>
          <ol className="mt-4">
            <li className="">Step 1: Update Business Details</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Business Name: Ensure your business name is correctly entered.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Business Address: Enter your current business address.
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Contact Information: Provide updated contact details, including
              phone number and email.
            </li>
            <li className="">Step 2: Add Social Media Links</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Social Media Profiles: Add links to your business’s social media
              profiles (e.g., Facebook, Twitter, LinkedIn).
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Save Changes: After updating your business information and social
              media links, click "Save" to apply the changes.
            </li>
          </ol>
        </section>

        <section className="mb-4 text-sm text-[#00353E] font-light">
          <h2 className="">Privacy Settings</h2>
          <ol className="mt-4 ">
            <li className="">Step 1: Access Privacy Settings</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Navigate to the "Privacy Settings" section within Account
              Settings.
            </li>
            <li className="">Step 2: Manage Data Sharing</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Data Visibility: Choose who can see your profile information
              (e.g., public, only buyers, only connections).
            </li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              Data Sharing Preferences: Select your preferences for sharing data
              with third parties.
            </li>
            <li className="">Step 3: Save Changes</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full text-center bg-black"></p>
              After adjusting your privacy settings, click "Save" to apply the
              changes.
            </li>
          </ol>
        </section>

        <section className="mb-4 text-sm text-[#00353E] font-light">
          <h2 className="">Deactivating or Deleting Your Account</h2>
          <ol className="mt-4 ">
            <li className="">Step 1: Account Deactivation</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full mb-4 bg-black"></p>If you
              want to take a break from Hagull, you can temporarily deactivate
              your account. Go to the "Account Deactivation" section, click
              "Deactivate Account," and follow the prompts.
            </li>
            <li className="">Step 2: Account Deletion</li>
            <li className="flex items-center text-sm text-[#00353E] font-light">
              <p className="mr-4 w-1 h-1 rounded-full  bg-black mb-4"></p>If you
              wish to permanently delete your account, go to the "Account
              Deletion" section, click "Delete Account," and confirm your
              decision. Be aware that this action is irreversible and will
              delete all{" "}
            </li>
           
          </ol>
        </section>
      </main>
    </div>
  );
};

export default AccountSettings;






