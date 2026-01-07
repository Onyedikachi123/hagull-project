import {
  Box,
  Flex,
  HStack,
  Icon,
  Image,
  Link,
  Text,
  useBreakpointValue,
  useToast,
} from '@chakra-ui/react';
import {
  MdDashboard,
  MdMonitorHeart,
  MdOutlineChatBubble,
  MdPeople,
  MdSettings,
  MdShoppingCart,
} from 'react-icons/md';
import { RiLogoutBoxLine } from 'react-icons/ri';
import { HiMiniSpeakerWave } from 'react-icons/hi2';
import { AppRoutes } from '../../router/paths';
import { NavLink, useLocation } from 'react-router-dom';
import Logo from '../../assets/hagull-logo.svg';
const menuLinks = [
  { name: 'Dashboard', path: AppRoutes.dashboard, icon: MdDashboard },
  {
    name: 'Profile',
    path: AppRoutes.profile,
    icon: MdPeople,
  },
  {
    name: 'Orders',
    path: AppRoutes.orders,
    icon: MdShoppingCart,
  },
  {
    name: 'Transactions',
    path: AppRoutes.transactions,
    icon: MdSettings,
  },
  {
    name: 'Chat',
    path: AppRoutes.chat,
    icon: MdOutlineChatBubble,
  },
  {
    name: 'Analytics',
    path: AppRoutes.analytics,
    icon: MdMonitorHeart,
  },
  {
    name: 'Promotions',
    path: AppRoutes.promotions,
    icon: HiMiniSpeakerWave,
  },
  {
    name: 'Settings',
    path: AppRoutes.settings,
    icon: MdSettings,
  },
];

const Sidebar = () => {
  const isDesktop = useBreakpointValue({ base: false, md: true });
  const userRole = sessionStorage.getItem('userRole')?.toLowerCase() || '';
  const toast = useToast();
  const location = useLocation();

  const filteredLinks = menuLinks.filter((link) => {
    if (
      userRole === 'admin' &&
      (link.name === 'Dashboard' || link.name === 'Logged Takaful')
    ) {
      return false;
    }
    if (
      ['rm', 'cmreviewer', 'cmauthorizer'].includes(userRole) &&
      link.name === 'Profile Management'
    ) {
      return false;
    }
    return true;
  });

  const isActive = (path) => location.pathname.includes(path);

  const handleLogout = () => {
    sessionStorage.clear();
    toast({
      title: `Logout successful`,
      status: 'success',
    });
  };

  return (
    <Box
      w={isDesktop ? '240px' : '60px'}
      h='100vh'
      bg='white'
      py={isDesktop ? 8 : 28}
    >
      {isDesktop && (
        <Box pt={16} pb={8} px={[4, 6]} width={['100px', '240px']}>
          <Link to={AppRoutes.app}>
            <Image src={Logo} alt='logo' w={'120px'} h='auto' />
          </Link>
        </Box>
      )}
      <Flex
        h='85%'
        flexDirection={'column'}
        justify='space-between'
        color='brand.100'
        textAlign={['center', 'left']}
      >
        <Box>
          {filteredLinks?.map((link) => (
            <Link
              as={NavLink}
              key={link.name}
              to={link.path}
              _hover={{
                textDecoration: 'none',
              }}
            >
              <HStack
                px={[4, 6]}
                py={3}
                bg={isActive(link.path) ? 'brand.300' : null}
                color={isActive(link.path) ? 'brand.600' : 'brand.100'}
                borderTopRightRadius={12}
                borderBottomRightRadius={12}
                _hover={{
                  transform: 'scale(1.05)',
                  transition: 'transform 0.2s',
                }}
                onClick={() => localStorage.setItem('route', link.name)}
              >
                <Icon as={link.icon} boxSize={isDesktop ? 4 : 6} />
                {isDesktop ? <Text>{link.name}</Text> : null}
              </HStack>
            </Link>
          ))}
        </Box>

        <Box py={[4, 8]}>
          <HStack
            my={4}
            px={[4, 6]}
            cursor='pointer'
            _hover={{
              transform: 'scale(1.05)',
              transition: 'transform 0.2s',
            }}
            onClick={handleLogout}
            color={'brand.100'}
          >
            <Icon as={RiLogoutBoxLine} boxSize={isDesktop ? 4 : 6} />
            {isDesktop ? <Text>Logout</Text> : null}
          </HStack>
        </Box>
      </Flex>
    </Box>
  );
};

export default Sidebar;
