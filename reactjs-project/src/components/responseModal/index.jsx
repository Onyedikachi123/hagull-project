import { Modal, ModalBody, ModalCloseButton, ModalContent } from '@chakra-ui/react';
import PropTypes from 'prop-types';

const ResponseModal = ({type}) => {
  switch (type) {
    case 'loading':
      break;

    case 'success':
      break;

    case 'error':
        <>
        
        </>
      break;

    default:
      break;
  }

  return <Modal>
    <ModalContent>
        <ModalCloseButton />
        <ModalBody>{type}</ModalBody>
    </ModalContent>
  </Modal>;
};

ResponseModal.propTypes = {
  type: PropTypes.string.isRequired
};

export default ResponseModal;
