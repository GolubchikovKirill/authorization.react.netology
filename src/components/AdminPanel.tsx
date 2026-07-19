import type { WithAuthorizationProps } from '../hoc/withAuthorization';

/** Пример защищённого компонента, доступного только пользователям с ролью admin */
function AdminPanel({ currentUser }: WithAuthorizationProps) {
  return (
    <div className="admin-panel">
      <h2>Админская панель</h2>
      <p>Добро пожаловать! Ваши роли: {currentUser?.roles.join(', ')}</p>
    </div>
  );
}

export default AdminPanel;
