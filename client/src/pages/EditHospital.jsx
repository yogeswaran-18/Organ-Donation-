import { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const EditHospital = () => {
    const { id } = useParams();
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
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchHospital = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/hospitals`);
                const hospital = res.data.find(h => h._id === id);
                if (hospital) {
                    setFormData({
                        name: hospital.name,
                        type: hospital.type,
                        city: hospital.city,
                        state: hospital.state,
                        contact: hospital.contact,
                        address: hospital.address,
                        specialties: hospital.specialties.join(', ')
                    });
                } else {
                    setError('Hospital not found');
                }
            } catch (err) {
                setError('Failed to fetch hospital details');
            } finally {
                setLoading(false);
            }
        };
        fetchHospital();
    }, [id]);

    const { name, type, city, state, contact, address, specialties } = formData;

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setUpdating(true);
        setError('');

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

            await axios.put(`http://localhost:5000/api/hospitals/${id}`, body, config);
            navigate('/directory');
        } catch (err) {
            setError(err.response?.data?.message || 'Update failed');
        } finally {
            setUpdating(false);
        }
    };

    if (loading) return <div className="container">Loading...</div>;

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h2>Edit Facility</h2>
                <p>Update the information for this facility.</p>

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

                    <button type="submit" className="btn btn-block" disabled={updating}>
                        {updating ? 'Updating...' : 'Update Facility'}
                    </button>
                    <button type="button" className="btn btn-block btn-outline" onClick={() => navigate('/directory')} style={{ marginTop: '0.5rem' }}>
                        Cancel
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EditHospital;
