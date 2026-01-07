import {
  Box,
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Step,
  StepDescription,
  StepIcon,
  StepIndicator,
  Stepper,
  StepSeparator,
  StepStatus,
  StepTitle,
  Text,
} from '@chakra-ui/react';
import PropTypes from 'prop-types';
import PrintIcon from '../../assets/icons/print.svg';

const ViewDetailsModal = ({ openModal, setOpenModal, record }) => {
  console.log('Record', record);

  const steps = [
    {
      title: 'Transaction Created',
      description: `Transaction with ref no ${record?.transactionId} has been created in our system `,
      isComplete: record?.transactionProgress.created,
    },
    {
      title: 'Payment Secured',
      description: 'Your money is safely kept until buyer gets his order',
      isComplete: record?.transactionProgress.paymentSecured,
    },
    {
      title: 'Payment Processed',
      description: 'Payment is processed when you and buyer confirm order',
      isComplete: record?.transactionProgress.paymentProcessed,
    },
    {
      title: 'Transaction completed',
      description: 'Payment is sent to your account',
      isComplete: record?.transactionProgress.transactionCompleted,
    },
  ];

  const activeStep = steps.findIndex((step) => !step.isComplete);

  return (
    <>
      <Modal
        size='xl'
        blockScrollOnMount={true}
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        isCentered
      >
        <ModalOverlay />
        <ModalContent p={6}>
          <ModalHeader>
            Transaction #{record?.transactionId} in progress
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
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
              {steps.map((step, index) => (
                <Step key={index}>
                  <StepIndicator>
                    <StepStatus
                      complete={<StepIcon />}
                      incomplete={''}
                      active={''}
                    />
                  </StepIndicator>

                  <Box flexShrink='0'>
                    <StepTitle>{step.title}</StepTitle>
                    <StepDescription w='60%'>
                      {step.description}
                    </StepDescription>
                  </Box>

                  <StepSeparator />
                </Step>
              ))}
            </Stepper>
            <Button
              float='right'
              bg='brand.100'
              color='brand.800'
              fontSize='12px'
              leftIcon={<img src={PrintIcon} alt='Print Icon' />}
            >
              Print invoice
            </Button>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

ViewDetailsModal.propTypes = {
  openModal: PropTypes.bool,
  setOpenModal: PropTypes.func,
  record: PropTypes.object,
};

export default ViewDetailsModal;
