import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineUser, HiOutlineOfficeBuilding, HiOutlineArrowRight } from 'react-icons/hi';

export default function RegisterPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [department, setDepartment] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const departments = [
        'Computer Science',
        'Electronics',
        'Mechanical',
        'Civil',
        'Electrical',
        'Information Technology',
        'Mathematics',
        'Physics',
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !email || !password || !department) {
            toast.error('Please fill in all fields');
            return;
        }
        if (password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }
        setLoading(true);
        await new Promise((r) => setTimeout(r, 800));
        const result = register(name, email, password, department);
        setLoading(false);

        if (result.success) {
            toast.success('Account created successfully!');
            navigate('/faculty');
        } else {
            toast.error(result.message);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left panel - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-accent-500 via-emerald-600 to-emerald-800 text-white p-12 flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-32 left-16 w-80 h-80 bg-white rounded-full blur-3xl" />
                    <div className="absolute bottom-16 right-16 w-96 h-96 bg-white rounded-full blur-3xl" />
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
                        Join your college<br />leave portal<br />today
                    </h2>
                    <p className="text-lg text-white/70 max-w-md">
                        Register as a faculty member and start managing your leave requests with ease.
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                        {['Apply Online', 'Track Status', 'Quick Approval', 'Real-time Updates'].map((f) => (
                            <div key={f} className="px-3 py-2 bg-white/10 rounded-lg backdrop-blur-sm text-sm font-medium flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-white rounded-full" />{f}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="relative z-10">
                    <p className="text-xs text-white/40">© 2026 LeaveFlow. All rights reserved.</p>
                </div>
            </div>

            {/* Right panel - Register form */}
            <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-surface-50">
                <div className="w-full max-w-md">
                    {/* Mobile branding */}
                    <div className="flex items-center gap-3 mb-8 lg:hidden">
                        <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                            <span className="text-xl">🍃</span>
                        </div>
                        <h1 className="text-2xl font-bold text-surface-900">LeaveFlow</h1>
                    </div>

                    <h2 className="text-3xl font-bold text-surface-900 mb-2">Create Account</h2>
                    <p className="text-surface-500 mb-8">Register as a faculty member</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-surface-700 mb-2">Full Name</label>
                            <div className="relative">
                                <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Dr. John Doe"
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-surface-300 bg-white
                  focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500
                  text-sm transition-all duration-200 placeholder:text-surface-400"
                                />
                            </div>
                        </div>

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
                  focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500
                  text-sm transition-all duration-200 placeholder:text-surface-400"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-surface-700 mb-2">Department</label>
                            <div className="relative">
                                <HiOutlineOfficeBuilding className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                                <select
                                    value={department}
                                    onChange={(e) => setDepartment(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-surface-300 bg-white
                  focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500
                  text-sm transition-all duration-200 text-surface-700 appearance-none cursor-pointer"
                                >
                                    <option value="">Select department</option>
                                    {departments.map((d) => (
                                        <option key={d} value={d}>{d}</option>
                                    ))}
                                </select>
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
                                    placeholder="Min 6 characters"
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-surface-300 bg-white
                  focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500
                  text-sm transition-all duration-200 placeholder:text-surface-400"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl
              bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold
              hover:from-emerald-700 hover:to-emerald-800 transition-all duration-200
              disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-emerald-500/25
              hover:shadow-xl hover:shadow-emerald-500/30 cursor-pointer"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Create Account <HiOutlineArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center text-sm text-surface-500 mt-6">
                        Already have an account?{' '}
                        <Link to="/login" className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
