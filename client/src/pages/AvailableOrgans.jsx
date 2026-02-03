import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const AvailableOrgans = () => {
    const [filters, setFilters] = useState({ bloodGroup: '', organType: '' });
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    const organTypes = [
        { name: 'Heart', icon: '❤️' },
        { name: 'Lungs', icon: '🫁' },
        { name: 'Liver', icon: '🩹' },
        { name: 'Kidneys', icon: '🧬' },
        { name: 'Pancreas', icon: '🩸' },
        { name: 'Small Intestine', icon: '🧠' },
        { name: 'Eyes (Cornea)', icon: '👁️' },
        { name: 'Skin', icon: '🧤' },
        { name: 'Bones', icon: '🦴' }
    ];

    const onChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

    const fetchOrgans = async (e) => {
        if (e) e.preventDefault();
        setLoading(true);
        setSearched(true);
        try {
            const res = await axios.get(`http://localhost:5000/api/pledges/search?bloodGroup=${filters.bloodGroup}&organType=${filters.organType}`);
            setResults(res.data);
        } catch (error) {
            console.error('Error searching organs:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrgans();
    }, []);

    const getOrganIcon = (name) => {
        const found = organTypes.find(o => o.name === name);
        return found ? found.icon : '🩺';
    };

    const handleConnect = async (pledge) => {
        if (!user) {
            alert('Please login to connect with a donor');
            navigate('/login');
            return;
        }

        try {
            // Check if donor is not the current user
            if (user._id === pledge.donorId) {
                alert('You cannot connect with yourself.');
                return;
            }

            // For now, we simulate sending a request/notification
            // In a real app, this would call an API like axios.post('/api/requests', ...)
            alert(`Connect Request Sent! You have successfully expressed interest in ${pledge.donorName}'s ${pledge.organ}. The donor and relevant hospitals will be notified.`);

            // Optional: You could redirect to dashboard or requests page
            // navigate('/dashboard');
        } catch (error) {
            console.error('Error connecting with donor:', error);
            alert('Failed to connect with donor. Please try again.');
        }
    };

    return (
        <div className="container" style={{ padding: '3rem 0' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1a202c', marginBottom: '1rem' }}>Available Organs</h1>
                <p style={{ fontSize: '1.2rem', color: '#4a5568', maxWidth: '700px', margin: '0 auto' }}>
                    Connect with life-saving donors. Use the filters below to find specific matches.
                </p>
            </div>

            <div className="card" style={{
                marginBottom: '3rem',
                padding: '2rem',
                borderRadius: '20px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                border: '1px solid #edf2f7'
            }}>
                <form onSubmit={fetchOrgans} style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
                    <div style={{ flex: 1, minWidth: '250px' }}>
                        <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '600', color: '#4a5568' }}>Blood Group</label>
                        <select
                            name="bloodGroup"
                            value={filters.bloodGroup}
                            onChange={onChange}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: '12px',
                                border: '2px solid #e2e8f0',
                                fontSize: '1rem',
                                outline: 'none',
                                transition: 'border-color 0.2s'
                            }}
                        >
                            <option value="">All Blood Groups</option>
                            {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                        </select>
                    </div>
                    <div style={{ flex: 1, minWidth: '250px' }}>
                        <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '600', color: '#4a5568' }}>Organ Type</label>
                        <select
                            name="organType"
                            value={filters.organType}
                            onChange={onChange}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: '12px',
                                border: '2px solid #e2e8f0',
                                fontSize: '1rem',
                                outline: 'none',
                                transition: 'border-color 0.2s'
                            }}
                        >
                            <option value="">All Organ Types</option>
                            {organTypes.map(ot => <option key={ot.name} value={ot.name}>{ot.icon} {ot.name}</option>)}
                        </select>
                    </div>
                    <button
                        type="submit"
                        className="btn"
                        style={{
                            minWidth: '150px',
                            height: '52px',
                            borderRadius: '12px',
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            backgroundColor: '#cc0000',
                            color: 'white',
                            transition: 'transform 0.2s, background-color 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                        onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                    >
                        Search Matches
                    </button>
                </form>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '4rem' }}>
                    <div className="spinner" style={{ margin: '0 auto 1.5rem auto' }}></div>
                    <p style={{ color: '#718096', fontSize: '1.1rem' }}>Searching our database for life-saving matches...</p>
                </div>
            ) : results.length > 0 ? (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: '2rem'
                }}>
                    {results.map((pledge, index) => (
                        <div key={index} className="card organ-card" style={{
                            padding: '1.5rem',
                            borderRadius: '20px',
                            border: '1px solid #edf2f7',
                            transition: 'all 0.3s ease',
                            cursor: 'default',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    backgroundColor: '#fff5f5',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.5rem'
                                }}>
                                    {getOrganIcon(pledge.organ)}
                                </div>
                                <span style={{
                                    backgroundColor: '#e6fffa',
                                    color: '#2c7a7b',
                                    padding: '0.4rem 0.8rem',
                                    borderRadius: '20px',
                                    fontSize: '0.75rem',
                                    fontWeight: 'bold',
                                    textTransform: 'uppercase'
                                }}>
                                    {pledge.status}
                                </span>
                            </div>

                            <div>
                                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.25rem' }}>{pledge.organ}</h3>
                                <p style={{ margin: 0, color: '#4a5568', fontSize: '0.9rem' }}>
                                    Donor: <strong style={{ color: '#1a202c' }}>{pledge.donorName}</strong>
                                </p>
                            </div>

                            <div style={{
                                marginTop: '0.5rem',
                                padding: '1rem',
                                backgroundColor: '#f7fafc',
                                borderRadius: '12px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span style={{ color: '#718096', fontSize: '0.85rem' }}>Blood Group</span>
                                <span style={{
                                    fontWeight: 'bold',
                                    fontSize: '1.1rem',
                                    color: '#cc0000',
                                    backgroundColor: 'white',
                                    padding: '0.2rem 0.6rem',
                                    borderRadius: '6px',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                                }}>{pledge.bloodGroup}</span>
                            </div>

                            <button
                                className="btn btn-outline"
                                onClick={() => handleConnect(pledge)}
                                style={{
                                    width: '100%',
                                    marginTop: '0.5rem',
                                    borderRadius: '10px',
                                    fontSize: '0.9rem',
                                    borderColor: '#cc0000',
                                    color: '#cc0000'
                                }}
                            >
                                Connect with Donor
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="card" style={{
                    textAlign: 'center',
                    padding: '5rem 2rem',
                    borderRadius: '24px',
                    border: '2px dashed #e2e8f0',
                    backgroundColor: '#f8fafc'
                }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🔍</div>
                    <h3 style={{ fontSize: '1.5rem', color: '#2d3748', marginBottom: '1rem' }}>
                        {searched ? "No matching organs found" : "No available organs at the moment"}
                    </h3>
                    <p style={{ color: '#718096', maxWidth: '500px', margin: '0 auto 2rem auto', lineHeight: '1.6' }}>
                        We couldn't find any donors matching your specific criteria. Try adjusting your filters or check back later.
                        In case of emergency, please contact local transplant authorities.
                    </p>
                    <button className="btn" onClick={() => setFilters({ bloodGroup: '', organType: '' })} style={{
                        backgroundColor: '#edf2f7',
                        color: '#4a5568'
                    }}>
                        Clear All Filters
                    </button>
                </div>
            )}
        </div>
    );
};

export default AvailableOrgans;
