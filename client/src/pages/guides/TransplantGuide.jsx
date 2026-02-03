import React from 'react';

const TransplantGuide = () => {
    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <h1>Organ Transplant Guide & Resources</h1>
            <p className="lead">Comprehensive resources on organ and tissue donation in India.</p>

            <section style={{ marginBottom: '2rem' }}>
                <h2>Legal Framework in India</h2>
                <div className="card">
                    <p>Organ donation in India is governed by the <strong>Transplantation of Human Organs and Tissues Act (THOTA), 1994</strong>. This law prohibits the commercial dealing of organs and provides for the regulation of removal, storage, and transplantation of human organs.</p>
                </div>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2>Organ Compatibility</h2>
                <div className="card">
                    <p>Compatibility is determined by several factors:</p>
                    <ul>
                        <li><strong>Blood Group Matching:</strong> A, B, AB, and O compatibility.</li>
                        <li><strong>Tissue Typing (HLA):</strong> Checking for specific antigens.</li>
                        <li><strong>Cross-matching:</strong> Ensuring no immediate rejection.</li>
                        <li><strong>Body Size:</strong> Matching the organ size to the recipient.</li>
                    </ul>
                </div>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2>Frequently Asked Questions (FAQs)</h2>
                <div className="accordion">
                    <div className="card" style={{ marginBottom: '1rem' }}>
                        <strong>Can a person with a history of medical illness donate?</strong>
                        <p>Most medical conditions do not automatically prevent donation. Doctors will evaluate at the time of death.</p>
                    </div>
                    <div className="card" style={{ marginBottom: '1rem' }}>
                        <strong>Does the donor's family have to pay for donation?</strong>
                        <p>No, there is no cost to the donor's family for organ and tissue donation.</p>
                    </div>
                </div>
            </section>

            <section>
                <h2>Waiting Lists & Allocation</h2>
                <div className="card">
                    <p>Organs are allocated according to medical urgency and geographical proximity to ensure the best possible outcome and minimize time outside the body.</p>
                </div>
            </section>
        </div>
    );
};

export default TransplantGuide;
