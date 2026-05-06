import React from 'react';

const Card = ({ children, className = '', animate = false, ...props }) => {
    const combinedClassName = `
        glass-card 
        ${animate ? 'animate-scale-up' : ''} 
        ${className}
    `.trim();

    return (
        <div className={combinedClassName} {...props}>
            {children}
        </div>
    );
};

export default Card;
