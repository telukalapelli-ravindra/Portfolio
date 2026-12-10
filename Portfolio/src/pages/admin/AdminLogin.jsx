import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import styles from './Admin.module.css';

export default function AdminLogin() {
  const { login, updatePassword } = usePortfolio();
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState('login'); // 'login' | 'updatePassword'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'updatePassword') {
        const msg = await updatePassword(username.trim(), password);
        setSuccess(typeof msg === 'string' && msg.trim() ? msg : 'Password updated successfully! You can now sign in.');
        setMode('login');
        setPassword('');
      } else {
        await login(username.trim(), password);
        if (location.pathname === '/login') {
          navigate('/admin');
        }
      }
    } catch (err) {
      setError(err?.message || 'Authentication failed. Check your credentials and backend server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.adminPage} style={{ justifyContent: 'center', alignItems: 'center', padding: '24px' }}>
      <div className={styles.section} style={{ maxWidth: '420px', width: '100%' }}>
        <Link to="/" className={styles.backLink} style={{ marginBottom: '16px', display: 'inline-block' }}>
          ← Back to Portfolio
        </Link>

        <h1 className={styles.pageTitle} style={{ fontSize: '1.5rem', marginBottom: '6px' }}>
          {mode === 'login' ? 'Admin Sign In' : 'Update Admin Password'}
        </h1>
        <p className={styles.pageSubtitle} style={{ marginBottom: '20px' }}>
          {mode === 'login'
            ? 'Authenticate with your Portfolio Backend credentials to manage data.'
            : 'Enter your admin username and new password to update your credentials.'}
        </p>

        {error && (
          <div style={{
            padding: '10px 14px',
            borderRadius: '8px',
            background: 'rgba(244, 63, 94, 0.12)',
            border: '1px solid rgba(244, 63, 94, 0.4)',
            color: '#f43f5e',
            fontSize: '0.88rem',
            marginBottom: '14px',
          }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{
            padding: '10px 14px',
            borderRadius: '8px',
            background: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            color: '#10b981',
            fontSize: '0.88rem',
            marginBottom: '14px',
          }}>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className={styles.field} style={{ marginBottom: '14px' }}>
            <label className={styles.label}>Username</label>
            <input
              className={styles.input}
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
              required
            />
          </div>

          <div className={styles.field} style={{ marginBottom: '20px' }}>
            <label className={styles.label}>{mode === 'login' ? 'Password' : 'New Password'}</label>
            <input
              className={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === 'login' ? 'Enter password' : 'Enter new password'}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              required
            />
          </div>

          <button
            type="submit"
            className={styles.btnPrimary}
            style={{ width: '100%' }}
            disabled={loading}
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Update Password'}
          </button>
        </form>

        <div style={{ marginTop: '16px', textAlign: 'center', fontSize: '0.9rem' }}>
          {mode === 'login' ? (
            <button
              type="button"
              onClick={() => { setMode('updatePassword'); setError(''); setSuccess(''); }}
              style={{ background: 'none', border: 'none', color: '#7c3aed', cursor: 'pointer', fontWeight: 600 }}
            >
              Update password
            </button>
          ) : (
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); setSuccess(''); }}
              style={{ background: 'none', border: 'none', color: '#7c3aed', cursor: 'pointer', fontWeight: 600 }}
            >
              Back to Sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
