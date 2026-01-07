import { Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { AppRoutes } from './paths';
import Unauthorized from '../pages/error/Unauthorized';

const PrivateRoute = ({ element: Element, roles }) => {
  const isAuthenticated = true;
  const userRole = sessionStorage.getItem('userRole');

  if (!isAuthenticated) {
    return <Navigate to={AppRoutes.dashboard} replace />;
  }

  if (roles && !roles?.map(role => role?.toLowerCase()).includes(userRole?.toLowerCase())) {
    return <Unauthorized />;
  }

  return <Element />;
};

PrivateRoute.propTypes = {
  element: PropTypes.elementType.isRequired,
  roles: PropTypes.arrayOf(PropTypes.string),
};

export default PrivateRoute;
