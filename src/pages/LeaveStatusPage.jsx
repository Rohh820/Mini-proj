import { useAuth } from '../context/AuthContext';
import { useLeave } from '../context/LeaveContext';
import LeaveCard from '../components/LeaveCard';
import EmptyState from '../components/EmptyState';

export default function LeaveStatusPage() {
    const { user } = useAuth();
    const { getLeavesByFaculty } = useLeave();
    const leaves = getLeavesByFaculty(user.id);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-surface-900">Leave Status</h1>
                <p className="text-surface-500 mt-1">Track your leave requests in a conversation-style view</p>
            </div>

            {/* Chat-style leave list */}
            {leaves.length === 0 ? (
                <EmptyState
                    title="No leave requests yet"
                    message="You haven't applied for any leave. Click 'Apply Leave' to get started."
                />
            ) : (
                <div className="bg-surface-50 rounded-2xl border border-surface-200 p-6">
                    <div className="space-y-2">
                        {leaves.map((leave) => (
                            <LeaveCard key={leave.id} leave={leave} isBubble={true} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
