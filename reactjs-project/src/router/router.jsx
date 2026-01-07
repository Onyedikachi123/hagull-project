import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppRoutes } from './paths';
import App from '../App';
import Dashboard from '../pages/dashboard';
import PrivateRoute from './privateRoutes';
import Profile from '../pages/profile';
import Orders from '../pages/orders';
import Transactions from '../pages/transactions';
import Chat from '../pages/chat';
import Analytics from '../pages/analytics';
import Promotions from '../pages/promotions';
import Settings from '../pages/settings';
import NotFound from '../pages/error/NotFound';

export const router = createBrowserRouter([
  {
    path: AppRoutes.app,
    element: <App />,
    children: [
      { index: true, element: <Navigate to={AppRoutes.dashboard} /> },
      {
        path: AppRoutes.dashboard,
        element: <PrivateRoute element={Dashboard} />,
      },
      {
        path: AppRoutes.profile,
        element: <PrivateRoute element={Profile} />,
      },
      {
        path: AppRoutes.orders,
        element: <PrivateRoute element={Orders} />,
      },
      {
        path: AppRoutes.transactions,
        element: <PrivateRoute element={Transactions} />,
      },
      {
        path: AppRoutes.chat,
        element: <PrivateRoute element={Chat} />,
      },
      {
        path: AppRoutes.analytics,
        element: <PrivateRoute element={Analytics} />,
      },
      {
        path: AppRoutes.promotions,
        element: <PrivateRoute element={Promotions} />,
      },
      {
        path: AppRoutes.settings,
        element: <PrivateRoute element={Settings} />,
      },
    ],
  }, 
  //404 route
  {
    path: '*',
    element: <NotFound />,
  },
]);
