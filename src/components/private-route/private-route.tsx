import { Navigate } from 'react-router-dom';
import { AppRoute } from '../../routes';
import { useSelector } from 'react-redux';
import { State } from '../../store/root-reducer';

type PrivateRouteProps = {
  children: JSX.Element;
};

function PrivateRoute({children}: PrivateRouteProps): JSX.Element {
  const authorizationStatus = useSelector((state: State) => state.user.authorizationStatus);
  return authorizationStatus ? children : <Navigate to={AppRoute.Login} />;
}

export default PrivateRoute;
