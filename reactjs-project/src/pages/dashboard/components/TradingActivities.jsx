import { Box, Flex, HStack, Text } from '@chakra-ui/react';
import { useState } from 'react';

const data = [
  {
    id: 1,
    activity: 'Cash Withdrawal',
    amount: 0.01709,
    currency: 'BTC',
    status: 'Pending',
    date: '2024-07-06T10:05:46Z',
  },
  {
    id: 2,
    activity: 'You placed an order',
    amount: 2.33439,
    currency: 'ETH',
    status: 'Completed',
    date: '2024-08-19T07:52:51Z',
  },
  {
    id: 3,
    activity: 'BTC sent',
    amount: 0.84534,
    currency: 'BTC',
    status: 'Cancelled',
    date: '2024-06-12T07:55:31Z',
  },
  {
    id: 4,
    activity: 'Cash Withdrawal',
    amount: 4.58944,
    currency: 'DASH',
    status: 'Completed',
    date: '2024-07-25T09:42:10Z',
  },
  {
    id: 5,
    activity: 'You placed an order',
    amount: 4.94077,
    currency: 'ETH',
    status: 'Cancelled',
    date: '2024-04-02T13:29:03Z',
  },
];

const TradingActivities = () => {
  const [period, setPeriod] = useState('daily');
  return (
    <>
      <Flex
      color='brand.100'
        justify='space-between'
        align='center'
        flexDirection={['column', 'row']}
      >
        <Text fontSize='24px' fontWeight={700}>
          Trading Activities
        </Text>
        <HStack spacing={[4, 8]}>
          <Text
            bg={period === 'daily' ? 'brand.100' : null}
            color={period === 'daily' ? 'brand.600' : 'brand.100'}
            cursor='pointer'
            py={2}
            px={6}
            borderRadius='md'
            onClick={() => setPeriod('daily')}
          >
            Daily
          </Text>
          <Text
            bg={period === 'weekly' ? 'brand.100' : null}
            color={period === 'weekly' ? 'brand.600' : 'brand.100'}
            cursor='pointer'
            py={2}
            px={6}
            borderRadius='md'
            onClick={() => setPeriod('weekly')}
          >
            Weekly
          </Text>
          <Text
            bg={period === 'monthly' ? 'brand.100' : null}
            color={period === 'monthly' ? 'brand.600' : 'brand.100'}
            cursor='pointer'
            py={2}
            px={6}
            borderRadius='md'
            onClick={() => setPeriod('monthly')}
          >
            Monthly
          </Text>
        </HStack>
      </Flex>
      {data?.map((item) => (
        <Flex key={item.id} justify='space-between' align='center' my={6} fontSize='18px' fontWeight={700}   color='brand.100'>
          <Box w='40%'>
            <Text>{item.activity}</Text>
            <Text color='brand.200' fontSize='14px'>{item.date}</Text>
          </Box>
          <Text w='40%'>{item.amount}{item.currency}</Text>
          <Text w='20%' textAlign='right' color={item.status === 'Completed' ? 'brand.400' : item.status === 'Pending' ? 'brand.300' : 'brand.500'}>{item.status}</Text>
        </Flex>
      ))}
    </>
  );
};

export default TradingActivities;
