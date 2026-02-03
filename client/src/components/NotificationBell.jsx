import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const NotificationBell = () => {
    const { user } = useContext(AuthContext);
    const [notifications, setNotifications] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);

    const fetchNotifications = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            };
            const { data } = await axios.get('http://localhost:5000/api/notifications', config);
            setNotifications(data);
        } catch (error) {
            console.error('Error fetching notifications:', error);
        }
    };

    useEffect(() => {
        if (user) {
            fetchNotifications();
            const interval = setInterval(fetchNotifications, 30000); // Poll every 30s
            return () => clearInterval(interval);
        }
    }, [user]);

    const markRead = async (id) => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            };
            await axios.put(`http://localhost:5000/api/notifications/${id}`, {}, config);
            setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n));
        } catch (error) {
            console.error('Error marking as read:', error);
        }
    };

    const unreadCount = notifications.filter(n => !n.isRead).length;

    return (
        <div
            style={{ position: 'relative', marginLeft: '1rem' }}
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
        >
            <span
                style={{ cursor: 'pointer', fontSize: '1.2rem', position: 'relative' }}
            >
                🔔
                {unreadCount > 0 && (
                    <span style={{
                        position: 'absolute',
                        top: '-5px',
                        right: '-5px',
                        background: '#e74c3c',
                        color: 'white',
                        borderRadius: '50%',
                        padding: '2px 5px',
                        fontSize: '0.6rem'
                    }}>
                        {unreadCount}
                    </span>
                )}
            </span>

            {showDropdown && (
                <div className="card" style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    width: '300px',
                    zIndex: 100,
                    padding: '1rem',
                    maxHeight: '400px',
                    overflowY: 'auto',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    color: '#333'
                }}>
                    <h4 style={{ margin: '0 0 1rem 0' }}>Notifications</h4>
                    {notifications.length === 0 ? <p style={{ fontSize: '0.9rem' }}>No notifications</p> : (
                        notifications.map(n => (
                            <div
                                key={n._id}
                                onClick={() => markRead(n._id)}
                                style={{
                                    padding: '0.5rem',
                                    borderBottom: '1px solid #eee',
                                    background: n.isRead ? 'transparent' : '#f0f7ff',
                                    cursor: 'pointer',
                                    fontSize: '0.85rem',
                                    marginBottom: '5px',
                                    borderRadius: '4px'
                                }}
                            >
                                {n.message}
                                <div style={{ fontSize: '0.7rem', opacity: 0.6, marginTop: '3px' }}>
                                    {new Date(n.createdAt).toLocaleTimeString()}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default NotificationBell;
