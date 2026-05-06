import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';

const SignupPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);
        setErrors({});

        const result = await signup(formData.name, formData.email, formData.password);
        setLoading(false);

        if (result.success) {
            navigate('/dashboard');
        } else {
            setErrors({ general: result.message || 'Signup failed. Please try again.' });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white font-sub py-12 overflow-y-auto">
            <Card className="w-full max-w-md p-10" animate>
                <div className="text-center mb-10">
                    <div className="text-5xl mb-6 inline-block bg-primary-500/10 p-5 rounded-3xl border border-primary-500/20 shadow-inner filter drop-shadow-[0_0_15px_rgba(16,185,129,0.2)]">🌱</div>
                    <h1 className="text-4xl font-main mb-2 tracking-tight font-bold">Create Account</h1>
                    <p className="text-primary-200/60 font-medium">Join FarmAssist today</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {errors.general && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-300 p-4 rounded-xl flex items-center gap-3 animate-shake">
                            <span className="text-xl">⚠️</span>
                            <span className="text-sm font-medium">{errors.general}</span>
                        </div>
                    )}

                    <Input
                        label="Full Name"
                        id="name"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        error={errors.name}
                        required
                    />

                    <Input
                        label="Email Address"
                        type="email"
                        id="email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        error={errors.email}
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
                        error={errors.password}
                        required
                    />

                    <Input
                        label="Confirm Password"
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        error={errors.confirmPassword}
                        required
                    />

                    <Button
                        type="submit"
                        className="w-full py-4 text-lg mt-6 shadow-xl shadow-primary-500/40"
                        loading={loading}
                    >
                        Create Account
                    </Button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-primary-300/60 text-sm font-medium">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary-400 font-bold hover:text-white transition-colors ml-1 underline decoration-primary-500/30 underline-offset-4">
                            Sign in
                        </Link>
                    </p>
                </div>
            </Card>
        </div>
    );
};

export default SignupPage;
