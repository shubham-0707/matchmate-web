import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields'); return; }
    setLoading(true);
    setTimeout(() => {
      navigate('/team-select', { state: { name: email.split('@')[0] }, replace: true });
    }, 800);
  };

  return (
    <div className="auth-screen">
      <div className="card card-elevated auth-card">
        <div style={{ fontSize: 48, textAlign: 'center', marginBottom: 8 }}>🏏</div>
        <h2>Welcome Back!</h2>
        <p className="auth-subtitle">Sign in to join the cricket community</p>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input className="input" type="email" placeholder="you@example.com" value={email} onChange={e => { setEmail(e.target.value); setError(''); }} />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input className="input" type="password" placeholder="Your password" value={password} onChange={e => { setPassword(e.target.value); setError(''); }} />
          </div>
          <button className="btn btn-primary btn-full" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>
        <p className="auth-link">New here? <a onClick={() => navigate('/signup')}>Sign Up</a></p>
      </div>
    </div>
  );
}

export function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { selectTeam } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) { setError('Please fill in all fields'); return; }
    setLoading(true);
    setTimeout(() => navigate('/team-select', { state: { name } }), 800);
  };

  return (
    <div className="auth-screen">
      <div className="card card-elevated auth-card">
        <div style={{ fontSize: 48, textAlign: 'center', marginBottom: 8 }}>🏏</div>
        <h2>Join MatchMate</h2>
        <p className="auth-subtitle">Create your fan profile</p>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Display Name</label>
            <input className="input" placeholder="CricketFan42" value={name} onChange={e => { setName(e.target.value); setError(''); }} />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input className="input" type="email" placeholder="you@example.com" value={email} onChange={e => { setEmail(e.target.value); setError(''); }} />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input className="input" type="password" placeholder="Choose a password" value={password} onChange={e => { setPassword(e.target.value); setError(''); }} />
          </div>
          <button className="btn btn-primary btn-full" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>
        <p className="auth-link">Already have an account? <a onClick={() => navigate('/login')}>Login</a></p>
      </div>
    </div>
  );
}
