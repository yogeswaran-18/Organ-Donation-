import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div style={{ padding: '2rem 0' }}>
            {/* Hero Section */}
            <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem', background: 'linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url("https://images.unsplash.com/photo-1576091160550-217359f4ecf8?ixlib=rb-1.2.1\&auto=format\&fit=crop\&w=1350\&q=80")', backgroundSize: 'cover' }}>
                <h1 style={{ fontSize: '3rem', color: '#cc0000' }}>Be a Life Saver</h1>
                <p style={{ fontSize: '1.4rem', margin: '1.5rem 0', color: '#333', maxWidth: '800px', margin: '1.5rem auto' }}>
                    Join India's most trusted Digital Organ Donation Network. One donor can save up to 8 lives.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
                    <Link to="/pledge" className="btn" style={{ fontSize: '1.2rem', padding: '1rem 2.5rem' }}>
                        Pledge Your Organs
                    </Link>
                    <Link to="/directory" className="btn" style={{ backgroundColor: '#2c3e50', fontSize: '1.2rem', padding: '1rem 2.5rem' }}>
                        Find Hospitals
                    </Link>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="container" style={{ marginTop: '3rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    <div className="card" style={{ borderTop: '5px solid #cc0000' }}>
                        <h3>Donor Registration</h3>
                        <p>Join the national registry and receive your digital donor card instantly.</p>
                        <Link to="/register" className="btn btn-sm">Register Now</Link>
                    </div>
                    <div className="card" style={{ borderTop: '5px solid #3498db' }}>
                        <h3>Transplant Guide</h3>
                        <p>Comprehensive information for patients waiting for a transplant.</p>
                        <Link to="/guides/recipient" className="btn btn-sm" style={{ backgroundColor: '#3498db' }}>Learn More</Link>
                    </div>
                    <div className="card" style={{ borderTop: '5px solid #27ae60' }}>
                        <h3>Legal Framework</h3>
                        <p>Understand the rules and regulations governing organ donation in India.</p>
                        <Link to="/guides/transplant" className="btn btn-sm" style={{ backgroundColor: '#27ae60' }}>Read Legal Info</Link>
                    </div>
                </div>
            </div>

            {/* Awareness Section */}
            <div className="container" style={{ marginTop: '4rem' }}>
                <h2 style={{ textAlign: 'center' }}>Myths vs. Facts</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
                    <div className="card">
                        <h4 style={{ color: '#cc0000' }}>Myth:</h4>
                        <p>"Doctors won't work as hard to save my life if they know I'm a donor."</p>
                        <h4 style={{ color: '#27ae60' }}>Fact:</h4>
                        <p>The medical team treating you is separate from the transplant team. Their priority is always to save your life.</p>
                    </div>
                    <div className="card">
                        <h4 style={{ color: '#cc0000' }}>Myth:</h4>
                        <p>"My skin or body will be disfigured after donating organs."</p>
                        <h4 style={{ color: '#27ae60' }}>Fact:</h4>
                        <p>Organ donation is a surgical procedure. The donor's body is treated with the utmost respect, and open-casket funerals are still possible.</p>
                    </div>
                </div>
            </div>

            {/* Helpline Banner */}
            <div style={{ background: '#2c3e50', color: 'white', padding: '3rem 0', marginTop: '4rem', textAlign: 'center' }}>
                <div className="container">
                    <h2>Need Immediate Help?</h2>
                    <p style={{ fontSize: '1.2rem' }}>Contact our 24/7 National Transplant Helpline</p>
                    <h1 style={{ fontSize: '3rem', margin: '1rem 0', color: '#e74c3c' }}>1800-11-4770</h1>
                </div>
            </div>
        </div>
    );
};

export default Home;
