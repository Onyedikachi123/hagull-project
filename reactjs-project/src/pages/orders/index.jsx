import { useState } from 'react';
import { OrderData } from '../../components/dummyData/DUMMYDATA';
import { Box, Button, HStack, Stack, Td, Text, Tr } from '@chakra-ui/react';
import CustomTable from '../../components/tables';
import { formatDate } from '../../utils/formatters';
import ViewOrder from './ViewOrder';

const Orders = () => {
  console.log(OrderData);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [step, setStep] = useState(0);
  const [record, setRecord] = useState(null);

  const columns = [
    'Order ID',
    'Username',
    'Currency',
    'Qty',
    'Amount',
    'Status',
    'Date',
  ];

  const filteredData =
    selectedStatus === 'all'
      ? OrderData
      : OrderData.filter((item) => item.status.toLowerCase() === selectedStatus.toLowerCase());

  const pageSize = 5;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(filteredData.length / pageSize);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handlePageChange = (newPage) => {
    if (newPage !== currentPage) {
      setCurrentPage(newPage);
    }
  };

  return (
    <>
      {step === 0 && (
        <>
          <HStack my={4} spacing={4} fontWeight={500}>
            <Box
              bg={
                selectedStatus.toLowerCase() === 'all' ? 'brand.400' : 'white'
              }
              color={
                selectedStatus.toLowerCase() === 'all'
                  ? 'brand.800'
                  : 'brand.100'
              }
              px={4}
              py={1}
              cursor='pointer'
              borderRadius={24}
              onClick={() => setSelectedStatus('all')}
            >
              <Text>All({OrderData.length})</Text>
            </Box>
            <Box
              bg={
                selectedStatus.toLowerCase() === 'pending'
                  ? 'brand.400'
                  : 'white'
              }
              color={
                selectedStatus.toLowerCase() === 'pending'
                  ? 'brand.800'
                  : 'brand.100'
              }
              px={4}
              py={1}
              cursor='pointer'
              borderRadius={24}
              onClick={() => setSelectedStatus('pending')}
            >
              <Text>Pending</Text>
            </Box>
            <Box
              bg={
                selectedStatus.toLowerCase() === 'completed'
                  ? 'brand.400'
                  : 'white'
              }
              color={
                selectedStatus.toLowerCase() === 'completed'
                  ? 'brand.800'
                  : 'brand.100'
              }
              px={4}
              py={1}
              cursor='pointer'
              borderRadius={24}
              onClick={() => setSelectedStatus('completed')}
            >
              <Text>Complete</Text>
            </Box>
          </HStack>

          <CustomTable
            data={paginatedData}
            columns={columns}
            renderRow={(item, index) => (
              <Tr key={index}  bg='white' borderBottom='2px solid #EEE'>
                <Td py={1}>{item.orderID}</Td>
                <Td py={1}>{item.username}</Td>
                <Td py={1}>{item.currency}</Td>
                <Td py={1}>{item.quantity}</Td>
                <Td py={1}>{item.amount}</Td>
                <Td py={1}>
                  <Stack pb={4}>
                    <Text
                      pt={10}
                      color={
                        item.status.toLowerCase() === 'pending'
                          ? 'brand.300'
                          : item.status.toLowerCase() === 'completed'
                          ? 'brand.400'
                          : null
                      }
                      fontWeight={500}
                    >
                      {item.status}
                    </Text>

                    <Button
                      w='80px'
                      py={1}
                      bg='#515151'
                      color='brand.800'
                      colorScheme='grey'
                      borderRadius={24}
                      onClick={() => {
                        setRecord(item);
                        setStep(1);
                      }}
                    >
                      View
                    </Button>
                  </Stack>
                </Td>
                <Td py={1}>{formatDate(item.date)}</Td>
              </Tr>
            )}
            currentPage={currentPage}
            setCurrentPage={handlePageChange}
            totalPages={totalPages}
          />
        </>
      )}
      {step === 1 && <ViewOrder setStep={setStep} record={record} />}
    </>
  );
};

export default Orders;
