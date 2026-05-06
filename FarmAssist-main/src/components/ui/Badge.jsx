import React from 'react';

const Badge = ({ children, variant = 'success', className = '', ...props }) => {
    const variants = {
        success: 'badge-success',
        info: 'badge-info',
        warning: 'badge-warning',
        error: 'badge-error',
        neutral: 'bg-white/10 text-primary-200'
    };

    const combinedClassName = `
        badge 
        ${variants[variant] || variants.success} 
        ${className}
    `.trim();

    return (
        <span className={combinedClassName} {...props}>
            {children}
        </span>
    );
};

export default Badge;
