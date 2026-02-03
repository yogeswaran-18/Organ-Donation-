import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const OrganSearch = () => {
    const { user } = useContext(AuthContext);
    const [organs, setOrgans] = useState([]);
    const [filteredOrgans, setFilteredOrgans] = useState([]);
    const [filters, setFilters] = useState({
        bloodGroup: '',
        organType: ''
    });

    useEffect(() => {
        fetchOrgans();
    }, []);

    useEffect(() => {
        filterResults();
    }, [filters, organs]);

    const fetchOrgans = async () => {
        try {
            // Public endpoint or protected depending on implementation. 
            // In server.js we commented out routes but verified they are active now.
            // organRoutes.js: router.route('/').get(getOrgans) is usually public or leniently protected.
            // Let's use user token just in case.
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };
            const { data } = await axios.get('http://localhost:5000/api/organs', config);
            setOrgans(data);
            setFilteredOrgans(data);
        } catch (error) {
            console.error(error);
        }
    };

    const onChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const filterResults = () => {
        let res = organs;
        if (filters.bloodGroup) {
            res = res.filter(o => o.bloodGroup === filters.bloodGroup);
        }
        if (filters.organType) {
            res = res.filter(o => o.organType === filters.organType);
        }
        setFilteredOrgans(res);
    };

    return (
        <div className="card" style={{ marginTop: '2rem' }}>
            <h3>Search Available Organs</h3>
            <div className="grid-2" style={{ marginBottom: '1rem' }}>
                <div className="form-group">
                    <label>Filter by Blood Group</label>
                    <select name="bloodGroup" value={filters.bloodGroup} onChange={onChange}>
                        <option value="">All Blood Groups</option>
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
                    <label>Filter by Organ Type</label>
                    <select name="organType" value={filters.organType} onChange={onChange}>
                        <option value="">All Organs</option>
                        <option value="Kidney">Kidney</option>
                        <option value="Liver">Liver</option>
                        <option value="Heart">Heart</option>
                        <option value="Lungs">Lungs</option>
                        <option value="Eyes">Eyes</option>
                    </select>
                </div>
            </div>

            {filteredOrgans.length === 0 ? (
                <p>No organs found matching your criteria.</p>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #ddd', textAlign: 'left' }}>
                            <th>Organ</th>
                            <th>Blood Group</th>
                            <th>Donor Name</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrgans.map(o => (
                            <tr key={o._id} style={{ borderBottom: '1px solid #eee' }}>
                                <td>{o.organType}</td>
                                <td>{o.bloodGroup}</td>
                                <td>{o.donor?.name || 'Anonymous'}</td>
                                <td>{o.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default OrganSearch;
