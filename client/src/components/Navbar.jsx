import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import NotificationBell from './NotificationBell';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar fade-in">
            <Link to="/" className="brand">
                <span style={{ fontSize: '1.8rem' }}>🎗️</span> LifeShare
            </Link>
            <ul style={{ listStyle: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <li><Link to="/directory">Directory</Link></li>
                <li><Link to="/available-organs">Search Organs</Link></li>

                <li className="dropdown">
                    <span className="dropdown-trigger">
                        Guides <small style={{ marginLeft: '4px', opacity: 0.7 }}>▼</small>
                    </span>
                    <div className="dropdown-content">
                        <Link to="/guides/recipient">Recipient Guide</Link>
                        <Link to="/guides/transplant">Transplant Guide</Link>
                    </div>
                </li>
                {user ? (
                    <>
                        <li><Link to="/pledge">Pledge</Link></li>
                        {user.role === 'admin' && <li><Link to="/admin-dashboard" style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>Admin Dashboard</Link></li>}
                        <div style={{ padding: '0 0.5rem' }}><NotificationBell /></div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '0.5rem' }}>
                            <Link to="/dashboard" style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Dashboard</Link>
                            <button onClick={onLogout} className="btn btn-sm" style={{ padding: '0.4rem 1rem', borderRadius: '8px' }}>
                                Logout
                            </button>
                        </div>
                    </>
                ) : (
                    <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '1rem' }}>
                        <Link to="/admin-login" className="btn btn-outline" style={{ padding: '0.4rem 1.2rem', borderRadius: '8px', border: '1px solid #333', color: '#333' }}>Admin</Link>
                        <Link to="/login" className="btn btn-outline" style={{ padding: '0.4rem 1.2rem', borderRadius: '8px' }}>Login</Link>
                        <Link to="/register" className="btn" style={{ padding: '0.4rem 1.2rem', borderRadius: '8px' }}>Register</Link>
                    </div>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;
