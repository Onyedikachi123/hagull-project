import { Box, Flex, Text } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <Flex
      bg='#f6f6f6'
      flexDirection='column'
      justify='center'
      align={'center'}
      h='25vh'
      w='100%'
    >
      <Box w={['100%', '485px']} bg='white' p={[8, 12]} borderRadius='16px'>
        <Text
          w={['100%']}
          fontSize='30px'
          fontWeight={700}
          lineHeight={1.2}
          mb={4}
        >
          Access Denied
        </Text>
        <Text mb={6}>
          You are not authorized to access this page.{' '}
          <Text
            as='span'
            color='brand.100'
            fontWeight={700}
            cursor='pointer'
            onClick={() => navigate(-1)}
          >
            Go back
          </Text>{' '}
          or contact the admin for assistance
        </Text>
      </Box>
    </Flex>
  );
};

export default Unauthorized;
