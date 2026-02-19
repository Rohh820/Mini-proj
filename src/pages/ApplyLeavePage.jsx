import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLeave } from '../context/LeaveContext';
import toast from 'react-hot-toast';
import { HiOutlineCalendar, HiOutlineDocumentText, HiOutlinePaperAirplane } from 'react-icons/hi';

export default function ApplyLeavePage() {
    const { user } = useAuth();
    const { applyLeave } = useLeave();
    const navigate = useNavigate();
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [reason, setReason] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!fromDate || !toDate || !reason.trim()) {
            toast.error('Please fill in all fields');
            return;
        }
        if (new Date(toDate) < new Date(fromDate)) {
            toast.error('End date must be after start date');
            return;
        }
        setLoading(true);
        await new Promise((r) => setTimeout(r, 600));

        applyLeave({
            facultyId: user.id,
            facultyName: user.name,
            department: user.department,
            fromDate,
            toDate,
            reason: reason.trim(),
        });

        setLoading(false);
        toast.success('Leave request submitted successfully!');
        navigate('/faculty/status');
    };

    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-surface-900">Apply for Leave</h1>
                <p className="text-surface-500 mt-1">Fill in the details below to submit your leave request</p>
            </div>

            {/* Form Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-surface-200 p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Date Range */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="flex items-center gap-2 text-sm font-semibold text-surface-700 mb-2">
                                <HiOutlineCalendar className="w-4 h-4 text-primary-500" />
                                From Date
                            </label>
                            <input
                                type="date"
                                value={fromDate}
                                min={today}
                                onChange={(e) => setFromDate(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-surface-300 bg-white
                focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                text-sm transition-all duration-200"
                            />
                        </div>
                        <div>
                            <label className="flex items-center gap-2 text-sm font-semibold text-surface-700 mb-2">
                                <HiOutlineCalendar className="w-4 h-4 text-primary-500" />
                                To Date
                            </label>
                            <input
                                type="date"
                                value={toDate}
                                min={fromDate || today}
                                onChange={(e) => setToDate(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-surface-300 bg-white
                focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                text-sm transition-all duration-200"
                            />
                        </div>
                    </div>

                    {/* Duration Preview */}
                    {fromDate && toDate && new Date(toDate) >= new Date(fromDate) && (
                        <div className="flex items-center gap-2 p-3 bg-primary-50 border border-primary-200 rounded-xl">
                            <HiOutlineCalendar className="w-4 h-4 text-primary-600" />
                            <span className="text-sm text-primary-700 font-medium">
                                {Math.ceil((new Date(toDate) - new Date(fromDate)) / (1000 * 60 * 60 * 24)) + 1} day(s) leave requested
                            </span>
                        </div>
                    )}

                    {/* Reason */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-surface-700 mb-2">
                            <HiOutlineDocumentText className="w-4 h-4 text-primary-500" />
                            Reason for Leave
                        </label>
                        <textarea
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            rows={5}
                            placeholder="Please provide a detailed reason for your leave request..."
                            className="w-full px-4 py-3 rounded-xl border border-surface-300 bg-white
              focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
              text-sm transition-all duration-200 resize-none placeholder:text-surface-400"
                        />
                        <p className="text-xs text-surface-400 mt-1">{reason.length}/500 characters</p>
                    </div>

                    {/* Submit */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl
              bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold
              hover:from-primary-700 hover:to-primary-800 transition-all duration-200
              disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-primary-500/25
              hover:shadow-xl hover:shadow-primary-500/30 cursor-pointer"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <HiOutlinePaperAirplane className="w-5 h-5 rotate-90" />
                                    Submit Request
                                </>
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/faculty')}
                            className="px-6 py-3 rounded-xl border border-surface-300 text-surface-600 font-semibold
              hover:bg-surface-100 transition-all duration-200 cursor-pointer"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
