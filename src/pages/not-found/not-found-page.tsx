import { Link } from 'react-router-dom';
import { AppRoute } from '../../routes';
import Header from '../../components/header/header';

function NotFoundPage(): JSX.Element {
  return (
    <div className="page">
      <Header />
      <main className="page__main">
        <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
          <h1>404 Not Found</h1>
          <p>Такой страницы не существует.</p>
          <Link to={AppRoute.Main}>Вернуться на главную</Link>
        </div>
      </main>
    </div>
  );
}

export default NotFoundPage;
