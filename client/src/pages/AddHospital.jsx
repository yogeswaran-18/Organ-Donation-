import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const AddHospital = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        type: 'Hospital',
        city: '',
        state: '',
        contact: '',
        address: '',
        specialties: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { name, type, city, state, contact, address, specialties } = formData;

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (!user) {
            setError('Please login to add a hospital');
            setLoading(false);
            return;
        }

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const body = {
                ...formData,
                specialties: specialties.split(',').map(s => s.trim()).filter(s => s !== '')
            };

            await axios.post('http://localhost:5000/api/hospitals', body, config);
            navigate('/directory');
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h2>Add New Facility</h2>
                <p>Register a new hospital, NGO, or support group to the directory.</p>

                {error && <div className="alert alert-danger" style={{ marginBottom: '1rem', color: 'red' }}>{error}</div>}

                <form onSubmit={onSubmit}>
                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                        <label>Facility Name</label>
                        <input type="text" name="name" value={name} onChange={onChange} required />
                    </div>

                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                        <label>Type</label>
                        <select name="type" value={type} onChange={onChange} required>
                            <option value="Hospital">Hospital</option>
                            <option value="NGO">NGO</option>
                            <option value="Support Group">Support Group</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>City</label>
                            <input type="text" name="city" value={city} onChange={onChange} required />
                        </div>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>State</label>
                            <input type="text" name="state" value={state} onChange={onChange} required />
                        </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                        <label>Contact Number</label>
                        <input type="text" name="contact" value={contact} onChange={onChange} required />
                    </div>

                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                        <label>Address</label>
                        <textarea name="address" value={address} onChange={onChange} required rows="3"></textarea>
                    </div>

                    <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                        <label>Specialties (comma separated)</label>
                        <input type="text" name="specialties" value={specialties} onChange={onChange} placeholder="e.g. Kidney, Liver, Eye" />
                    </div>

                    <button type="submit" className="btn btn-block" disabled={loading}>
                        {loading ? 'Adding...' : 'Add Facility'}
                    </button>
                    <button type="button" className="btn btn-block btn-outline" onClick={() => navigate('/directory')} style={{ marginTop: '0.5rem' }}>
                        Cancel
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddHospital;
