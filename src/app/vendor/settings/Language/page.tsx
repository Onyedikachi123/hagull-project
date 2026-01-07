"use client"
import React, { useState } from 'react';

const Language = () => {
  // State to hold the selected language
  const [selectedLanguage, setSelectedLanguage] = useState<string>('english');

  // Handler for radio button change
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedLanguage(event.target.value);
  };

  return (
    <>
      <div className="py-4 px-6">
        <h1 className='font-semibold text-3xl pb-10'>Language</h1>
        <div className="flex justify-between pb-6">
          <p>English</p>
          <input 
            type="radio" 
            value="english" 
            checked={selectedLanguage === 'english'} 
             className="accent-[#0223DF]"
            onChange={handleChange} 
          />
        </div>
        <hr />
       
      </div>
    </>
  );
};

export default Language;