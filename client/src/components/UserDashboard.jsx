import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import OrganSearch from './OrganSearch';
import DigitalDonorCard from './DigitalDonorCard';

const UserDashboard = () => {
    const { user } = useContext(AuthContext);
    const [requests, setRequests] = useState([]);
    const [donorFormData, setDonorFormData] = useState({
        organType: '',
        bloodGroup: user.bloodGroup || '',
    });
    const [recipientFormData, setRecipientFormData] = useState({
        organType: '',
        bloodGroup: user.bloodGroup || '',
        reason: '',
    });

    useEffect(() => {
        fetchMyRequests();
    }, []);

    const fetchMyRequests = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };
            const { data } = await axios.get('http://localhost:5000/api/requests/my', config);
            setRequests(data);
        } catch (error) {
            console.error('Error fetching requests:', error);
        }
    };

    const handleDonorChange = (e) =>
        setDonorFormData({ ...donorFormData, [e.target.name]: e.target.value });

    const handleRecipientChange = (e) =>
        setRecipientFormData({ ...recipientFormData, [e.target.name]: e.target.value });

    const onDonorSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.post('http://localhost:5000/api/organs', donorFormData, config);
            alert('Organ pledge added successfully!');
        } catch (error) {
            console.error(error);
            alert('Error adding organ pledge');
        }
    };

    const onRecipientSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.post('http://localhost:5000/api/requests', recipientFormData, config);
            alert('Request submitted successfully!');
            fetchMyRequests();
            setRecipientFormData({ ...recipientFormData, organType: '', reason: '' });
        } catch (error) {
            console.error(error);
            alert('Error submitting request');
        }
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                alert('Profile photo selected! (Photo upload logic would be integrated with backend here)');
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="fade-in">
            {/* Profile Header Section */}
            <div className="card" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '2rem',
                marginBottom: '2rem',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                borderLeft: '5px solid var(--primary-color)'
            }}>
                <div style={{ position: 'relative' }}>
                    <div style={{
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        backgroundColor: '#edf2f7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2.5rem',
                        overflow: 'hidden',
                        border: '3px solid white',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }}>
                        {user.profilePicture ? (
                            <img src={user.profilePicture} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                            '👤'
                        )}
                    </div>
                    <label style={{
                        position: 'absolute',
                        bottom: '0px',
                        right: '0px',
                        backgroundColor: 'white',
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        fontSize: '0.9rem'
                    }}>
                        📷
                        <input type="file" onChange={handlePhotoChange} style={{ display: 'none' }} accept="image/*" />
                    </label>
                </div>
                <div>
                    <h1 style={{ margin: 0, fontSize: '1.8rem', color: '#2d3748' }}>{user.name}</h1>
                    <p style={{ margin: '0.2rem 0', color: '#718096' }}>{user.email}</p>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                        <span className="status-badge" style={{ backgroundColor: '#ebf8ff', color: '#2b6cb0', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                            {user.role === 'user' ? 'Member' : user.role}
                        </span>
                        <span className="status-badge" style={{ backgroundColor: '#fff5f5', color: '#c53030', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                            Blood Group: {user.bloodGroup}
                        </span>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }} className="dashboard-grid">
                {/* Donor Section */}
                <div className="card">
                    <h3 style={{ borderBottom: '2px solid var(--primary-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Donor Central</h3>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ marginBottom: '1rem' }}>Pledge an Organ</h4>
                        <form onSubmit={onDonorSubmit}>
                            <div className="form-group">
                                <label>Organ Type</label>
                                <select name="organType" value={donorFormData.organType} onChange={handleDonorChange} required>
                                    <option value="">Select Organ</option>
                                    <option value="Kidney">Kidney</option>
                                    <option value="Liver">Liver</option>
                                    <option value="Heart">Heart</option>
                                    <option value="Lungs">Lungs</option>
                                    <option value="Eyes">Eyes</option>
                                </select>
                            </div>
                            <button type="submit" className="btn btn-block">Pledge Now</button>
                        </form>
                    </div>

                    <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
                        <h4 style={{ marginBottom: '1rem' }}>Your Digital Donor Card</h4>
                        <DigitalDonorCard />
                        <Link to="/pledge" className="btn btn-outline" style={{ marginTop: '1rem', width: '100%' }}>Update Full Pledge</Link>
                    </div>
                </div>

                {/* Recipient Section */}
                <div className="card">
                    <h3 style={{ borderBottom: '2px solid var(--accent-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Recipient Center</h3>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ marginBottom: '1rem' }}>Request an Organ</h4>
                        <form onSubmit={onRecipientSubmit}>
                            <div className="form-group">
                                <label>Organ Type</label>
                                <select name="organType" value={recipientFormData.organType} onChange={handleRecipientChange} required>
                                    <option value="">Select Organ</option>
                                    <option value="Kidney">Kidney</option>
                                    <option value="Liver">Liver</option>
                                    <option value="Heart">Heart</option>
                                    <option value="Lungs">Lungs</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Reason / Medical Condition</label>
                                <textarea name="reason" value={recipientFormData.reason} onChange={handleRecipientChange} required style={{ minHeight: '80px' }}></textarea>
                            </div>
                            <button type="submit" className="btn btn-block" style={{ backgroundColor: 'var(--accent-color)' }}>Submit Request</button>
                        </form>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1rem' }}>My Recent Requests</h4>
                        {requests.length === 0 ? (
                            <p style={{ color: '#666', fontSize: '0.9rem' }}>No requests submitted yet.</p>
                        ) : (
                            <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                                {requests.slice(0, 5).map((req) => (
                                    <div key={req._id} style={{ padding: '0.75rem', borderBottom: '1px solid #edf2f7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ fontWeight: '600' }}>{req.organType}</div>
                                            <small style={{ color: '#666' }}>{new Date(req.createdAt).toLocaleDateString()}</small>
                                        </div>
                                        <span className={`status-badge ${req.status}`} style={{
                                            fontSize: '0.75rem',
                                            padding: '0.2rem 0.5rem',
                                            borderRadius: '4px',
                                            backgroundColor: req.status === 'pending' ? '#fff3cd' : '#d4edda',
                                            color: req.status === 'pending' ? '#856404' : '#155724'
                                        }}>
                                            {req.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
                <OrganSearch />
            </div>
        </div>
    );
};

export default UserDashboard;
