import { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../data/mockUsers';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem('leaveflow_user');
        if (stored) {
            try {
                setUser(JSON.parse(stored));
            } catch {
                localStorage.removeItem('leaveflow_user');
            }
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        const allUsers = [...mockUsers, ...getRegisteredUsers()];
        const found = allUsers.find(
            (u) => u.email === email && u.password === password
        );
        if (found) {
            const userData = { ...found };
            delete userData.password;
            setUser(userData);
            localStorage.setItem('leaveflow_user', JSON.stringify(userData));
            return { success: true, user: userData };
        }
        return { success: false, message: 'Invalid email or password' };
    };

    const register = (name, email, password, department) => {
        const allUsers = [...mockUsers, ...getRegisteredUsers()];
        if (allUsers.find((u) => u.email === email)) {
            return { success: false, message: 'Email already registered' };
        }
        const newUser = {
            id: 'faculty-' + Date.now(),
            name,
            email,
            password,
            role: 'faculty',
            department,
            avatar: name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase(),
        };
        const registered = getRegisteredUsers();
        registered.push(newUser);
        localStorage.setItem('leaveflow_registered', JSON.stringify(registered));

        const userData = { ...newUser };
        delete userData.password;
        setUser(userData);
        localStorage.setItem('leaveflow_user', JSON.stringify(userData));
        return { success: true, user: userData };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('leaveflow_user');
    };

    const getRegisteredUsers = () => {
        try {
            return JSON.parse(localStorage.getItem('leaveflow_registered') || '[]');
        } catch {
            return [];
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
