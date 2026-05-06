import React from 'react';

const Skeleton = ({ className = '', circle = false, height, width, style, ...props }) => {
    const defaultStyle = {
        height: height || '1rem',
        width: width || '100%',
        ...style
    };

    return (
        <div 
            className={`animate-pulse bg-white/5 ${circle ? 'rounded-full' : 'rounded-xl'} ${className}`}
            style={defaultStyle}
            {...props}
        />
    );
};

export default Skeleton;
