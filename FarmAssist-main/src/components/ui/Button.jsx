import React from 'react';

const Button = ({ 
    children, 
    variant = 'primary', 
    size = 'md', 
    className = '', 
    loading = false, 
    disabled = false,
    type = 'button',
    onClick,
    ...props 
}) => {
    const baseStyles = 'btn';
    
    const variants = {
        primary: 'btn-primary',
        outline: 'btn-outline',
        danger: 'bg-red-500/20 border border-red-500/50 text-red-200 hover:bg-red-500/30'
    };
    
    const sizes = {
        sm: 'px-4 py-2 text-xs',
        md: 'px-6 py-3 text-sm',
        lg: 'px-8 py-4 text-lg'
    };

    const combinedClassName = `
        ${baseStyles} 
        ${variants[variant] || variants.primary} 
        ${sizes[size] || sizes.md} 
        ${loading ? 'opacity-70 pointer-events-none' : ''}
        ${className}
    `.trim();

    return (
        <button
            type={type}
            className={combinedClassName}
            onClick={onClick}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <div className="flex items-center gap-2">
                    <div className="spinner h-4 w-4 border-2 border-current border-t-white"></div>
                    {children}
                </div>
            ) : children}
        </button>
    );
};

export default Button;
