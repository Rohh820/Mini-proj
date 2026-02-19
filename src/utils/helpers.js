export function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

export function formatDateTime(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

export function getDaysBetween(from, to) {
    const start = new Date(from);
    const end = new Date(to);
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
    return diff;
}

export function getStatusConfig(status) {
    const configs = {
        pending: {
            label: 'Pending',
            bg: 'bg-amber-100',
            text: 'text-amber-800',
            border: 'border-amber-300',
            dot: 'bg-amber-500',
        },
        approved_by_hod: {
            label: 'Approved by HOD',
            bg: 'bg-blue-100',
            text: 'text-blue-800',
            border: 'border-blue-300',
            dot: 'bg-blue-500',
        },
        approved_by_principal: {
            label: 'Approved by Principal',
            bg: 'bg-emerald-100',
            text: 'text-emerald-800',
            border: 'border-emerald-300',
            dot: 'bg-emerald-500',
        },
        rejected: {
            label: 'Rejected',
            bg: 'bg-red-100',
            text: 'text-red-800',
            border: 'border-red-300',
            dot: 'bg-red-500',
        },
    };
    return configs[status] || configs.pending;
}

export function generateId() {
    return 'leave-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}
