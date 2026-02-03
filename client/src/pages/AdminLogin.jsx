import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const AdminLogin = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const { email, password } = formData;
    const { login, user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');

    useEffect(() => {
        if (user) {
            if (user.role === 'admin') {
                navigate('/admin-dashboard');
            } else {
                setError('Not authorized as an admin');
            }
        }
    }, [user, navigate]);

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        const res = await login(email, password);
        if (!res.success) {
            setError(res.error);
        } else {
            // Check if logged in user is admin
            // The useEffect will handle redirection if successful
        }
    };

    return (
        <div className="card" style={{ maxWidth: '500px', margin: '5rem auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>
                🔒 Admin Login
            </h2>
            <p style={{ textAlign: 'center', marginBottom: '1.5rem', opacity: 0.7 }}>
                Authorized Access Only
            </p>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Admin Email</label>
                    <input
                        type="email"
                        name="email"
                        value={email}
                        onChange={onChange}
                        placeholder="admin@lifeshare.com"
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={onChange}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-block" style={{ marginTop: '1.5rem' }}>
                    Login as Admin
                </button>
            </form>
        </div>
    );
};

export default AdminLogin;
