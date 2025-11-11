import { useState } from 'react';
import axios from 'axios';

/**
 * Simple login form that authenticates against the `/api/login` endpoint.
 * On success it stores the token in local storage and invokes the
 * onLogin callback provided by the parent.
 */
export default function LoginForm({ apiBase, onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await axios.post(`${apiBase}/api/login`, { username, password });
      const { token } = res.data;
      localStorage.setItem('token', token);
      onLogin(token);
    } catch (err) {
      setError('Invalid username or password');
    }
  };
  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '300px', margin: '2rem auto' }}>
      <h2>Sign In</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="username" style={{ display: 'block', marginBottom: '0.25rem' }}>Username</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
          style={{ width: '100%', padding: '0.5rem' }}
        />
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="password" style={{ display: 'block', marginBottom: '0.25rem' }}>Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{ width: '100%', padding: '0.5rem' }}
        />
      </div>
      <button type="submit" style={{ width: '100%', padding: '0.5rem', background: '#0A3D62', color: 'white', border: 'none' }}>Login</button>
    </form>
  );
}