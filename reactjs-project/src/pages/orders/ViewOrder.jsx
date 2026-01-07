import {
  Avatar,
  Box,
  Button,
  Center,
  Flex,
  HStack,
  Stack,
  Step,
  StepDescription,
  StepIcon,
  StepIndicator,
  Stepper,
  StepSeparator,
  StepStatus,
  StepTitle,
  Text,
  Textarea,
} from '@chakra-ui/react';
import { useState } from 'react';
import PropTypes from 'prop-types';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { FaArrowLeft } from 'react-icons/fa';
import { IoChatbubbleEllipsesOutline } from 'react-icons/io5';
import { formatDate } from '../../utils/formatters';
import { MdSend } from 'react-icons/md';

const ChatSchema = Yup.object().shape({
  message: Yup.string()
    .min(2, 'Too Short!')
    .max(500, 'Too Long!')
    .required('Message is required'),
});

const ViewOrder = ({ setStep, record }) => {
  const [chatBox, setChatBox] = useState(false);
  
  const activeStep = record?.transactionProgress.findIndex(
    (step) => !step.isComplete
  );

  return (
    <>
      <HStack mb={6} spacing={4} onClick={() => setStep(0)} cursor='pointer'>
        <FaArrowLeft />
        <Text fontWeight={700}>Go Back</Text>
      </HStack>
      <Stack direction={['column', 'row']}>
        <Box bg='white' w={['100%', '70%']} borderRadius={16}>
          <Flex justify='space-between' py={8} px={16}>
            <Box>
              <Text fontSize='18px' fontWeight={700}>
                Order ID #{record?.orderID}
              </Text>
              <Text>{formatDate(record?.date)}</Text>
            </Box>
            <Button
              px={8}
              bg={chatBox ? 'brand.100' : 'transparent'}
              color={chatBox ? 'brand.800' : 'brand.100'}
              border='1px solid #00353E'
              rightIcon={<IoChatbubbleEllipsesOutline />}
              onClick={() => setChatBox(!chatBox)}
            >
              Chat with client{' '}
            </Button>
          </Flex>
          <Box border='2px solid #EEEEEE'></Box>
          <Flex py={16} px={16} justify='space-between'>
            <Box>
              <HStack spacing={4} my={2}>
                <Avatar
                  name='John Doe'
                  size='lg'
                  src='XXXXXXXXXXXXXXXXXXXXXXXXXX'
                />
                <Text fontSize='18px' fontWeight={700}>
                  Customer
                </Text>
              </HStack>
              <HStack spacing={4} my={2}>
                <Text>Username: </Text>
                <Text>{record?.username}</Text>
              </HStack>
              <HStack spacing={4} my={2}>
                <Text>Rating: </Text>
                <Text>5</Text>
              </HStack>
            </Box>
            <Box>
              <HStack spacing={4} my={2}>
                <Box w='56px' h='56px' bg='gray.100' borderRadius='full' />
                <Text fontSize='18px' fontWeight={700}>
                  Order Details
                </Text>
              </HStack>
              <HStack spacing={4} my={2}>
                <Text>Payment status: </Text>
                <Text>{record?.paymentStatus}</Text>
              </HStack>
              <HStack spacing={4} my={2}>
                <Text>Currency: </Text>
                <Text>{record?.currency}</Text>
              </HStack>
              <HStack spacing={4} my={2}>
                <Text>Price: </Text>
                <Text>${record?.amount}</Text>
              </HStack>
              <HStack spacing={4} my={2}>
                <Text>Quantity: </Text>
                <Text>{record?.quantity}</Text>
              </HStack>
              <HStack spacing={4} my={2}>
                <Text>Total: </Text>
                <Text>${+record?.amount * +record?.quantity}</Text>
              </HStack>
            </Box>
          </Flex>
          <Center>
            <Button
              w='100px'
              bg='brand.400'
              colorScheme='green'
              mx={8}
              mb={16}
              borderRadius={20}
            >
              Approve
            </Button>
            <Button
              w='100px'
              bg='brand.500'
              colorScheme='red'
              mx={8}
              mb={16}
              borderRadius={20}
            >
              Reject
            </Button>
          </Center>

          {chatBox && (
            <Box px={16} mb={16}>
              <Formik
                initialValues={{ message: '' }}
                validationSchema={ChatSchema}
                onSubmit={(values, actions) => {
                  console.log(values);
                  actions.resetForm();
                }}
              >
                {({ errors, touched }) => (
                  <Form>
                    <Box
                      border='1px solid #EEEEEE'
                      borderRadius={8}
                      bg='#EEEEEE'
                    >
                      <Field name='message'>
                        {({ field }) => (
                          <Textarea
                            {...field}
                            h='200px'
                            border='none'
                            placeholder='Type your message...'
                            isInvalid={errors.message && touched.message}
                          />
                        )}
                      </Field>

                      <Button
                        w='100%'
                        mt={-4}
                        bg='white'
                        type='submit'
                        zIndex={10}
                      >
                        <Text mr='80%'>Write a message</Text>
                        <MdSend />
                      </Button>
                    </Box>
                    {errors.message && touched.message ? (
                      <Text
                        mt={1}
                        color='red.500'
                        fontSize='12px'
                        float='right'
                      >
                        {errors.message}
                      </Text>
                    ) : null}
                  </Form>
                )}
              </Formik>
            </Box>
          )}
        </Box>
        <Box w={['100%', '30%']} p={4} bg='white' borderRadius={16}>
          <Text fontWeight='bold'>Transaction Progress</Text>
          <Text mb='1rem'>
            Update transaction process to keep other party updated
          </Text>
          <Stepper
            index={activeStep}
            colorScheme='green'
            orientation='vertical'
            height='400px'
            gap='0'
          >
            {record?.transactionProgress.map((step, index) => (
              <Step key={index}>
                <StepIndicator>
                  <StepStatus
                    complete={<StepIcon />}
                    incomplete={''}
                    active={''}
                  />
                </StepIndicator>

                <Box>
                  <StepTitle>{step.title}</StepTitle>
                  <StepDescription w='60%'>
                    {step.dateCompleted}
                  </StepDescription>
                </Box>

                <StepSeparator />
              </Step>
            ))}
          </Stepper>
          <Stack my={8} spacing={4}>
            <Button
              w='100%'
              bg='brand.400'
              colorScheme='green'
              borderRadius={20}
            >
              Order sent
            </Button>
            <Button
              w='100%'
              bg='transparent'
              color='brand.400'
              border='1px solid #118331'
              borderRadius={20}
            >
              Dispute transaction
            </Button>
          </Stack>
        </Box>
      </Stack>
    </>
  );
};

ViewOrder.propTypes = {
  setStep: PropTypes.func.isRequired,
  record: PropTypes.object.isRequired,
};

export default ViewOrder;
