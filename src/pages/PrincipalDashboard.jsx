import { useLeave } from '../context/LeaveContext';
import {
    HiOutlineClipboardList,
    HiOutlineClock,
    HiOutlineCheckCircle,
    HiOutlineXCircle,
    HiOutlineShieldCheck,
} from 'react-icons/hi';
import LeaveCard from '../components/LeaveCard';
import EmptyState from '../components/EmptyState';
import { Link } from 'react-router-dom';

export default function PrincipalDashboard() {
    const { leaves, getHODApprovedLeaves } = useLeave();
    const forwardedLeaves = getHODApprovedLeaves();

    const stats = {
        total: leaves.length,
        forwarded: forwardedLeaves.length,
        finalApproved: leaves.filter((l) => l.status === 'approved_by_principal').length,
        rejected: leaves.filter((l) => l.status === 'rejected').length,
    };

    const statCards = [
        { label: 'Total Requests', value: stats.total, icon: HiOutlineClipboardList, gradient: 'from-emerald-500 to-emerald-700', shadow: 'shadow-emerald-500/20' },
        { label: 'Awaiting Decision', value: stats.forwarded, icon: HiOutlineClock, gradient: 'from-amber-500 to-amber-700', shadow: 'shadow-amber-500/20' },
        { label: 'Final Approved', value: stats.finalApproved, icon: HiOutlineCheckCircle, gradient: 'from-blue-500 to-blue-700', shadow: 'shadow-blue-500/20' },
        { label: 'Rejected', value: stats.rejected, icon: HiOutlineXCircle, gradient: 'from-red-500 to-red-700', shadow: 'shadow-red-500/20' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-surface-900">Principal Dashboard</h1>
                    <p className="text-surface-500 mt-1">Review HOD-approved requests and make final decisions</p>
                </div>
                <Link
                    to="/principal/requests"
                    className="hidden sm:flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/25"
                >
                    <HiOutlineShieldCheck className="w-4 h-4" />
                    Review Requests
                </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map(({ label, value, icon: Icon, gradient, shadow }) => (
                    <div
                        key={label}
                        className={`relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br ${gradient} text-white shadow-lg ${shadow} hover:scale-[1.02] transition-transform duration-300`}
                    >
                        <div className="absolute top-3 right-3 opacity-20">
                            <Icon className="w-16 h-16" />
                        </div>
                        <div className="relative z-10">
                            <p className="text-3xl font-bold">{value}</p>
                            <p className="text-sm text-white/80 mt-1 font-medium">{label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Forwarded requests preview */}
            <div>
                <h2 className="text-lg font-bold text-surface-900 mb-4">
                    Forwarded by HOD {forwardedLeaves.length > 0 && (
                        <span className="text-sm bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full font-semibold ml-2">
                            {forwardedLeaves.length}
                        </span>
                    )}
                </h2>
                {forwardedLeaves.length === 0 ? (
                    <EmptyState
                        title="No forwarded requests"
                        message="There are no HOD-approved requests awaiting your decision."
                    />
                ) : (
                    <div className="grid gap-4">
                        {forwardedLeaves.slice(0, 3).map((leave) => (
                            <LeaveCard key={leave.id} leave={leave} />
                        ))}
                        {forwardedLeaves.length > 3 && (
                            <Link
                                to="/principal/requests"
                                className="text-center text-sm text-emerald-600 font-semibold hover:text-emerald-700 py-2"
                            >
                                View all {forwardedLeaves.length} forwarded requests →
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
