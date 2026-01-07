import { useEffect, useState } from 'react';
import { Box, Flex } from '@chakra-ui/react';
import { Outlet } from 'react-router-dom';
import useIdleTimer from './utils/useIdleTimer';
import MultiTabsError from './pages/error/MultipleTabs';
import Navbar from './components/navigation/Navbar';
import Sidebar from './components/navigation/Sidebar';

const App = () => {
  useIdleTimer(600000);

  const [isBlocked, setIsBlocked] = useState(false);

  useEffect(() => {
    const currentTabId = Date.now().toString();
    const existingTabId = localStorage.getItem('openTab');

    if (!existingTabId) {
      localStorage.setItem('openTab', currentTabId);
    } else if (existingTabId !== currentTabId) {
      setIsBlocked(true); // Block the app
    }

    const handleTabClose = () => {
      if (localStorage.getItem('openTab') === currentTabId) {
        localStorage.removeItem('openTab');
      }
    };

    window.addEventListener('beforeunload', handleTabClose);

    return () => {
      handleTabClose();
      window.removeEventListener('beforeunload', handleTabClose);
    };
  }, []);

  if (isBlocked) {
    return <MultiTabsError />;
  }

  return (
    <Box fontSize='14px'>
      <Box w='100%' position='fixed' top={0} left={0} zIndex={10}>
        <Navbar />
      </Box>
      <Flex w='100%' mt={[28, 28]} zIndex={0} justify='flex-start'>
        <Box position='fixed' top={0} left={0} zIndex={10}>
          <Sidebar />
        </Box>

        <Flex bg='brand.600' width='100%' justify='center' pt={6}>
          <Box ml={['60px', '250px']} w='80vw'>
            <Outlet />
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
};

export default App;
