import React, { useState } from 'react';

import profileImg from '../assets/profile.jpg';

import pic01 from '../assets/pic01.jpg';
import pic02 from '../assets/pic02.jpg';
import pic03 from '../assets/pic03.jpg';
import pic04 from '../assets/pic04.jpg';
import pic05 from '../assets/pic05.jpg';
import pic06 from '../assets/pic06.jpg';
import pic07 from '../assets/pic07.jpg';
import pic08 from '../assets/pic08.jpg';
import pic09 from '../assets/pic09.jpg';
import pic10 from '../assets/pic10.jpg';
import pic11 from '../assets/pic11.jpg';
import banner from '../assets/banner.jpg';
import equity from '../assets/equity.jpg';
import bleh from '../assets/bleh.jpg';
import gif from '../assets/gif.gif';

const items = [
    // Personal Photos
    { src: profileImg, type: 'image', aspect: 'portrait', alt: 'Profile' },
    { src: pic01, type: 'image', aspect: 'landscape', alt: 'How it began' },
    { src: pic02, type: 'image', aspect: 'landscape', alt: 'Early days' },
    { src: equity, type: 'image', aspect: 'landscape', alt: 'Equity Bank' },
    { src: gif, type: 'image', aspect: 'landscape', alt: 'Equity Animation' },
    { src: pic03, type: 'image', aspect: 'landscape', alt: 'Post Equity' },
    { src: pic04, type: 'image', aspect: 'landscape', alt: 'Mentorship' },
    { src: pic05, type: 'image', aspect: 'landscape', alt: 'Coming to America' },
    { src: pic06, type: 'image', aspect: 'landscape', alt: 'Freshman Year' },
    { src: pic07, type: 'image', aspect: 'landscape', alt: 'Cornell Campus' },
    { src: pic08, type: 'image', aspect: 'landscape', alt: 'Friends' },
    { src: pic09, type: 'image', aspect: 'landscape', alt: 'Graduation' },
    { src: pic10, type: 'image', aspect: 'landscape', alt: 'Travels' },
    { src: pic11, type: 'image', aspect: 'landscape', alt: 'Moments' },
    { src: banner, type: 'image', aspect: 'landscape', alt: 'Banner' },
    { src: bleh, type: 'image', aspect: 'landscape', alt: 'Reflections' },

    // Stock/Cinematic Placeholders
    {
        type: 'video',
        src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        thumb: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80',
        aspect: 'landscape',
        alt: 'Aerial Coastline (Demo)',
    },
    { src: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80', type: 'image', aspect: 'landscape', alt: 'Mountain Landscape' },
    { src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80', type: 'image', aspect: 'landscape', alt: 'Valley' },
    {
        type: 'video',
        src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        thumb: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
        aspect: 'portrait',
        alt: 'Forest Drone Flight (Demo)',
    },
    { src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80', type: 'image', aspect: 'landscape', alt: 'Ocean' },
    { src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80', type: 'image', aspect: 'landscape', alt: 'Forest' },
    { src: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80', type: 'image', aspect: 'landscape', alt: 'Nature' },
    { src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80', type: 'image', aspect: 'landscape', alt: 'Foggy Forest' },
    { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80', type: 'image', aspect: 'landscape', alt: 'Woods' },
    { src: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80', type: 'image', aspect: 'landscape', alt: 'Bridge' },
    { src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80', type: 'image', aspect: 'landscape', alt: 'Canyon Aerial' },
    { src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80', type: 'image', aspect: 'landscape', alt: 'Mountain Top' }
];

const Gallery = () => {
    const [visibleCount, setVisibleCount] = useState(6);
    const [selectedItem, setSelectedItem] = useState(null);

    const toggleView = () => {
        if (visibleCount >= items.length) {
            setVisibleCount(6);
        } else {
            setVisibleCount(items.length);
        }
    };

    return (
        <div className="page-gallery">
            <div className="container" style={{ paddingTop: '4rem', paddingBottom: '2rem' }}>
                <h1 className="page-title">Moments</h1>
                <p className="intro-text" style={{ maxWidth: '600px', fontSize: '1.2rem', color: 'var(--secondary-text)' }}>
                    A collection of snapshots and aerial footage from my travels and daily life.
                </p>
                <div className="gallery-controls" style={{ marginBottom: '2rem' }}>
                    <button className="btn-secondary" onClick={toggleView}>
                        {visibleCount >= items.length ? 'Show Less' : 'Show All'}
                    </button>
                </div>
            </div>

            <div className="gallery-grid">
                {items.slice(0, visibleCount).map((item, index) => (
                    <div
                        key={index}
                        className={`gallery-item ${item.aspect}`}
                        onClick={() => setSelectedItem(item)}
                    >
                        {item.type === 'video' ? (
                            <>
                                <video
                                    src={item.src}
                                    muted
                                    loop
                                    playsInline
                                    onMouseOver={(e) => e.target.play()}
                                    onMouseOut={(e) => e.target.pause()}
                                    poster={item.thumb}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                                <div className="video-indicator">▶</div>
                            </>
                        ) : (
                            <img src={item.src} alt={item.alt} loading="lazy" />
                        )}
                        <div className="gallery-overlay">
                            <span>{item.alt}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Lightbox Modal */}
            {selectedItem && (
                <div className="lightbox" onClick={() => setSelectedItem(null)}>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="lightbox-close" onClick={() => setSelectedItem(null)}>×</button>
                        {selectedItem.type === 'video' ? (
                            <video
                                src={selectedItem.src}
                                controls
                                autoPlay
                                className="lightbox-media"
                                style={{ maxHeight: '90vh', maxWidth: '100%' }}
                            />
                        ) : (
                            <img src={selectedItem.src} alt={selectedItem.alt} className="lightbox-media" />
                        )}
                        <p className="lightbox-caption">{selectedItem.alt}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Gallery;
