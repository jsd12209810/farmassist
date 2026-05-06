import React from 'react';
import Card from '../../ui/Card';
import Button from '../../ui/Button';

const RegistrationSuccessModal = ({ onClose }) => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl">
            <Card className="w-full max-w-md p-12 text-center border-primary-500" animate>
                <div className="text-7xl mb-8 filter drop-shadow-[0_0_20px_rgba(16,185,129,0.6)]">✅</div>
                <h2 className="text-4xl font-main mb-4 text-gradient">Success!</h2>
                <p className="text-primary-100/70 mb-10 leading-relaxed">Your crop sowing record has been registered successfully.</p>
                <Button 
                    onClick={onClose} 
                    className="w-full py-4 text-lg shadow-xl shadow-primary-500/40"
                >
                    Back to Dashboard
                </Button>
            </Card>
        </div>
    );
};

export default RegistrationSuccessModal;
