import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'user',
        bloodGroup: '',
        hospitalName: '',
    });

    const { name, email, password, role, bloodGroup, hospitalName } = formData;
    const { register, user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');

    useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        const res = await register(formData);
        if (!res.success) {
            setError(res.error);
        }
    };

    return (
        <div className="card" style={{ maxWidth: '500px', margin: '5rem auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Register</h2>
            {error && <div className="alert">{error}</div>}
            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={name}
                        onChange={onChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        name="email"
                        value={email}
                        onChange={onChange}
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

                <div className="form-group">
                    <label htmlFor="role">Sign up as...</label>
                    <select name="role" value={role} onChange={onChange}>
                        <option value="user">Regular User (Donor & Recipient)</option>
                        <option value="hospital">Hospital Facility</option>
                    </select>
                </div>

                {role === 'user' && (
                    <div className="form-group">
                        <label htmlFor="bloodGroup">Blood Group</label>
                        <select name="bloodGroup" value={bloodGroup} onChange={onChange} required={role === 'user'}>
                            <option value="">Select Blood Group</option>
                            <option value="A+">A+</option>
                            <option value="A-">A-</option>
                            <option value="B+">B+</option>
                            <option value="B-">B-</option>
                            <option value="AB+">AB+</option>
                            <option value="AB-">AB-</option>
                            <option value="O+">O+</option>
                            <option value="O-">O-</option>
                        </select>
                    </div>
                )}

                {role === 'hospital' && (
                    <div className="form-group">
                        <label htmlFor="hospitalName">Hospital Name</label>
                        <input
                            type="text"
                            name="hospitalName"
                            value={hospitalName}
                            onChange={onChange}
                            required={role === 'hospital'}
                        />
                    </div>
                )}

                <button type="submit" className="btn btn-block" style={{ marginTop: '1.5rem' }}>
                    Register
                </button>
            </form>
        </div>
    );
};

export default Register;
