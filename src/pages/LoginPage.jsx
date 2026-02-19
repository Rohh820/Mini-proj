import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineArrowRight } from 'react-icons/hi';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error('Please fill in all fields');
            return;
        }
        setLoading(true);
        // Simulate loading
        await new Promise((r) => setTimeout(r, 800));
        const result = login(email, password);
        setLoading(false);

        if (result.success) {
            toast.success(`Welcome back, ${result.user.name}!`);
            const routes = { faculty: '/faculty', hod: '/hod', principal: '/principal' };
            navigate(routes[result.user.role] || '/');
        } else {
            toast.error(result.message);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left panel - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white p-12 flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                            <span className="text-xl">🍃</span>
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight">LeaveFlow</h1>
                    </div>
                    <p className="text-sm text-white/60">Employee Leave Management</p>
                </div>
                <div className="relative z-10 space-y-8">
                    <h2 className="text-4xl font-bold leading-tight">
                        Simplify your<br />leave management<br />workflow
                    </h2>
                    <p className="text-lg text-white/70 max-w-md">
                        Streamlined approval process with real-time status tracking for Faculty, HOD, and Principal.
                    </p>
                    <div className="flex gap-4">
                        {['Faculty', 'HOD', 'Principal'].map((role) => (
                            <div key={role} className="px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm text-sm font-medium">
                                {role}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="relative z-10">
                    <p className="text-xs text-white/40">© 2026 LeaveFlow. All rights reserved.</p>
                </div>
            </div>

            {/* Right panel - Login form */}
            <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-surface-50">
                <div className="w-full max-w-md">
                    {/* Mobile branding */}
                    <div className="flex items-center gap-3 mb-8 lg:hidden">
                        <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                            <span className="text-xl">🍃</span>
                        </div>
                        <h1 className="text-2xl font-bold text-surface-900">LeaveFlow</h1>
                    </div>

                    <h2 className="text-3xl font-bold text-surface-900 mb-2">Welcome back</h2>
                    <p className="text-surface-500 mb-8">Sign in to your account to continue</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-surface-700 mb-2">Email Address</label>
                            <div className="relative">
                                <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@college.edu"
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-surface-300 bg-white
                  focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                  text-sm transition-all duration-200 placeholder:text-surface-400"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-surface-700 mb-2">Password</label>
                            <div className="relative">
                                <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-surface-300 bg-white
                  focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                  text-sm transition-all duration-200 placeholder:text-surface-400"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl
              bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold
              hover:from-primary-700 hover:to-primary-800 transition-all duration-200
              disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-primary-500/25
              hover:shadow-xl hover:shadow-primary-500/30 cursor-pointer"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Sign In <HiOutlineArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center text-sm text-surface-500 mt-6">
                        Faculty?{' '}
                        <Link to="/register" className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                            Create an account
                        </Link>
                    </p>

                    {/* Demo credentials */}
                    <div className="mt-8 p-4 bg-surface-100 rounded-xl border border-surface-200">
                        <p className="text-xs font-bold text-surface-600 mb-3 uppercase tracking-wider">Demo Credentials</p>
                        <div className="space-y-2 text-xs text-surface-500">
                            <div className="flex justify-between"><span className="font-medium">Faculty:</span><span>aarav@college.edu / faculty123</span></div>
                            <div className="flex justify-between"><span className="font-medium">HOD:</span><span>hod@college.edu / hod123</span></div>
                            <div className="flex justify-between"><span className="font-medium">Principal:</span><span>principal@college.edu / principal123</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
