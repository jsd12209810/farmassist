import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';

const LoginPage = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(formData.email, formData.password);

        setLoading(false);

        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.message || 'Login failed. Please try again.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white font-sub overflow-y-auto">
            <Card className="w-full max-w-md p-10" animate>
                <div className="text-center mb-10">
                    <div className="text-5xl mb-6 inline-block bg-primary-500/10 p-5 rounded-3xl border border-primary-500/20 shadow-inner filter drop-shadow-[0_0_15px_rgba(16,185,129,0.2)]">🌾</div>
                    <h1 className="text-4xl font-main mb-2 tracking-tight font-bold">Welcome Back</h1>
                    <p className="text-primary-200/60 font-medium">Sign in to manage your crops</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-300 p-4 rounded-xl flex items-center gap-3 animate-shake">
                            <span className="text-xl">⚠️</span>
                            <span className="text-sm font-medium">{error}</span>
                        </div>
                    )}

                    <Input
                        label="Email Address"
                        type="email"
                        id="email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Password"
                        type="password"
                        id="password"
                        name="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <Button
                        type="submit"
                        className="w-full py-4 text-lg mt-4 shadow-xl shadow-primary-500/40"
                        loading={loading}
                    >
                        Sign In
                    </Button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-primary-300/60 text-sm font-medium">
                        Don't have an account?{' '}
                        <Link to="/signup" className="text-primary-400 font-bold hover:text-white transition-colors ml-1 underline decoration-primary-500/30 underline-offset-4">
                            Sign up
                        </Link>
                    </p>
                </div>
            </Card>
        </div>
    );
};

export default LoginPage;
