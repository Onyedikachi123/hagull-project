import {
  Avatar,
  Box,
  Flex,
  HStack,
  Icon,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
  useBreakpointValue,
  useDisclosure,
} from '@chakra-ui/react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BsSearch } from 'react-icons/bs';
import { IoClose, IoMenu } from 'react-icons/io5';
import { AppRoutes } from '../../router/paths';
import Logo from '../../assets/hagull-logo.svg';
import NotificationMenu from '../../components/notification/index';
import {
  MdChatBubbleOutline,
  MdInfoOutline,
  MdNotificationsNone,
} from 'react-icons/md';

const Navbar = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [openNotification, setOpenNotification] = useState(false);
  const isDesktop = useBreakpointValue({ base: false, md: true });
  const isAuthenticated = true;
  const navigate = useNavigate();

  const name = 'Ogechi Ikwunagu';
  const userRole = 'Admin';

  const profileSection = (
    <>
      {isAuthenticated ? (
        <>
          <Flex
            w={['300px', '100%']}
            h={['150px', 'fit-content']}
            bg={['white', 'transparent']}
            p={[4, 0]}
            flexDirection={['column', 'row']}
            justify={['space-between']}
            zIndex={10}
            // align={['flex-end', null]}
          >
            <HStack spacing={12} zIndex={10}>
              <Text
                fontSize={['16px', '24px']}
                fontWeight={700}
                color='brand.100'
              >
                {localStorage.getItem('route')}
              </Text>
              <InputGroup w={['240px', '280px']}>
                <InputLeftElement pointerEvents='none'>
                  <BsSearch color='gray.300' />
                </InputLeftElement>
                <Input type='tel' placeholder='Search' />
              </InputGroup>
            </HStack>
            <HStack spacing={[2, 6]} borderRadius='8px' position='relative'>
              <Icon
                as={MdChatBubbleOutline}
                boxSize={6}
                color='brand.100'
                cursor='pointer'
                onClick={() => navigate(AppRoutes.chat)}
              />
              <Icon
                as={MdNotificationsNone}
                boxSize={6}
                color='brand.100'
                cursor='pointer'
                onClick={() => {
                  onClose();
                  setOpenNotification(!openNotification);
                }}
              />
              <Icon
                as={MdInfoOutline}
                boxSize={6}
                color='brand.100'
                cursor='pointer'
              />
              <HStack spacing={4}>
                <Avatar
                  size={'md'}
                  bg='blue.200'
                  name={name}
                  src={'https://bit.ly'}
                />
                <Box cursor='pointer'>
                  <Text color='brand.100' fontWeight={700}>
                    {name}
                  </Text>
                  <Text color='brand.100'>{userRole}</Text>
                </Box>
              </HStack>
            </HStack>
          </Flex>
        </>
      ) : null}
    </>
  );

  return (
    <>
      {openNotification && (
        <Box
          position='absolute'
          right={[0, 12]}
          mt={28}
          w={['250px', '400px']}
          h='600px'
          overflowY='auto'
          bg='white'
        >
          <NotificationMenu />
        </Box>
      )}
      <Flex
        w={'100%'}
        px={12}
        py={[8, 6]}
        bg='white'
        alignItems={'center'}
        justifyContent={'space-between'}
        // boxShadow='0 4px 6px rgba(96, 96, 96, 0.1)'
      >
        <Box width={['200px', '240px']} ml={6}>
          {isDesktop ? null : (
            <Link to={AppRoutes.app}>
              <Image src={Logo} alt='logo' w={'120px'} h='auto' />
            </Link>
          )}
        </Box>

        <Icon
          as={isOpen ? IoClose : IoMenu}
          aria-label={'Open Menu'}
          display={{ md: 'none' }}
          onClick={isOpen ? onClose : onOpen}
        />

        {isDesktop && profileSection}
      </Flex>
      {isOpen ? (
        <Box
          pb={4}
          display={{ md: 'none' }}
          float={'right'}
          pl={4}
          bg={isDesktop ? null : 'brand.900'}
        >
          {profileSection}
        </Box>
      ) : null}{' '}
    </>
  );
};

export default Navbar;
