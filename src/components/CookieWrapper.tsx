'use client';

import { CookiesProvider } from 'react-cookie';
import CookieConsent from './CookieConsent';


const CookieWrapper = () => {
  return (
    <CookiesProvider>
      <CookieConsent />
    </CookiesProvider>
  );
};

export default CookieWrapper;