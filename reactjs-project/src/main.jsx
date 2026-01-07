import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { ChakraProvider, extendTheme } from '@chakra-ui/react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router/router.jsx';

const colors = {
  brand: {
    100: '#00353E',
    200: '#515151',
    300: '#D47506',
    400: '#118331',
    500: '#F90404',
    600: '#EEEEEE',
    700: '#C9C9C9',
    800: '#F5F5F5',
  },
};

const theme = extendTheme({ colors });

const toastOptions = {
  defaultOptions: {
    position: 'bottom-right',
    duration: 5000,
    isClosable: true,
    variant: 'solid',
  },
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChakraProvider theme={theme} toastOptions={toastOptions}>
      <RouterProvider router={router} />
    </ChakraProvider>
  </StrictMode>
);
