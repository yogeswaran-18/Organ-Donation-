import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [users, setUsers] = useState([]);
    const [requests, setRequests] = useState([]);
    const [organs, setOrgans] = useState([]);
    const [view, setView] = useState('users'); // users, requests, organs

    useEffect(() => {
        fetchData();
    }, [view]);

    const fetchData = async () => {
        const config = {
            headers: { Authorization: `Bearer ${user.token}` },
        };

        try {
            if (view === 'users') {
                const { data } = await axios.get('http://localhost:5000/api/auth/users', config);
                setUsers(data);
            } else if (view === 'requests') {
                const { data } = await axios.get('http://localhost:5000/api/requests', config);
                setRequests(data);
            } else if (view === 'organs') {
                const { data } = await axios.get('http://localhost:5000/api/organs', config);
                setOrgans(data);
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h2>Admin Dashboard - Database Overview</h2>
            <div style={{ marginBottom: '1rem' }}>
                <button className={`btn ${view === 'users' ? 'active' : ''}`} onClick={() => setView('users')} style={{ marginRight: '10px', opacity: view === 'users' ? 1 : 0.7 }}>Users</button>
                <button className={`btn ${view === 'requests' ? 'active' : ''}`} onClick={() => setView('requests')} style={{ marginRight: '10px', opacity: view === 'requests' ? 1 : 0.7 }}>All Requests</button>
                <button className={`btn ${view === 'organs' ? 'active' : ''}`} onClick={() => setView('organs')} style={{ opacity: view === 'organs' ? 1 : 0.7 }}>Available Organs</button>
            </div>

            <div className="card">
                {view === 'users' && (
                    <>
                        <h3>All Registered Users ({users.length})</h3>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #ddd', textAlign: 'left' }}>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Blood Group</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u._id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td>{u.name}</td>
                                        <td>{u.email}</td>
                                        <td>{u.role}</td>
                                        <td>{u.bloodGroup || '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </>
                )}

                {view === 'requests' && (
                    <>
                        <h3>All Requests ({requests.length})</h3>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #ddd', textAlign: 'left' }}>
                                    <th>Recipient</th>
                                    <th>Organ</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.map(r => (
                                    <tr key={r._id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td>{r.recipient?.name}</td>
                                        <td>{r.organType}</td>
                                        <td>{r.status}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </>
                )}

                {view === 'organs' && (
                    <>
                        <h3>Available Organs ({organs.length})</h3>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #ddd', textAlign: 'left' }}>
                                    <th>Donor</th>
                                    <th>Organ</th>
                                    <th>Blood Group</th>
                                </tr>
                            </thead>
                            <tbody>
                                {organs.map(o => (
                                    <tr key={o._id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td>{o.donor?.name}</td>
                                        <td>{o.organType}</td>
                                        <td>{o.bloodGroup}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
