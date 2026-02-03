import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import OrganSearch from './OrganSearch';
// ... existing state ...
// (omitted for brevity in replacement, but I must match exact target to prepend import, actually it's easier to just overwrite the file or careful replace)
// Let's use a safe replace for the rendering part.

// Actually, I need to add the import first.
/* Wait, multi_replace or just re-write is safer if file is small. File is around 60 lines. */
/* I will use replace_file_content to inject the component at the end. */


import DigitalDonorCard from './DigitalDonorCard';

const DonorDashboard = () => {
    const { user } = useContext(AuthContext);
    const [organs, setOrgans] = useState([]);
    const [formData, setFormData] = useState({
        organType: '',
        bloodGroup: user.bloodGroup || '',
    });

    const { organType, bloodGroup } = formData;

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
            await axios.post('http://localhost:5000/api/organs', formData, config);
            alert('Organ pledge added successfully!');
        } catch (error) {
            console.error(error);
            alert('Error adding organ pledge');
        }
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 400px', gap: '2rem' }}>
            <div>
                <h2>Donor Dashboard</h2>
                <p>Welcome, {user.name}. You can manage your pledges here.</p>

                <div className="card">
                    <h3>Specific Organ Pledge</h3>
                    <p style={{ fontSize: '0.8rem', color: '#666' }}>Pledge a specific organ for immediate consideration.</p>
                    <form onSubmit={onSubmit}>
                        <div className="form-group">
                            <label>Organ Type</label>
                            <select name="organType" value={organType} onChange={onChange} required>
                                <option value="">Select Organ</option>
                                <option value="Kidney">Kidney</option>
                                <option value="Liver">Liver</option>
                                <option value="Heart">Heart</option>
                                <option value="Lungs">Lungs</option>
                                <option value="Eyes">Eyes</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Blood Group</label>
                            <input type="text" value={bloodGroup} readOnly />
                        </div>
                        <button type="submit" className="btn">Pledge Organ</button>
                    </form>
                </div>
                <OrganSearch />
            </div>

            <div style={{ paddingTop: '2rem' }}>
                <h3 style={{ textAlign: 'center' }}>Identity Card</h3>
                <DigitalDonorCard />
                <div className="card" style={{ marginTop: '1rem', backgroundColor: '#e8f4fd' }}>
                    <h4>Need to change your pledge?</h4>
                    <p style={{ fontSize: '0.85rem' }}>You can update your comprehensive pledge information at any time.</p>
                    <Link to="/pledge" className="btn btn-sm btn-outline">Update Pledge</Link>
                </div>
            </div>
        </div>
    );
};

export default DonorDashboard;
