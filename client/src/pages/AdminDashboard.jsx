import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const AdminDashboard = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (user && user.token) {
            fetchRequests();
        }
    }, [user]);

    const fetchRequests = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get('http://localhost:5000/api/requests', config);
            setRequests(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.put(`http://localhost:5000/api/requests/${id}`, { status }, config);
            fetchRequests(); // Refresh list
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update status');
        }
    };

    if (loading) return <div className="container" style={{ textAlign: 'center', padding: '5rem' }}>Loading Admin Console...</div>;

    return (
        <div className="container fade-in" style={{ padding: '2rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ margin: 0 }}>Admin Dashboard</h1>
                <div className="badge badge-primary">Admin Control Panel</div>
            </div>

            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid #eee', background: '#f9f9f9' }}>
                    <h3 style={{ margin: 0 }}>Incoming Organ Requests</h3>
                </div>

                {requests.length === 0 ? (
                    <p style={{ padding: '2rem', textAlign: 'center', opacity: 0.6 }}>No requests to display.</p>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <tr>
                                    <th style={{ padding: '1rem' }}>Recipient</th>
                                    <th style={{ padding: '1rem' }}>Organ</th>
                                    <th style={{ padding: '1rem' }}>Blood Group</th>
                                    <th style={{ padding: '1rem' }}>Reason</th>
                                    <th style={{ padding: '1rem' }}>Status</th>
                                    <th style={{ padding: '1rem' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.map((request) => (
                                    <tr key={request._id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '1rem' }}>
                                            <strong>{request.recipient?.name}</strong>
                                            <br />
                                            <small>{request.recipient?.email}</small>
                                        </td>
                                        <td style={{ padding: '1rem' }}>{request.organType}</td>
                                        <td style={{ padding: '1rem' }}>{request.bloodGroup}</td>
                                        <td style={{ padding: '1rem' }}>{request.reason}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span className={`badge badge-${request.status === 'approved' ? 'success' : request.status === 'rejected' ? 'danger' : 'warning'}`}>
                                                {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            {request.status === 'pending' && (
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <button
                                                        onClick={() => handleStatusUpdate(request._id, 'approved')}
                                                        className="btn btn-sm"
                                                        style={{ background: '#28a745', border: 'none', color: 'white' }}
                                                    >
                                                        Approve
                                                    </button>
                                                    <button
                                                        onClick={() => handleStatusUpdate(request._id, 'rejected')}
                                                        className="btn btn-sm"
                                                        style={{ background: '#dc3545', border: 'none', color: 'white' }}
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            )}
                                            {request.status !== 'pending' && (
                                                <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>No actions available</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
