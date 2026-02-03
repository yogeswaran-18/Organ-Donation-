import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import UserDashboard from '../components/UserDashboard';
import HospitalDashboard from '../components/HospitalDashboard';
import AdminDashboard from '../components/AdminDashboard';

const Dashboard = () => {
    const { user } = useContext(AuthContext);

    if (!user) {
        return <p>Loading...</p>;
    }

    return (
        <div className="container">
            {(user.role === 'user' || user.role === 'donor' || user.role === 'recipient') && <UserDashboard />}
            {user.role === 'hospital' && <HospitalDashboard />}
            {user.role === 'admin' && <AdminDashboard />}
        </div>
    );
};

export default Dashboard;
