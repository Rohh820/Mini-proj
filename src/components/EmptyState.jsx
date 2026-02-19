import { HiOutlineInbox } from 'react-icons/hi';

export default function EmptyState({ title = 'No data found', message = 'There\'s nothing to show here yet.' }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="w-24 h-24 bg-surface-100 rounded-full flex items-center justify-center mb-6">
                <HiOutlineInbox className="w-12 h-12 text-surface-300" />
            </div>
            <h3 className="text-lg font-bold text-surface-700 mb-2">{title}</h3>
            <p className="text-sm text-surface-400 text-center max-w-sm">{message}</p>
        </div>
    );
}
