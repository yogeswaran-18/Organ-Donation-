import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const HospitalDashboard = () => {
    const { user } = useContext(AuthContext);
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };
            const { data } = await axios.get('http://localhost:5000/api/requests', config);
            setRequests(data);
        } catch (error) {
            console.error(error);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`
                },
            };
            await axios.put(`http://localhost:5000/api/requests/${id}`, { status }, config);
            fetchRequests();
        } catch (error) {
            console.error(error);
            alert('Error updating status');
        }
    };

    return (
        <div>
            <h2>Hospital Dashboard</h2>
            <p>Welcome, {user.name} ({user.hospitalName}). Manage patient requests.</p>

            <div className="card">
                <h3>Manage Patient Requests</h3>
                {requests.length === 0 ? (
                    <p>No requests found.</p>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '2px solid #ddd' }}>
                                <th>Recipient</th>
                                <th>Organ</th>
                                <th>Blood Group</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.map(req => (
                                <tr key={req._id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td>{req.recipient?.name}</td>
                                    <td>{req.organType}</td>
                                    <td>{req.bloodGroup}</td>
                                    <td>{req.status}</td>
                                    <td>
                                        {req.status === 'pending' && (
                                            <>
                                                <button
                                                    onClick={() => updateStatus(req._id, 'approved')}
                                                    className="btn"
                                                    style={{ backgroundColor: '#2ecc71', fontSize: '0.8rem', marginRight: '5px' }}
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => updateStatus(req._id, 'rejected')}
                                                    className="btn"
                                                    style={{ backgroundColor: '#e74c3c', fontSize: '0.8rem' }}
                                                >
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                        {req.status === 'approved' && (
                                            <button
                                                onClick={() => updateStatus(req._id, 'fulfilled')}
                                                className="btn"
                                                style={{ backgroundColor: '#3498db', fontSize: '0.8rem' }}
                                            >
                                                Mark Fulfilled
                                            </button>
                                        )}
                                        {req.status === 'fulfilled' && <span style={{ color: 'green', fontWeight: 'bold' }}>Completed</span>}
                                        {req.status === 'rejected' && <span style={{ color: 'red', fontWeight: 'bold' }}>Rejected</span>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default HospitalDashboard;
