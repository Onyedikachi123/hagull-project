import { Box, Flex, Stack, Text } from '@chakra-ui/react';

const notifications = [
  {
    id: 1,
    title: '$20000 was deposited into your ETH account',
    date: '2024-08-27T13:52:45Z',
    hasRead: false,
  },
  {
    id: 2,
    title: 'You purchased Hagull coins',
    date: '2024-08-27T12:40:39Z',
    hasRead: false,
  },
  {
    id: 3,
    title: 'Martinspet sent you a message',
    date: '2024-08-27T04:14:59Z',
    hasRead: true,
  },
  {
    id: 4,
    title: 'You earned Hagull coins',
    date: '2024-08-26T21:13:13Z',
    hasRead: true,
  },
  {
    id: 5,
    title: 'Invoice sent to  zoey23',
    date: '2024-08-25T22:42:04Z',
    hasRead: false,
  },
  {
    id: 6,
    title: '$10000 was deposited into your ETH account',
    date: '2024-08-22T20:54:39Z',
    hasRead: true,
  },
  {
    id: 7,
    title: 'Update your profile',
    date: '2024-08-22T20:24:40Z',
    hasRead: true,
  },
  {
    id: 8,
    title: 'You purchased Hagull coins',
    date: '2024-08-16T09:49:59Z',
    hasRead: true,
  },
  {
    id: 9,
    title: 'Martinspet sent you a message',
    date: '2024-08-15T10:36:59Z',
    hasRead: true,
  },
  {
    id: 10,
    title: 'You’ve got 1 review',
    date: '2024-08-12T23:07:06Z',
    hasRead: true,
  },
];

const getTimeDifference = (date) => {
  const now = new Date();
  const notificationDate = new Date(date);
  const difference = now - notificationDate;

  const hours = Math.floor(difference / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);

  if (days >= 1) {
    return `${days}d`;
  } else {
    return `${hours}h`;
  }
};

const NotifcationMenu = () => {
  return (
    <Box w='100%' bg='white'>
      <Text mt={3} fontSize='24px' fontWeight={700} textAlign='center'>
        Notifications
      </Text>
      <Box my={2} borderBottom='2px solid #C9C9C9'></Box>
      <Stack p={6} spacing={6}>
        {notifications?.map((item) => (
          <Flex key={item.id} justify='space-between' cursor='pointer'>
            <Text
              color={item.hasRead ? 'brand.700' : 'brand.100'}
              fontWeight={600}
              w={['auto','90%']}
            >
              {item.title}
            </Text>
            <Text   w={['35px','10%']} textAlign='right'>{getTimeDifference(item.date)}</Text>
          </Flex>
        ))}
      </Stack>
    </Box>
  );
};

export default NotifcationMenu;
