import React from 'react';

const RecipientGuide = () => {
    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <h1>Recipient Guidance & Support</h1>
            <p className="lead">Understanding the journey of receiving an organ transplant.</p>

            <section style={{ marginBottom: '2rem' }}>
                <h2>What to Expect</h2>
                <div className="card">
                    <h3>The Evaluation Process</h3>
                    <p>Before being placed on a waiting list, you must undergo a thorough medical evaluation at a transplant center. This includes blood tests, X-rays, and psychological evaluations.</p>
                </div>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2>Questions to Ask Your Doctor</h2>
                <div className="card">
                    <ul>
                        <li>What are the risks and benefits of the transplant?</li>
                        <li>How long is the typical waiting time for my organ type?</li>
                        <li>What is the success rate of this transplant center?</li>
                        <li>What kind of lifestyle changes will I need to make?</li>
                    </ul>
                </div>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2>The Transplant Process Overview</h2>
                <div className="card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    <div style={{ borderLeft: '4px solid var(--primary-color)', paddingLeft: '1rem' }}>
                        <h4>1. Registration</h4>
                        <p>Getting listed on the National waiting list.</p>
                    </div>
                    <div style={{ borderLeft: '4px solid var(--primary-color)', paddingLeft: '1rem' }}>
                        <h4>2. Matching</h4>
                        <p>Waiting for a compatible donor based on blood group and size.</p>
                    </div>
                    <div style={{ borderLeft: '4px solid var(--primary-color)', paddingLeft: '1rem' }}>
                        <h4>3. Surgery</h4>
                        <p>The actual transplant procedure.</p>
                    </div>
                    <div style={{ borderLeft: '4px solid var(--primary-color)', paddingLeft: '1rem' }}>
                        <h4>4. Recovery</h4>
                        <p>Post-operative care and long-term medication.</p>
                    </div>
                </div>
            </section>

            <section>
                <h2>Emergency Helplines</h2>
                <div className="alert alert-info">
                    <p><strong>National Transplant Registry:</strong> 1800-11-4770</p>
                    <p><strong>Emergency Support:</strong> 102 / 108</p>
                </div>
            </section>
        </div>
    );
};

export default RecipientGuide;
