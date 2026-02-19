import { useLeave } from '../context/LeaveContext';
import LeaveCard from '../components/LeaveCard';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';
import { HiOutlineCheck, HiOutlineX } from 'react-icons/hi';

export default function HODRequestsPage() {
    const { getPendingLeaves, approveByHOD, rejectByHOD } = useLeave();
    const pendingLeaves = getPendingLeaves();

    const handleApprove = (leaveId, name) => {
        approveByHOD(leaveId);
        toast.success(`Leave approved for ${name} — forwarded to Principal`);
    };

    const handleReject = (leaveId, name) => {
        rejectByHOD(leaveId);
        toast.error(`Leave rejected for ${name}`);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-surface-900">Leave Requests</h1>
                <p className="text-surface-500 mt-1">Review pending leave requests from faculty members</p>
            </div>

            {pendingLeaves.length === 0 ? (
                <EmptyState
                    title="No pending requests"
                    message="All leave requests have been reviewed. Great job!"
                />
            ) : (
                <div className="grid gap-4">
                    {pendingLeaves.map((leave) => (
                        <LeaveCard
                            key={leave.id}
                            leave={leave}
                            actions={
                                <>
                                    <button
                                        onClick={() => handleApprove(leave.id, leave.facultyName)}
                                        className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white text-sm font-semibold
                    rounded-xl hover:bg-emerald-700 transition-all duration-200 shadow-md shadow-emerald-500/20
                    hover:shadow-lg hover:shadow-emerald-500/30 cursor-pointer"
                                    >
                                        <HiOutlineCheck className="w-4 h-4" />
                                        Approve
                                    </button>
                                    <button
                                        onClick={() => handleReject(leave.id, leave.facultyName)}
                                        className="flex items-center gap-1.5 px-4 py-2 bg-red-600 text-white text-sm font-semibold
                    rounded-xl hover:bg-red-700 transition-all duration-200 shadow-md shadow-red-500/20
                    hover:shadow-lg hover:shadow-red-500/30 cursor-pointer"
                                    >
                                        <HiOutlineX className="w-4 h-4" />
                                        Reject
                                    </button>
                                </>
                            }
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
