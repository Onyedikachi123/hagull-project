import { Box, Flex, Icon, Progress, Stack, Text } from '@chakra-ui/react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import {
  MdOutlineEdit,
  MdOutlineKeyboardArrowDown,
  MdOutlineKeyboardArrowUp,
} from 'react-icons/md';
import LineChart from '../../components/charts/LineChart';
import TradingActivities from './components/TradingActivities';

const Card = ({ title, value }) => {
  return (
    <Box
      w={['100%', '22%']}
      bg='white'
      boxShadow='md'
      borderRadius='8px'
      my={[4, 0]}
      p={4}
    >
      <Text fontSize='16px' fontWeight='600' mb={2}>
        {title}
      </Text>
      <Text fontSize='24px' fontWeight='700' color='brand.100'>
        ${value}
      </Text>
    </Box>
  );
};

const Dashboard = () => {
  const [openAccordion, setOpenAccordion] = useState(null);

  const handleToggle = (section) => {
    setOpenAccordion((prevSection) =>
      prevSection === section ? null : section
    );
  };

  const overviewData = [
    { title: 'Total Earnings', value: '12400' },
    { title: 'Monthly Sales', value: '2345' },
    { title: 'Weekly Sales', value: '678' },
    { title: 'Daily Sales', value: '59' },
  ];
  return (
    <>
      <Flex justify='space-between' flexDirection={['column', 'row']}>
        {overviewData.map((data, index) => (
          <Card key={index} title={data.title} value={data.value} />
        ))}
      </Flex>
      <Flex
        justify='space-between'
        flexDirection={['column', 'row']}
        my={[0, 12]}
      >
        <Box
          w={['100%', '74%']}
          bg='white'
          boxShadow='md'
          borderRadius='8px'
          my={[4, 0]}
          p={4}
        >
          <LineChart />
        </Box>
        <Box
          w={['100%', '22%']}
          bg='white'
          boxShadow='md'
          borderRadius='8px'
          my={[4, 0]}
          p={4}
        >
          <Stack>
            <Flex
              justify='space-between'
              align='center'
              cursor='pointer'
              my={2}
            >
              <Text fontWeight={600} w={['auto', '90%']}>
                Complete your profile
              </Text>
              <Icon
                as={MdOutlineEdit}
                boxSize={6}
                color='brand.100'
                cursor='pointer'
              />
            </Flex>
            <Flex
              my={2}
              justify='space-between'
              align='center'
              cursor='pointer'
            >
              <Progress value={100} w={['auto', '80%']} h='4px' />
              <Text w={['auto', '20%']} textAlign='right'>
                100%
              </Text>
            </Flex>{' '}
            <Box borderBottom='1px solid #EEEEEE' w='100%' my={2} />
            <Flex
              justify='space-between'
              align='center'
              cursor='pointer'
              my={2}
            >
              <Text fontWeight={600} w={['auto', '90%']}>
                Promote with ads
              </Text>
              <Icon
                as={MdOutlineEdit}
                boxSize={6}
                color='brand.100'
                cursor='pointer'
              />
            </Flex>
            <Box borderBottom='1px solid #EEEEEE' w='100%' my={2} />
            <Flex
              justify='space-between'
              align='center'
              cursor='pointer'
              my={2}
              onClick={() => handleToggle('hagullCoins')}
            >
              <Text fontWeight={600} w={['auto', '90%']}>
                Hagull coins
              </Text>
              <Icon
                as={
                  openAccordion === 'hagullCoins'
                    ? MdOutlineKeyboardArrowUp
                    : MdOutlineKeyboardArrowDown
                }
                boxSize={6}
                color='brand.100'
                cursor='pointer'
              />
            </Flex>
            {openAccordion === 'hagullCoins' && (
              <Stack spacing={2} mb={2} p={2} fontSize='10px' bg='gray.50' borderRadius='md'>
                <Text>Details about Hagull coins...</Text>
              </Stack>
            )}
            <Box borderBottom='1px solid #EEEEEE' w='100%' my={2} />
            <Flex
              justify='space-between'
              align='center'
              cursor='pointer'
              my={2}
              onClick={() => handleToggle('pendingTransactions')}
            >
              <Text fontWeight={600} w={['auto', '90%']}>
                Pending Transactions
              </Text>
              <Icon
                as={
                  openAccordion === 'pendingTransactions'
                    ? MdOutlineKeyboardArrowUp
                    : MdOutlineKeyboardArrowDown
                }
                boxSize={6}
                color='brand.100'
                cursor='pointer'
              />
            </Flex>
            {openAccordion === 'pendingTransactions' && (
              <Stack spacing={2} mb={2} p={2} fontSize='10px' bg='gray.50' borderRadius='md'>
                <Text>Martinspet deposited $20,000 for ETH</Text>
                <Text>Martinspet deposited $20,000 for ETH</Text>
                <Text>Martinspet deposited $20,000 for ETH</Text>
                <Text>Martinspet deposited $20,000 for ETH</Text>
                <Text>Martinspet deposited $20,000 for ETH</Text>
              </Stack>
            )}
          </Stack>
        </Box>
      </Flex>
      <Box
          w={['100%']}
          bg='white'
          boxShadow='md'
          borderRadius='8px'
          my={[0, 12]}
          p={4}
        >
          <TradingActivities />
        </Box>
    </>
  );
};

Card.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default Dashboard;
