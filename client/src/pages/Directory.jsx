import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const Directory = () => {
    const { user } = useContext(AuthContext);
    const [hospitals, setHospitals] = useState([]);
    const [filters, setFilters] = useState({ city: '', state: '', type: '' });
    const [loading, setLoading] = useState(false);

    const fetchHospitals = async () => {
        setLoading(true);
        try {
            const { city, state, type } = filters;
            const res = await axios.get(`http://localhost:5000/api/hospitals?city=${city}&state=${state}&type=${type}`);
            setHospitals(res.data);
        } catch (error) {
            console.error('Error fetching hospitals:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this facility?')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                await axios.delete(`http://localhost:5000/api/hospitals/${id}`, config);
                fetchHospitals(); // Refresh the list
            } catch (error) {
                console.error('Error deleting hospital:', error);
                alert(error.response?.data?.message || 'Failed to delete');
            }
        }
    };

    useEffect(() => {
        fetchHospitals();
    }, []);

    const onChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div>
                    <h1>Transplant Directory</h1>
                    <p>Find hospitals, NGOs, and support groups near you.</p>
                </div>
                {user && user.role === 'admin' && (
                    <Link to="/add-hospital" className="btn">Add Hospital</Link>
                )}
            </div>

            <div className="card" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <input type="text" name="city" placeholder="City" value={filters.city} onChange={onChange} style={{ flex: 1 }} />
                <input type="text" name="state" placeholder="State" value={filters.state} onChange={onChange} style={{ flex: 1 }} />
                <select name="type" value={filters.type} onChange={onChange} style={{ flex: 1 }}>
                    <option value="">All Types</option>
                    <option value="Hospital">Hospital</option>
                    <option value="NGO">NGO</option>
                    <option value="Support Group">Support Group</option>
                </select>
                <button className="btn" onClick={fetchHospitals}>Search</button>
            </div>

            {loading ? <p>Searching...</p> : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {hospitals.length > 0 ? hospitals.map(h => (
                        <div key={h._id} className="card">
                            <h3>{h.name}</h3>
                            <p><strong>Type:</strong> {h.type}</p>
                            <p><strong>Location:</strong> {h.city}, {h.state}</p>
                            <p><strong>Address:</strong> {h.address}</p>
                            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                <a href={`tel:${h.contact}`} className="btn btn-sm btn-outline">Call</a>
                                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name + ' ' + h.address)}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline">Map</a>
                                {user && user.role === 'admin' && (
                                    <>
                                        <Link to={`/edit-hospital/${h._id}`} className="btn btn-sm btn-outline">Edit</Link>
                                        <button
                                            onClick={() => handleDelete(h._id)}
                                            className="btn btn-sm"
                                            style={{ backgroundColor: '#dc3545', color: 'white' }}
                                        >
                                            Delete
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    )) : <p>No results found. Try a different search.</p>}
                </div>
            )}
        </div>
    );
};

export default Directory;
