
import React from 'react';
import lifeChapters from '../data/lifeChapters';

const LifeChapters = () => {
    return (
        <section id="life-chapters" className="section-padding" style={{ padding: '4rem 0' }}>
            <div className="container">
                <div className="gallery-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                    {lifeChapters.map((chapter) => (
                        <article key={chapter.id} className="gallery-item card-glass" style={{ aspectRatio: 'auto', padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ position: 'relative', height: '0', paddingBottom: '60%', overflow: 'hidden' }}>
                                <img
                                    src={chapter.image}
                                    alt={chapter.title}
                                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                />
                                <div className="gallery-overlay" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}></div>
                            </div>
                            <div style={{ padding: '1.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
                                    <a href={chapter.link} style={{ color: 'var(--text-color)', textDecoration: 'none' }}>{chapter.title}</a>
                                </h3>
                                <p style={{ color: 'var(--secondary-text)' }}>{chapter.subtitle}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LifeChapters;
