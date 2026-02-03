import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import OrganSearch from './OrganSearch';

const RecipientDashboard = () => {
    const { user } = useContext(AuthContext);
    const [requests, setRequests] = useState([]);
    const [formData, setFormData] = useState({
        organType: '',
        bloodGroup: user.bloodGroup || '',
        reason: '',
    });

    const { organType, bloodGroup, reason } = formData;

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
            console.error(error);
        }
    };

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.post('http://localhost:5000/api/requests', formData, config);
            alert('Request submitted successfully!');
            fetchMyRequests();
            setFormData({ ...formData, organType: '', reason: '' }); // Reset form
        } catch (error) {
            console.error(error);
            alert('Error submitting request');
        }
    };

    return (
        <div>
            <h2>Recipient Dashboard</h2>
            <p>Welcome, {user.name}. You can request organs here.</p>

            <div className="grid-2">
                <div className="card">
                    <h3>Request an Organ</h3>
                    <form onSubmit={onSubmit}>
                        <div className="form-group">
                            <label>Organ Type</label>
                            <select name="organType" value={organType} onChange={onChange} required>
                                <option value="">Select Organ</option>
                                <option value="Kidney">Kidney</option>
                                <option value="Liver">Liver</option>
                                <option value="Heart">Heart</option>
                                <option value="Lungs">Lungs</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Blood Group</label>
                            <select name="bloodGroup" value={bloodGroup} onChange={onChange} required>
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
                        <div className="form-group">
                            <label>Reason / Medical Condition</label>
                            <textarea name="reason" value={reason} onChange={onChange} required></textarea>
                        </div>
                        <button type="submit" className="btn">Submit Request</button>
                    </form>
                </div>

                <div className="card">
                    <h3>My Requests</h3>
                    {requests.length === 0 ? (
                        <p>No requests yet.</p>
                    ) : (
                        <ul>
                            {requests.map((req) => (
                                <li key={req._id} style={{ borderBottom: '1px solid #ccc', padding: '0.5rem 0' }}>
                                    <strong>{req.organType}</strong> ({req.status})
                                    <br />
                                    <small>Reason: {req.reason}</small>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
            <OrganSearch />
        </div>
    );
};

export default RecipientDashboard;
