import { Navigate } from 'react-router-dom';
import { auth } from '../utils/config';

interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute = ({ children }: PrivateRouteProps) => {
  const token = auth.getToken();
  return token ? <>{children}</> : <Navigate to="/" replace />;
};

export default PrivateRoute;
