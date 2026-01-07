import { Box, Flex, Text } from '@chakra-ui/react';

const MultiTabsError = () => {
  return (
   
      <Flex bg='#f6f6f6' flexDirection='column' justify='center' align={'center'} h='100vh' w='100%'>
        <Box w={['100%', '485px']} bg='white' p={[8, 12]} borderRadius='16px'>
          <Text
            w={['100%']}
            fontSize='30px'
            fontWeight={700}
            lineHeight={1.2}
            mb={4}
          >
            Error: Multiple Tabs Detected
          </Text>
          <Text mb={6}>
            This application is already running in another tab. Please close
            this tab and return to the original session.
          </Text>
        </Box>
      </Flex>

  );
};

export default MultiTabsError;
