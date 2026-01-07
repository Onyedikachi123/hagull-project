import {
  Box,
  Table,
  TableContainer,
  Tbody,
  Th,
  Thead,
  Tr,
} from '@chakra-ui/react';
import Pagination from './Pagination';
import PropTypes from 'prop-types';

const CustomTable = ({
  data,
  columns,
  renderRow,
  currentPage,
  setCurrentPage,
  totalPages,
}) => {
  return (
    <>
      <TableContainer overflowX='auto' borderRadius={16}>
        <Table variant='simple' fontSize='14px'>
          <Thead>
            <Tr bg='#E6E6E6' color='black'>
              {columns?.map((col) => (
                <Th key={col} py={8} bg='#0197B2' color='brand.800'>
                  {col}
                </Th>
              ))}
            </Tr>
          </Thead>
          <Tbody>{data?.map(renderRow)}</Tbody>
        </Table>
      </TableContainer>
      {totalPages === 1 ? null : (
        <Box mt={6} display='flex' alignItems='center' gap={10}>
          <Box fontWeight={500}>
            Page {currentPage} of {totalPages}
          </Box>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </Box>
      )}
    </>
  );
};

CustomTable.propTypes = {
  data: PropTypes.array.isRequired,
  columns: PropTypes.array.isRequired,
  renderRow: PropTypes.func.isRequired,
  currentPage: PropTypes.number.isRequired,
  setCurrentPage: PropTypes.func.isRequired,
  totalPages: PropTypes.number.isRequired,
};

export default CustomTable;
