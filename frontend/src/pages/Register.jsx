import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Apple } from 'lucide-react';
import { useAuth } from '../state/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', age: 12, gender: 'female' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.includes('@') || form.password.length < 6 || Number(form.age) < 1) {
      setError('Fill all fields. Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await register({ ...form, age: Number(form.age) });
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-screen">
      <form className="auth-card" onSubmit={submit}>
        <div className="brand auth-brand"><Apple /> <span>Diet Balance</span></div>
        <h1>Register</h1>
        <label>Name
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label>Email
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label>Password
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <div className="form-grid">
          <label>Age
            <input type="number" min="1" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
          </label>
          <label>Gender
            <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </label>
        </div>
        {error && <p className="error">{error}</p>}
        <button className="primary" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
        <p className="muted">Already registered? <Link to="/login">Login</Link></p>
      </form>
    </section>
  );
}

