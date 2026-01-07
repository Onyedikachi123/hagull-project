'use client';

import { useState, useEffect } from 'react';
import { useCookies } from 'react-cookie';
import { Cookie } from 'lucide-react';
import Link from 'next/link';

const CookieConsent = () => {
  const [cookies, setCookie] = useCookies(['cookieConsent', 'cookieDisagree']);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show the banner only if user hasn't accepted or disagreed
    if (!cookies.cookieConsent && !cookies.cookieDisagree) {
      setIsVisible(true);
    }
  }, [cookies]);

  const handleAccept = () => {
    setCookie('cookieConsent', true, {
      path: '/',
      maxAge: 60 * 60 * 24 * 365, // 1 year
      sameSite: 'lax',
    });
    setIsVisible(false);
  };

  const handleDisagree = () => {
    // Optionally store that the user explicitly disagreed
    setCookie('cookieDisagree', true, {
      path: '/',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      sameSite: 'lax',
    });
    // Keep the banner visible
    setIsVisible(true);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0197B2] text-white px-4 py-3 flex flex-col md:flex-row items-center justify-between z-50 shadow-lg">
      <div className="flex items-center gap-2 text-sm md:text-base">
        <Cookie className="w-5 h-5 text-white" />
        <p>
          This website uses cookies to enhance your experience. By continuing to browse, you agree to our use of cookies. See our{' '}
          <Link href="/privacy-policy" className="underline hover:text-gray-300">
            Privacy Policy
          </Link>.
        </p>
      </div>
      <div className="mt-2 md:mt-0 flex gap-2">
        <button
          onClick={handleAccept}
          className="bg-white text-black border-2 border-orange-500 px-4 py-2 rounded-full hover:bg-orange-100 transition"
        >
          Agree
        </button>
        <button
          onClick={handleDisagree}
          className="bg-transparent text-white border-2 border-white px-4 py-2 rounded-full hover:bg-white hover:text-[#0197B2] transition"
        >
          Disagree
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
