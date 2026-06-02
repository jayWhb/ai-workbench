import { useEffect, useState } from 'react';
import { getUsers } from './services/user';
import type { User } from './types/user';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getUsers()
      .then((result) => {
        console.log(result,'--result');
        
        setUsers(result.list);
      })
      .catch((err: unknown) => {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('加载失败');
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>加载中...</p>;
  }

  if (error) {
    return <p>加载失败：{error}</p>;
  }

  return (
    <main>
      <h1>用户管理</h1>

      <table>
        <thead>
          <tr>
            <th>姓名</th>
            <th>邮箱</th>
            <th>状态</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.status === 'active' ? '启用' : '禁用'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default App;