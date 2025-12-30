
import React from 'react';

const Briefly = () => {
    return (
        <section id="briefly" className="section-padding container" style={{ textAlign: 'center', margin: '4rem auto' }}>
            <div className="card-glass" style={{ padding: '3rem', maxWidth: '800px', margin: '0 auto' }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1.5rem' }}>Briefly</h2>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-color)', marginBottom: '2rem' }}>
                    Now that you've learnt the little to know about me, I do hope this really changes your perspective about me, and improves our interaction going forward. Now, let's get to what really brought us here. Have fun and do let me know in case anything comes up.
                </p>
                <a href="#contact" className="btn-primary-material">Get Started</a>
            </div>
        </section>
    );
};

export default Briefly;
