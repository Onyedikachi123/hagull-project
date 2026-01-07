import { useState } from 'react';
import {
  Box,
  Button,
  Flex,
  Input,
  Stack,
  Text,
  Avatar,
} from '@chakra-ui/react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import CaptureImage from './components/CaptureImage';

const ProfileEditSchema = Yup.object().shape({
  firstName: Yup.string().required('First Name is required'),
  lastName: Yup.string().required('Last Name is required'),
  contactNumber: Yup.string().required('Contact Number is required'),
  emailAddress: Yup.string()
    .email('Invalid email')
    .required('Email is required'),
  country: Yup.string().required('Country is required'),
  state: Yup.string().required('State is required'),
  townorcity: Yup.string().required('Town/City is required'),
  houseorflatNumber: Yup.string().required('House/Flat Number is required'),
  streetAddress: Yup.string().required('Street Address is required'),
  postalCode: Yup.string().required('Postal Code is required'),
});

const Profile = () => {
  const [image, setImage] = useState('');
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  return (
    <>
      <Formik
        initialValues={{
          firstName: '',
          lastName: '',
          contactNumber: '',
          emailAddress: '',
          country: '',
          state: '',
          townorcity: '',
          houseorflatNumber: '',
          streetAddress: '',
          postalCode: '',
        }}
        validationSchema={ProfileEditSchema}
        onSubmit={(values) => {
          console.log(values);
        }}
      >
        {({ errors, touched }) => (
          <Form>
            <Box
              maxW='100%'
              mx='auto'
              p={6}
              bg='white'
              boxShadow='md'
              borderRadius='8px'
            >
              <Text fontSize='2xl' fontWeight='bold' mb={4}>
                Edit Profile
              </Text>

              <Flex justifyContent='center' mb={4}>
                {image ? (
                  <Avatar
                    src={image}
                    alt='Profile'
                    boxSize='150px'
                    borderRadius='full'
                  />
                ) : (
                  <Box boxSize='150px' bg='gray.200' borderRadius='full'></Box>
                )}
              </Flex>

              <Text
                mb={6}
                color='#0188A0'
                textAlign='center'
                cursor='pointer'
                onClick={() => setIsCameraOpen(true)}
              >
                Change Image
              </Text>

              {isCameraOpen && (
                <CaptureImage
                  isOpen={isCameraOpen}
                  onClose={() => setIsCameraOpen(false)}
                  setImage={setImage}
                />
              )}

              <Stack direction={['column', 'row']} spacing={6} my={8}>
                <Box w={['100%']}>
                  <Text mb={1}>First Name</Text>
                  <Field name='firstName'>
                    {({ field }) => (
                      <Input
                        {...field}
                        placeholder='Enter first Name'
                        isInvalid={touched.firstName && errors.firstName}
                      />
                    )}
                  </Field>
                  {touched.firstName && errors.firstName && (
                    <Text color='red.500'>{errors.firstName}</Text>
                  )}
                </Box>
                <Box w={['100%']}>
                  <Text mb={1}>Last Name</Text>
                  <Field name='lastName'>
                    {({ field }) => (
                      <Input
                        {...field}
                        placeholder='Enter last Name'
                        isInvalid={touched.lastName && errors.lastName}
                      />
                    )}
                  </Field>
                  {touched.lastName && errors.lastName && (
                    <Text color='red.500'>{errors.lastName}</Text>
                  )}
                </Box>
              </Stack>

              <Stack direction={['column', 'row']} spacing={6} my={8}>
                <Box w={['100%']}>
                  <Text mb={1}>Contact Number</Text>
                  <Field name='contactNumber'>
                    {({ field }) => (
                      <Input
                        {...field}
                        placeholder='Enter contact number'
                        isInvalid={
                          touched.contactNumber && errors.contactNumber
                        }
                      />
                    )}
                  </Field>
                  {touched.contactNumber && errors.contactNumber && (
                    <Text color='red.500'>{errors.contactNumber}</Text>
                  )}
                </Box>
                <Box w={['100%']}>
                  <Text mb={1}>Email Address</Text>
                  <Field name='emailAddress'>
                    {({ field }) => (
                      <Input
                        {...field}
                        placeholder='Enter email address'
                        isInvalid={touched.emailAddress && errors.emailAddress}
                      />
                    )}
                  </Field>
                  {touched.emailAddress && errors.emailAddress && (
                    <Text color='red.500'>{errors.emailAddress}</Text>
                  )}
                </Box>
              </Stack>
              <Stack direction={['column', 'row']} spacing={6} my={8}>
                <Box w={['100%']}>
                  <Text mb={1}>Country</Text>
                  <Field name='country'>
                    {({ field }) => (
                      <Input
                        {...field}
                        placeholder='Enter your country of residence'
                        isInvalid={touched.country && errors.country}
                      />
                    )}
                  </Field>
                  {touched.country && errors.country && (
                    <Text color='red.500'>{errors.country}</Text>
                  )}
                </Box>
                <Box w={['100%']}>
                  <Text mb={1}>State</Text>
                  <Field name='state'>
                    {({ field }) => (
                      <Input
                        {...field}
                        placeholder='Enter your state'
                        isInvalid={touched.state && errors.state}
                      />
                    )}
                  </Field>
                  {touched.state && errors.state && (
                    <Text color='red.500'>{errors.state}</Text>
                  )}
                </Box>
              </Stack>

              <Stack direction={['column', 'row']} spacing={6} my={8}>
                <Box w={['100%']}>
                  <Text mb={1}>Town/City</Text>
                  <Field name='townorcity'>
                    {({ field }) => (
                      <Input
                        {...field}
                        placeholder='Enter your town or city'
                        isInvalid={touched.townorcity && errors.townorcity}
                      />
                    )}
                  </Field>
                  {touched.townorcity && errors.townorcity && (
                    <Text color='red.500'>{errors.townorcity}</Text>
                  )}
                </Box>
                <Box w={['100%']}>
                  <Text mb={1}>House/Flat no.</Text>
                  <Field name='houseorflatNumber'>
                    {({ field }) => (
                      <Input
                        {...field}
                        placeholder='House or Flat Number'
                        isInvalid={
                          touched.houseorflatNumber && errors.houseorflatNumber
                        }
                      />
                    )}
                  </Field>
                  {touched.houseorflatNumber && errors.houseorflatNumber && (
                    <Text color='red.500'>{errors.houseorflatNumber}</Text>
                  )}
                </Box>
              </Stack>
              <Stack direction={['column', 'row']} spacing={6} my={8}>
                <Box w={['100%']}>
                  <Text mb={1}>Street Address</Text>
                  <Field name='streetAddress'>
                    {({ field }) => (
                      <Input
                        {...field}
                        placeholder='Street Address'
                        isInvalid={
                          touched.streetAddress && errors.streetAddress
                        }
                      />
                    )}
                  </Field>
                  {touched.streetAddress && errors.streetAddress && (
                    <Text color='red.500'>{errors.streetAddress}</Text>
                  )}
                </Box>
                <Box w={['100%']}>
                  <Text mb={1}>Postal/Zip code</Text>
                  <Field name='postalCode'>
                    {({ field }) => (
                      <Input
                        {...field}
                        placeholder='Postal Code'
                        isInvalid={touched.postalCode && errors.postalCode}
                      />
                    )}
                  </Field>
                  {touched.postalCode && errors.postalCode && (
                    <Text color='red.500'>{errors.postalCode}</Text>
                  )}
                </Box>
              </Stack>

              <Button bg='brand.300' colorScheme='orange' mt={4} type='submit'>
                Submit
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default Profile;
