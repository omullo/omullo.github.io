import React, { useState } from 'react';
import { resumeData } from '../data/resume';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            alert(`Thanks ${formData.name}! Your message has been sent (mock).`);
            setFormData({ name: '', email: '', message: '' });
            setIsSubmitting(false);
        }, 1000);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section className="section contact-page" id="contact" style={{ padding: '6rem 0' }}>
            <div className="container">
                <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '4rem', alignItems: 'start' }}>

                    {/* Contact Form Section */}
                    <div className="contact-form-section card-glass" style={{ padding: '3rem' }}>
                        <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: '1rem', fontSize: '2.5rem' }}>Let's start a conversation</h2>
                        <p style={{ color: 'var(--secondary-text)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                            I'm interested in freelance opportunities – large or small. However, if you have other request or question, don't hesitate to use the form.
                        </p>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Name"
                                    style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-color)', fontSize: '1rem' }}
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="Email"
                                    style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-color)', fontSize: '1rem' }}
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: '2rem' }}>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="6"
                                    placeholder="Message"
                                    style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-color)', fontSize: '1rem', resize: 'vertical' }}
                                ></textarea>
                            </div>
                            <button type="submit" className="btn-primary-material" style={{ width: '100%', padding: '1rem' }}>
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>

                    {/* Social Panel Section */}
                    <div className="contact-social" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div className="card-glass" style={{ padding: '2rem', textAlign: 'center' }}>
                            <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>Connect with me</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <a href="https://twitter.com/frank_omullo" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                    Twitter
                                </a>
                                <a href="https://www.facebook.com/Frank.Omullo" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                    Facebook
                                </a>
                                <a href="https://www.instagram.com/frank_omullo/" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                    Instagram
                                </a>
                                <a href="https://github.com/omullo" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                    GitHub
                                </a>
                                <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                    LinkedIn
                                </a>
                            </div>
                        </div>

                        <div className="card-glass" style={{ padding: '2rem', textAlign: 'center' }}>
                            <p style={{ color: 'var(--secondary-text)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Direct Contact</p>
                            <a href="mailto:frankomullo@gmail.com" style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-color)' }}>frankomullo@gmail.com</a>
                            <div style={{ marginTop: '0.5rem', color: 'var(--secondary-text)' }}>(607) 379-5275</div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
