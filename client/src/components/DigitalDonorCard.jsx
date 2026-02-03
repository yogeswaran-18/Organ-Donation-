import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const DigitalDonorCard = () => {
    const { user } = useContext(AuthContext);
    const [pledge, setPledge] = useState(null);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        const fetchPledge = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`
                    }
                };
                const { data } = await axios.get('http://localhost:5000/api/pledges/my', config);
                setPledge(data);
            } catch (error) {
                console.error('Error fetching pledge:', error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchPledge();
        }
    }, [user]);

    const handleProfilePicChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = async () => {
            const base64data = reader.result;
            setUploading(true);
            try {
                const config = {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${user.token}`
                    }
                };
                const { data } = await axios.put('http://localhost:5000/api/auth/profile', { profilePicture: base64data }, config);

                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                userInfo.profilePicture = data.profilePicture;
                localStorage.setItem('userInfo', JSON.stringify(userInfo));

                window.location.reload();
            } catch (error) {
                console.error('Error uploading profile picture:', error);
                alert('Upload failed');
            } finally {
                setUploading(false);
            }
        };
    };

    if (loading) return (
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', padding: '4rem' }}>
            <div className="spinner"></div>
        </div>
    );

    if (!pledge) return (
        <div className="alert alert-info" style={{ borderRadius: '15px', padding: '1.5rem', borderLeft: '5px solid #3182ce' }}>
            <p style={{ margin: 0, fontWeight: '500' }}>You haven't pledged your organs yet. <a href="/pledge" style={{ color: '#2b6cb0', textDecoration: 'underline' }}>Pledge now</a> to get your professional donor card.</p>
        </div>
    );

    return (
        <div className="container" style={{ paddingBottom: '3rem' }}>
            <div className="donor-card-container" style={{ perspective: '1000px' }}>
                <div className="donor-card" style={{
                    background: 'linear-gradient(135deg, #cc0000 0%, #990000 100%)',
                    color: 'white',
                    padding: '2rem',
                    borderRadius: '24px',
                    maxWidth: '550px',
                    margin: '1rem auto',
                    boxShadow: '0 20px 40px rgba(153,0,0,0.3)',
                    position: 'relative',
                    overflow: 'hidden',
                    fontFamily: "'Inter', sans-serif",
                    border: '1px solid rgba(255,255,255,0.2)'
                }}>
                    {/* Background Decorative Elements */}
                    <div style={{
                        position: 'absolute',
                        right: '-50px',
                        top: '-50px',
                        width: '200px',
                        height: '200px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.05)',
                        pointerEvents: 'none'
                    }}></div>
                    <div style={{
                        position: 'absolute',
                        left: '-20px',
                        bottom: '-20px',
                        width: '150px',
                        height: '150px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.05)',
                        pointerEvents: 'none'
                    }}></div>

                    {/* Header Section */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                <span style={{ fontSize: '1.5rem' }}>🎗️</span>
                                <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '900', letterSpacing: '1.5px' }}>LIFESHARE</h2>
                            </div>
                            <p style={{ margin: 0, fontSize: '0.75rem', fontWeight: '500', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px' }}>Official National Organ Donor Card</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                width: '100px',
                                height: '100px',
                                backgroundColor: 'rgba(255,255,255,0.1)',
                                borderRadius: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden',
                                border: '3px solid rgba(255,255,255,0.3)',
                                cursor: 'pointer',
                                position: 'relative',
                                boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
                            }} onClick={() => document.getElementById('profilePicInput').click()}>
                                {user.profilePicture ? (
                                    <img src={user.profilePicture} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <span style={{ fontSize: '2.5rem', opacity: 0.7 }}>👤</span>
                                )}
                                {uploading && <div style={{ position: 'absolute', background: 'rgba(0,0,0,0.6)', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="spinner-sm"></div></div>}
                            </div>
                            <input type="file" id="profilePicInput" style={{ display: 'none' }} accept="image/*" onChange={handleProfilePicChange} />
                            <p style={{ margin: '8px 0 0 0', fontSize: '0.65rem', opacity: 0.9, fontWeight: '600' }}>Update Identity Photo</p>
                        </div>
                    </div>

                    {/* Donor Info Section */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2.2rem', fontWeight: '800' }}>{user.name}</h1>
                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div>
                                <p style={{ margin: '0 0 4px 0', fontSize: '0.75rem', opacity: 0.8, textTransform: 'uppercase' }}>Blood Group</p>
                                <span style={{
                                    background: 'white',
                                    color: '#cc0000',
                                    padding: '4px 12px',
                                    borderRadius: '8px',
                                    fontWeight: '800',
                                    fontSize: '1.2rem',
                                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                                }}>{user.bloodGroup || 'N/A'}</span>
                            </div>
                            <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.2)' }}></div>
                            <div>
                                <p style={{ margin: '0 0 4px 0', fontSize: '0.75rem', opacity: 0.8, textTransform: 'uppercase' }}>Donor Type</p>
                                <span style={{ fontWeight: '700', fontSize: '1rem' }}>{pledge.donorType} Donor</span>
                            </div>
                        </div>
                    </div>

                    {/* Organs Table Section */}
                    <div style={{
                        background: 'rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(10px)',
                        padding: '1.2rem',
                        borderRadius: '16px',
                        marginBottom: '1.5rem',
                        border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                        <p style={{ margin: '0 0 8px 0', fontSize: '0.7rem', fontWeight: '700', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.5px' }}>Committed Organs:</p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                            {pledge.organsPledged.map((organ, idx) => (
                                <span key={idx} style={{
                                    background: 'rgba(255,255,255,0.2)',
                                    padding: '3px 10px',
                                    borderRadius: '6px',
                                    fontSize: '0.85rem',
                                    fontWeight: '500'
                                }}>{organ}</span>
                            ))}
                        </div>
                    </div>

                    {/* Footer / Meta Section */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', fontSize: '0.85rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div>
                                <p style={{ margin: 0, fontSize: '0.65rem', opacity: 0.7, textTransform: 'uppercase' }}>Witness Information</p>
                                <p style={{ margin: 0, fontWeight: '600' }}>{pledge.witnessName}</p>
                            </div>
                            <div>
                                <p style={{ margin: 0, fontSize: '0.65rem', opacity: 0.7, textTransform: 'uppercase' }}>Emergency Contact</p>
                                <p style={{ margin: 0, fontWeight: '600' }}>{pledge.witnessContact}</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                            {/* Simulated QR Code / Barcode */}
                            <div style={{
                                width: '70px',
                                height: '70px',
                                backgroundColor: 'white',
                                borderRadius: '8px',
                                padding: '6px',
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '2px'
                            }}>
                                {Array.from({ length: 25 }).map((_, i) => (
                                    <div key={i} style={{
                                        width: '10px',
                                        height: '10px',
                                        backgroundColor: Math.random() > 0.5 ? '#111' : 'transparent'
                                    }}></div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div style={{
                        marginTop: '2rem',
                        paddingTop: '1.2rem',
                        borderTop: '1px solid rgba(255,255,255,0.15)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.7rem'
                    }}>
                        <div>
                            <p style={{ margin: 0, color: 'rgba(255,255,255,0.6)' }}>HOLDER ID</p>
                            <p style={{ margin: 0, fontWeight: 'bold', fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>LS-{pledge._id.substring(18).toUpperCase()}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ margin: 0, color: 'rgba(255,255,255,0.6)' }}>AUTHORIZED SIGNATURE</p>
                            <span style={{
                                fontStyle: 'italic',
                                fontSize: '1.2rem',
                                opacity: 0.8,
                                fontFamily: "'Dancing Script', cursive",
                                display: 'block'
                            }}>LifeShare</span>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '2.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn" onClick={() => window.print()} style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '0.8rem 2rem',
                    borderRadius: '50px',
                    fontSize: '1rem'
                }}>
                    <span>🖨️</span> Save as PDF / Print
                </button>
                <button className="btn btn-outline" style={{
                    borderRadius: '50px',
                    padding: '0.8rem 2rem'
                }}>
                    <span>📢</span> Share Digital ID
                </button>
            </div>
        </div>
    );
};

export default DigitalDonorCard;
