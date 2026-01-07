import { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useToast } from '@chakra-ui/react';
import { AppRoutes } from '../router/paths';

const useIdleTimer = (timeout = 300000) => {
  const navigate = useNavigate();
  const location = useLocation();
  const timer = useRef(null);
  const warningTimer = useRef(null);
  const toast = useToast();
  const [countdown, setCountdown] = useState(10);
  const [toastVisible, setToastVisible] = useState(false);

  const resetTimer = () => {
    clearTimeout(timer.current);
    clearInterval(warningTimer.current);
    setCountdown(10);
    setToastVisible(false);

    timer.current = setTimeout(() => {
      showTimeoutWarning();
    }, timeout - 10000);
  };

  const handleActivity = () => {
    resetTimer();
  };

  const showTimeoutWarning = () => {
    setToastVisible(true);
    let countdownValue = 10;
    setCountdown(countdownValue);

    warningTimer.current = setInterval(() => {
      countdownValue -= 1;
      setCountdown(countdownValue);

      if (countdownValue <= 0) {
        clearInterval(warningTimer.current);
        sessionStorage.clear();
        navigate(AppRoutes.app);
      }
    }, 1000);
  };

  useEffect(() => {
    if (location.pathname === AppRoutes.app) {
      clearTimeout(timer.current);
      clearInterval(warningTimer.current);
      return;
    }

    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    events.forEach(event => window.addEventListener(event, handleActivity));

    resetTimer();

    return () => {
      events.forEach(event => window.removeEventListener(event, handleActivity));
      clearTimeout(timer.current);
      clearInterval(warningTimer.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    if (countdown > 0 && countdown <= 10 && toastVisible) {
      toast({
        title: "Session Timeout Warning",
        description: `Your session will timeout in ${countdown} seconds.`,
        status: "warning",
        duration: 1000,
        isClosable: true,
        position: "top-right",
      });
    }
  }, [countdown, toast, toastVisible]);

  return null;
};

export default useIdleTimer;