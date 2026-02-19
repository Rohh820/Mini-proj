import { HiOutlineMenuAlt2, HiOutlineBell } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onToggleSidebar }) {
    const { user } = useAuth();

    return (
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-surface-200">
            <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onToggleSidebar}
                        className="lg:hidden p-2 rounded-lg hover:bg-surface-100 text-surface-600 transition-colors cursor-pointer"
                    >
                        <HiOutlineMenuAlt2 className="w-6 h-6" />
                    </button>
                    <div>
                        <h2 className="text-lg font-bold text-surface-900">
                            Welcome back, {user?.name?.split(' ')[0]} 👋
                        </h2>
                        <p className="text-xs text-surface-500 hidden sm:block">
                            {new Date().toLocaleDateString('en-IN', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                            })}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button className="relative p-2 rounded-lg hover:bg-surface-100 text-surface-600 transition-colors cursor-pointer">
                        <HiOutlineBell className="w-6 h-6" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                    </button>
                    <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-primary-500/25">
                        {user?.avatar}
                    </div>
                </div>
            </div>
        </header>
    );
}
