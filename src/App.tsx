import { useState } from 'react';
import withAuthorization from './hoc/withAuthorization';
import AdminPanel from './components/AdminPanel';
import type { CurrentUser } from './types';
import './App.css';

const AdminPanelWithAuth = withAuthorization(AdminPanel, ['admin']);

const USERS: Record<string, CurrentUser> = {
  guest: { roles: [] },
  user: { roles: ['user'] },
  admin: { roles: ['admin', 'user'] },
};

function App() {
  const [userKey, setUserKey] = useState<keyof typeof USERS>('guest');

  return (
    <div className="page">
      <h1>HOC withAuthorization</h1>

      <div className="user-switch">
        {(Object.keys(USERS) as Array<keyof typeof USERS>).map((key) => (
          <button
            key={key}
            type="button"
            className={key === userKey ? 'active' : ''}
            onClick={() => setUserKey(key)}
          >
            {key}
          </button>
        ))}
      </div>

      <AdminPanelWithAuth currentUser={USERS[userKey]} />
    </div>
  );
}

export default App;
