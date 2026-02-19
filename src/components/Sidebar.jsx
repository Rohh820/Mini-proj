import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    HiOutlineViewGrid,
    HiOutlineDocumentAdd,
    HiOutlineClipboardList,
    HiOutlineLogout,
    HiOutlineAcademicCap,
    HiOutlineUserGroup,
    HiOutlineShieldCheck,
} from 'react-icons/hi';

const roleConfig = {
    faculty: {
        title: 'Faculty Panel',
        icon: HiOutlineAcademicCap,
        gradient: 'from-primary-600 to-primary-800',
        links: [
            { to: '/faculty', label: 'Dashboard', icon: HiOutlineViewGrid },
            { to: '/faculty/apply', label: 'Apply Leave', icon: HiOutlineDocumentAdd },
            { to: '/faculty/status', label: 'Leave Status', icon: HiOutlineClipboardList },
        ],
    },
    hod: {
        title: 'HOD Panel',
        icon: HiOutlineUserGroup,
        gradient: 'from-violet-600 to-violet-800',
        links: [
            { to: '/hod', label: 'Dashboard', icon: HiOutlineViewGrid },
            { to: '/hod/requests', label: 'Leave Requests', icon: HiOutlineClipboardList },
        ],
    },
    principal: {
        title: 'Principal Panel',
        icon: HiOutlineShieldCheck,
        gradient: 'from-emerald-600 to-emerald-800',
        links: [
            { to: '/principal', label: 'Dashboard', icon: HiOutlineViewGrid },
            { to: '/principal/requests', label: 'Forwarded Requests', icon: HiOutlineClipboardList },
        ],
    },
};

export default function Sidebar({ isOpen, onClose }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const config = roleConfig[user?.role] || roleConfig.faculty;
    const RoleIcon = config.icon;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-0 left-0 z-50 h-full w-72 bg-gradient-to-b ${config.gradient} text-white
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto flex flex-col shadow-2xl`}
            >
                {/* Brand */}
                <div className="p-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                            <RoleIcon className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold tracking-tight">LeaveFlow</h1>
                            <p className="text-xs text-white/60">{config.title}</p>
                        </div>
                    </div>
                </div>

                {/* User info */}
                <div className="px-6 py-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                            {user?.avatar}
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-semibold truncate">{user?.name}</p>
                            <p className="text-xs text-white/60 truncate">{user?.department}</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                    {config.links.map(({ to, label, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === `/${user?.role}`}
                            onClick={onClose}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive
                                    ? 'bg-white/20 text-white shadow-lg shadow-black/10'
                                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                                }`
                            }
                        >
                            <Icon className="w-5 h-5 flex-shrink-0" />
                            {label}
                        </NavLink>
                    ))}
                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-white/10">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium
            text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200 cursor-pointer"
                    >
                        <HiOutlineLogout className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </aside>
        </>
    );
}
