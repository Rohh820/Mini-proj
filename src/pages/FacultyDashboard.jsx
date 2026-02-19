import { useAuth } from '../context/AuthContext';
import { useLeave } from '../context/LeaveContext';
import { Link } from 'react-router-dom';
import {
    HiOutlineDocumentAdd,
    HiOutlineClipboardList,
    HiOutlineClock,
    HiOutlineCheckCircle,
    HiOutlineXCircle,
    HiOutlineArrowRight,
} from 'react-icons/hi';

export default function FacultyDashboard() {
    const { user } = useAuth();
    const { getLeavesByFaculty } = useLeave();
    const leaves = getLeavesByFaculty(user.id);

    const stats = {
        total: leaves.length,
        pending: leaves.filter((l) => l.status === 'pending').length,
        approved: leaves.filter((l) => l.status === 'approved_by_principal').length,
        rejected: leaves.filter((l) => l.status === 'rejected').length,
    };

    const statCards = [
        { label: 'Total Requests', value: stats.total, icon: HiOutlineClipboardList, gradient: 'from-primary-500 to-primary-700', shadow: 'shadow-primary-500/20' },
        { label: 'Pending', value: stats.pending, icon: HiOutlineClock, gradient: 'from-amber-500 to-amber-700', shadow: 'shadow-amber-500/20' },
        { label: 'Approved', value: stats.approved, icon: HiOutlineCheckCircle, gradient: 'from-emerald-500 to-emerald-700', shadow: 'shadow-emerald-500/20' },
        { label: 'Rejected', value: stats.rejected, icon: HiOutlineXCircle, gradient: 'from-red-500 to-red-700', shadow: 'shadow-red-500/20' },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-surface-900">Faculty Dashboard</h1>
                <p className="text-surface-500 mt-1">Overview of your leave requests and quick actions</p>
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

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                    to="/faculty/apply"
                    className="group flex items-center gap-4 p-6 bg-white rounded-2xl border border-surface-200 hover:border-primary-300 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300"
                >
                    <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                        <HiOutlineDocumentAdd className="w-7 h-7 text-primary-600" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-surface-900 group-hover:text-primary-700 transition-colors">
                            Apply for Leave
                        </h3>
                        <p className="text-sm text-surface-500">Submit a new leave request</p>
                    </div>
                    <HiOutlineArrowRight className="w-5 h-5 text-surface-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" />
                </Link>

                <Link
                    to="/faculty/status"
                    className="group flex items-center gap-4 p-6 bg-white rounded-2xl border border-surface-200 hover:border-primary-300 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300"
                >
                    <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
                        <HiOutlineClipboardList className="w-7 h-7 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-surface-900 group-hover:text-emerald-700 transition-colors">
                            View Leave Status
                        </h3>
                        <p className="text-sm text-surface-500">Track your leave requests</p>
                    </div>
                    <HiOutlineArrowRight className="w-5 h-5 text-surface-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                </Link>
            </div>

            {/* Recent Activity */}
            {leaves.length > 0 && (
                <div>
                    <h2 className="text-lg font-bold text-surface-900 mb-4">Recent Activity</h2>
                    <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
                        {leaves.slice(0, 3).map((leave, idx) => (
                            <div
                                key={leave.id}
                                className={`flex items-center justify-between p-4 ${idx > 0 ? 'border-t border-surface-100' : ''} hover:bg-surface-50 transition-colors`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${leave.status === 'pending' ? 'bg-amber-500' :
                                            leave.status === 'approved_by_principal' ? 'bg-emerald-500' :
                                                leave.status === 'rejected' ? 'bg-red-500' : 'bg-blue-500'
                                        }`} />
                                    <div>
                                        <p className="text-sm font-medium text-surface-800 truncate max-w-xs">
                                            {leave.reason.substring(0, 60)}...
                                        </p>
                                        <p className="text-xs text-surface-400">
                                            {new Date(leave.fromDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} — {new Date(leave.toDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                                        </p>
                                    </div>
                                </div>
                                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${leave.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                                        leave.status === 'approved_by_principal' ? 'bg-emerald-100 text-emerald-700' :
                                            leave.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                                    }`}>
                                    {leave.status === 'pending' ? 'Pending' :
                                        leave.status === 'approved_by_hod' ? 'HOD Approved' :
                                            leave.status === 'approved_by_principal' ? 'Approved' : 'Rejected'}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
