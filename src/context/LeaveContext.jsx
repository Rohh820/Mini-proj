import { createContext, useContext, useState } from 'react';
import { mockLeaves } from '../data/mockLeaves';
import { generateId } from '../utils/helpers';

const LeaveContext = createContext(null);

export function LeaveProvider({ children }) {
    const [leaves, setLeaves] = useState(mockLeaves);

    const applyLeave = (leaveData) => {
        const newLeave = {
            id: generateId(),
            ...leaveData,
            status: 'pending',
            appliedOn: new Date().toISOString(),
        };
        setLeaves((prev) => [newLeave, ...prev]);
        return newLeave;
    };

    const approveByHOD = (leaveId) => {
        setLeaves((prev) =>
            prev.map((l) =>
                l.id === leaveId ? { ...l, status: 'approved_by_hod' } : l
            )
        );
    };

    const rejectByHOD = (leaveId) => {
        setLeaves((prev) =>
            prev.map((l) =>
                l.id === leaveId ? { ...l, status: 'rejected' } : l
            )
        );
    };

    const approveByPrincipal = (leaveId) => {
        setLeaves((prev) =>
            prev.map((l) =>
                l.id === leaveId ? { ...l, status: 'approved_by_principal' } : l
            )
        );
    };

    const rejectByPrincipal = (leaveId) => {
        setLeaves((prev) =>
            prev.map((l) =>
                l.id === leaveId ? { ...l, status: 'rejected' } : l
            )
        );
    };

    const getLeavesByFaculty = (facultyId) => {
        return leaves.filter((l) => l.facultyId === facultyId);
    };

    const getPendingLeaves = () => {
        return leaves.filter((l) => l.status === 'pending');
    };

    const getHODApprovedLeaves = () => {
        return leaves.filter((l) => l.status === 'approved_by_hod');
    };

    return (
        <LeaveContext.Provider
            value={{
                leaves,
                applyLeave,
                approveByHOD,
                rejectByHOD,
                approveByPrincipal,
                rejectByPrincipal,
                getLeavesByFaculty,
                getPendingLeaves,
                getHODApprovedLeaves,
            }}
        >
            {children}
        </LeaveContext.Provider>
    );
}

export function useLeave() {
    const ctx = useContext(LeaveContext);
    if (!ctx) throw new Error('useLeave must be used within LeaveProvider');
    return ctx;
}
