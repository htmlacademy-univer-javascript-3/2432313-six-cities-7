import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './app-routes';

export default function App(): JSX.Element {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
