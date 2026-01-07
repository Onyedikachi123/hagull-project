import { Box, Button, HStack, Stack, Td, Text, Tr } from '@chakra-ui/react';
import { TransactionData } from '../../components/dummyData/DUMMYDATA';
import { useState } from 'react';
import { formatDate } from '../../utils/formatters';
import CustomTable from '../../components/tables';
import ViewDetailsModal from './ViewDetailsModal';

const Transactions = () => {
  console.log(TransactionData);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [openModal, setOpenModal] = useState(false);
  const [record, setRecord] = useState(null);

  const columns = ['Transaction ID', 'Activity', 'Amount', 'Status', 'Date'];

  const filteredData =
    selectedStatus === 'all'
      ? TransactionData
      : TransactionData.filter((item) => item.status === selectedStatus);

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
      <ViewDetailsModal
        openModal={openModal}
        setOpenModal={setOpenModal}
        record={record}
      />
      <HStack my={4} spacing={4} fontWeight={500}>
        <Box
          bg={selectedStatus === 'all' ? 'brand.400' : 'white'}
          color={selectedStatus === 'all' ? 'brand.800' : 'brand.100'}
          px={4}
          py={1}
          cursor='pointer'
          borderRadius={24}
          onClick={() => setSelectedStatus('all')}
        >
          <Text>All({TransactionData.length})</Text>
        </Box>
        <Box
          bg={selectedStatus === 'In progress' ? 'brand.400' : 'white'}
          color={selectedStatus === 'In progress' ? 'brand.800' : 'brand.100'}
          px={4}
          py={1}
          cursor='pointer'
          borderRadius={24}
          onClick={() => setSelectedStatus('In progress')}
        >
          <Text>In progress</Text>
        </Box>
        <Box
          bg={selectedStatus === 'Completed' ? 'brand.400' : 'white'}
          color={selectedStatus === 'Completed' ? 'brand.800' : 'brand.100'}
          px={4}
          py={1}
          cursor='pointer'
          borderRadius={24}
          onClick={() => setSelectedStatus('Completed')}
        >
          <Text>Complete</Text>
        </Box>
      </HStack>

      <CustomTable
        data={paginatedData}
        columns={columns}
        renderRow={(item, index) => (
          <Tr key={index} bg='white' borderBottom='2px solid #EEE'>
            <Td py={1}>{item.transactionId}</Td>
            <Td py={1}>{item.activity}</Td>
            <Td py={1}>{item.amount}</Td>
            <Td py={1}>
              <Stack pb={4}>
                <Text pt={10}>{item.status}</Text>

                <Button
                  w='80px'
                  py={1}
                  bg='#515151'
                  color='brand.800'
                  colorScheme='grey'
                  borderRadius={24}
                  onClick={() => {
                    setRecord(item);
                    setOpenModal(true);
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
  );
};

export default Transactions;
