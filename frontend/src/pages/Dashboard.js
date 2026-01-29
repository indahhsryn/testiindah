import { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [descriptions, setDescriptions] = useState('');
  const navigate = useNavigate();

  const loadTodos = async () => {
    try {
      const res = await api.get('/todos');
      setTodos(res.data);
    } catch (err) {
      navigate('/login');
    }
  };

  const addTodo = async () => {
    await api.post('/todos', {
      title,
      descriptions,
      is_done: false,
    });
    setTitle('');
    setDescriptions('');
    loadTodos();
  };

  const toggleDone = async (todo) => {
    await api.put(`/todos/${todo.id}`, {
      is_done: !todo.is_done,
    });
    loadTodos();
  };

  const deleteTodo = async (id) => {
    await api.delete(`/todos/${id}`);
    loadTodos();
  };

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <div style={{ padding: 30, background: '#f3f4f6', minHeight: '100vh' }}>
      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <h1>Dashboard</h1>
        <button
          onClick={() => {
            localStorage.removeItem('token');
            navigate('/login');
          }}
        >
          Logout
        </button>
      </div>

      {/* Add Todo */}
      <div style={{ background: 'white', padding: 20, borderRadius: 10, marginBottom: 20 }}>
        <h3>Add Todo</h3>
        <input
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        /><br/><br/>
        <input
          placeholder="Descriptions"
          value={descriptions}
          onChange={e => setDescriptions(e.target.value)}
        /><br/><br/>
        <button onClick={addTodo}>Add Todo</button>
      </div>

      {/* Todo List */}
      <div style={{ background: 'white', padding: 20, borderRadius: 10 }}>
        <h3>My Todos (User Login Only)</h3>

        {todos.length === 0 && <p>No todos yet.</p>}

        <table width="100%" border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {todos.map(todo => (
              <tr key={todo.id}>
                <td>{todo.title}</td>
                <td>{todo.descriptions}</td>
                <td>{todo.is_done ? 'Done' : 'Pending'}</td>
                <td>
                  <button onClick={() => toggleDone(todo)}>
                    Toggle
                  </button>
                  <button onClick={() => deleteTodo(todo.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
