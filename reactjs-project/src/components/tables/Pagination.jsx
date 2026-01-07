import { Button, HStack } from '@chakra-ui/react';
import PropTypes from 'prop-types';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const renderPagination = () => {
    const pages = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + 4);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Button
          key={i}
          bg='white'
          onClick={() => onPageChange(i)}
          isDisabled={i === currentPage}
        >
          {i}
        </Button>
      );
    }
    return pages;
  };

  return (
    <HStack spacing={2}>
      <Button
        bg='white'
        onClick={() => onPageChange(currentPage - 1)}
        isDisabled={currentPage === 1}
      >
        Prev
      </Button>
      {renderPagination()}
      <Button
        bg='white'
        onClick={() => onPageChange(currentPage + 1)}
        isDisabled={currentPage === totalPages}
      >
        Next
      </Button>
    </HStack>
  );
};

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};

export default Pagination;
