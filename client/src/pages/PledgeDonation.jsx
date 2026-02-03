import { useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const PledgeDonation = () => {
    const { user } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        donorType: 'Deceased',
        organsPledged: [],
        witnessName: '',
        witnessContact: '',
        consented: false
    });

    const [message, setMessage] = useState('');

    const organsList = ['Heart', 'Lungs', 'Liver', 'Kidneys', 'Pancreas', 'Small Intestine', 'Eyes (Cornea)', 'Skin', 'Bones'];

    const onChange = (e) => {
        if (e.target.name === 'organsPledged') {
            const value = e.target.value;
            const updatedOrgans = formData.organsPledged.includes(value)
                ? formData.organsPledged.filter(o => o !== value)
                : [...formData.organsPledged, value];
            setFormData({ ...formData, organsPledged: updatedOrgans });
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`
                }
            };
            await axios.post('http://localhost:5000/api/pledges', formData, config);
            setMessage('Pledge submitted successfully! You can now view your digital donor card.');
            alert('Pledge submitted successfully! Thank you for donating.');
        } catch (error) {
            setMessage(error.response?.data?.message || 'Error submitting pledge');
        }
    };

    return (
        <div className="card" style={{ maxWidth: '700px', margin: '2rem auto' }}>
            <h2>Pledge Your Organs</h2>
            <p>Your pledge helps save lives. Join the community of organ donors.</p>
            {message && <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>{message}</div>}

            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <label>Donor Type</label>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <label>
                            <input type="radio" name="donorType" value="Deceased" checked={formData.donorType === 'Deceased'} onChange={onChange} /> Deceased Donor
                        </label>
                        <label>
                            <input type="radio" name="donorType" value="Living" checked={formData.donorType === 'Living'} onChange={onChange} /> Living Donor
                        </label>
                    </div>
                </div>

                <div className="form-group">
                    <label>Select Organs to Pledge</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
                        {organsList.map(organ => (
                            <label key={organ}>
                                <input
                                    type="checkbox"
                                    name="organsPledged"
                                    value={organ}
                                    checked={formData.organsPledged.includes(organ)}
                                    onChange={onChange}
                                /> {organ}
                            </label>
                        ))}
                    </div>
                </div>

                <div className="form-group">
                    <label>Witness Name (Next of Kin)</label>
                    <input type="text" name="witnessName" value={formData.witnessName} onChange={onChange} required placeholder="Name of family member" />
                </div>

                <div className="form-group">
                    <label>Witness Contact</label>
                    <input type="text" name="witnessContact" value={formData.witnessContact} onChange={onChange} required placeholder="Contact Number" />
                </div>

                <div className="form-group">
                    <label>
                        <input type="checkbox" name="consented" checked={formData.consented} onChange={onChange} required />
                        I understand that organ donation after death requires family consent under Indian law.
                    </label>
                </div>

                <button type="submit" className="btn btn-block">Pledge Now</button>
            </form>
        </div>
    );
};

export default PledgeDonation;
