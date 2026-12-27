import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AppRoute } from '../../routes';
import { State } from '../../store/root-reducer';
import Spinner from '../spinner/spinner';

type PrivateRouteProps = {
  children: JSX.Element;
};

function PrivateRoute({ children }: PrivateRouteProps): JSX.Element {
  const authorizationStatus = useSelector((state: State) => state.user.authorizationStatus);
  const isAuthChecked = useSelector((state: State) => state.user.isAuthChecked);

  if (!isAuthChecked) {
    return <Spinner />;
  }

  return authorizationStatus ? children : <Navigate to={AppRoute.Login} />;
}

export default PrivateRoute;
