import React, { useEffect, useState } from 'react';

const ModeToggle = () => {
    const [mode, setMode] = useState('creative');

    useEffect(() => {
        document.body.setAttribute('data-mode', mode);
    }, [mode]);

    const toggleMode = () => {
        setMode(prev => prev === 'creative' ? 'fintech' : 'creative');
    };

    return (
        <button
            className="mode-toggle"
            onClick={toggleMode}
            title={`Switch to ${mode === 'creative' ? 'Fintech' : 'Creative'} Mode`}
        >
            {mode === 'creative' ? '💼' : '🎨'}
        </button>
    );
};

export default ModeToggle;
