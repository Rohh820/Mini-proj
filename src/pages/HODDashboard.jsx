import { useLeave } from '../context/LeaveContext';
import {
    HiOutlineClipboardList,
    HiOutlineClock,
    HiOutlineCheckCircle,
    HiOutlineXCircle,
    HiOutlineUserGroup,
} from 'react-icons/hi';
import LeaveCard from '../components/LeaveCard';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

export default function HODDashboard() {
    const { leaves, getPendingLeaves } = useLeave();
    const pendingLeaves = getPendingLeaves();

    const stats = {
        total: leaves.length,
        pending: pendingLeaves.length,
        approved: leaves.filter((l) => l.status === 'approved_by_hod' || l.status === 'approved_by_principal').length,
        rejected: leaves.filter((l) => l.status === 'rejected').length,
    };

    const statCards = [
        { label: 'Total Requests', value: stats.total, icon: HiOutlineClipboardList, gradient: 'from-violet-500 to-violet-700', shadow: 'shadow-violet-500/20' },
        { label: 'Pending Review', value: stats.pending, icon: HiOutlineClock, gradient: 'from-amber-500 to-amber-700', shadow: 'shadow-amber-500/20' },
        { label: 'Approved', value: stats.approved, icon: HiOutlineCheckCircle, gradient: 'from-emerald-500 to-emerald-700', shadow: 'shadow-emerald-500/20' },
        { label: 'Rejected', value: stats.rejected, icon: HiOutlineXCircle, gradient: 'from-red-500 to-red-700', shadow: 'shadow-red-500/20' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-surface-900">HOD Dashboard</h1>
                    <p className="text-surface-500 mt-1">Review and manage faculty leave requests</p>
                </div>
                <Link
                    to="/hod/requests"
                    className="hidden sm:flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-xl text-sm font-semibold hover:bg-violet-700 transition-colors shadow-lg shadow-violet-500/25"
                >
                    <HiOutlineUserGroup className="w-4 h-4" />
                    View All Requests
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

            {/* Pending requests preview */}
            <div>
                <h2 className="text-lg font-bold text-surface-900 mb-4">
                    Pending Requests {pendingLeaves.length > 0 && (
                        <span className="text-sm bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full font-semibold ml-2">
                            {pendingLeaves.length}
                        </span>
                    )}
                </h2>
                {pendingLeaves.length === 0 ? (
                    <EmptyState
                        title="All caught up!"
                        message="There are no pending leave requests to review."
                    />
                ) : (
                    <div className="grid gap-4">
                        {pendingLeaves.slice(0, 3).map((leave) => (
                            <LeaveCard key={leave.id} leave={leave} />
                        ))}
                        {pendingLeaves.length > 3 && (
                            <Link
                                to="/hod/requests"
                                className="text-center text-sm text-violet-600 font-semibold hover:text-violet-700 py-2"
                            >
                                View all {pendingLeaves.length} pending requests →
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
