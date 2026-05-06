import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
    return (
        <div className="space-y-1.5 w-full">
            {label && (
                <label className="block text-sm font-semibold text-primary-200 ml-1">
                    {label}
                </label>
            )}
            <input
                className={`w-full glass-input ${error ? 'border-red-500/50 focus:border-red-500' : ''} ${className}`}
                {...props}
            />
            {error && (
                <span className="text-xs text-red-400 ml-1 font-medium">{error}</span>
            )}
        </div>
    );
};

export default Input;
