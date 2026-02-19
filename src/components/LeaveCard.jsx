import StatusBadge from './StatusBadge';
import { formatDate, getDaysBetween } from '../utils/helpers';
import { HiOutlineCalendar, HiOutlineUser, HiOutlineOfficeBuilding } from 'react-icons/hi';

export default function LeaveCard({ leave, actions, isBubble = false }) {
    const days = getDaysBetween(leave.fromDate, leave.toDate);

    if (isBubble) {
        return (
            <div className="flex flex-col items-start mb-4 max-w-lg animate-in">
                <div className="bg-white rounded-2xl rounded-tl-sm shadow-md border border-surface-200 p-5 w-full hover:shadow-lg transition-shadow duration-300">
                    <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-2 text-surface-500 text-xs">
                            <HiOutlineCalendar className="w-3.5 h-3.5" />
                            {formatDate(leave.appliedOn)}
                        </div>
                        <StatusBadge status={leave.status} />
                    </div>

                    <div className="flex items-center gap-2 mb-3 text-sm text-surface-700">
                        <HiOutlineCalendar className="w-4 h-4 text-primary-500" />
                        <span className="font-semibold">
                            {formatDate(leave.fromDate)} — {formatDate(leave.toDate)}
                        </span>
                        <span className="text-xs text-surface-400 ml-1">({days} day{days > 1 ? 's' : ''})</span>
                    </div>

                    <p className="text-sm text-surface-600 leading-relaxed">
                        {leave.reason}
                    </p>
                </div>
                <div className="w-4 h-4 bg-white border-l border-b border-surface-200 transform rotate-[-45deg] -mt-2 ml-4" />
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-surface-200 p-5 hover:shadow-md hover:border-surface-300 transition-all duration-300 group">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center">
                        <HiOutlineUser className="w-5 h-5 text-primary-700" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-surface-900">{leave.facultyName}</h3>
                        <div className="flex items-center gap-1 text-xs text-surface-500">
                            <HiOutlineOfficeBuilding className="w-3 h-3" />
                            {leave.department}
                        </div>
                    </div>
                </div>
                <StatusBadge status={leave.status} />
            </div>

            <div className="flex items-center gap-2 mb-3">
                <HiOutlineCalendar className="w-4 h-4 text-primary-500" />
                <span className="text-sm font-semibold text-surface-700">
                    {formatDate(leave.fromDate)} — {formatDate(leave.toDate)}
                </span>
                <span className="text-xs bg-surface-100 text-surface-500 px-2 py-0.5 rounded-full font-medium">
                    {days} day{days > 1 ? 's' : ''}
                </span>
            </div>

            <p className="text-sm text-surface-600 leading-relaxed mb-4">
                {leave.reason}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-surface-100">
                <span className="text-xs text-surface-400">
                    Applied on {formatDate(leave.appliedOn)}
                </span>
                {actions && <div className="flex gap-2">{actions}</div>}
            </div>
        </div>
    );
}
