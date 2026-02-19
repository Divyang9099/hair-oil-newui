
import { useState, useEffect } from 'react';
import { adminApi } from '@/features/admin/api';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, ChevronDown, ChevronUp, Eye } from 'lucide-react';

export default function Requests() {
    const [requests, setRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [confirmModal, setConfirmModal] = useState<{ isOpen: boolean; id: string; action: 'approve' | 'reject'; name?: string } | null>(null);

    const fetchRequests = async () => {
        try {
            const res = await adminApi.getPendingRequests();
            setRequests(res || []);
        } catch (e) {
            console.error(e);
            toast.error('Failed to load requests');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const toggleExpand = (id: string) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const openConfirm = (id: string, action: 'approve' | 'reject', name?: string) => {
        setConfirmModal({ isOpen: true, id, action, name });
    };

    const handleConfirmAction = async () => {
        if (!confirmModal) return;
        const { id, action } = confirmModal;

        try {
            if (action === 'approve') {
                await adminApi.approveRequest(id);
                toast.success('Request approved successfully');
            } else {
                await adminApi.rejectRequest(id);
                toast.success('Request rejected');
            }
            fetchRequests();
            setConfirmModal(null);
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Action failed');
        }
    };

    const renderNewData = (data: any) => {
        if (!data) return <span className="text-gray-400 italic">No data changes</span>;
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {Object.entries(data).map(([key, value]: [string, any]) => {
                    if (key === 'existingImages' && Array.isArray(value)) {
                        return (
                            <div key={key} className="col-span-full">
                                <span className="font-bold text-heritage-brown uppercase tracking-widest block mb-2">{key.replace(/([A-Z])/g, ' $1')}</span>
                                <div className="flex gap-2 flex-wrap">
                                    {value.map((url, i) => (
                                        <img key={i} src={url} className="w-12 h-12 object-cover rounded border border-heritage-gold/20" alt="New data" />
                                    ))}
                                </div>
                            </div>
                        );
                    }
                    return (
                        <div key={key} className="flex flex-col gap-1 border-b border-gray-100 pb-2">
                            <span className="font-bold text-heritage-brown uppercase tracking-widest opacity-60">{key.replace(/([A-Z])/g, ' $1')}</span>
                            <span className="text-gray-700 font-medium">{String(value)}</span>
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-serif text-heritage-green">Action Requests</h2>
            <p className="text-sm text-gray-500 max-w-2xl">
                As a Root Admin, you must review and approve/reject actions (updates or deletes) submitted by other staff members on resources they do not own.
            </p>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden min-h-[400px]">
                <table className="w-full text-left">
                    <thead className="hidden md:table-header-group bg-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                        <tr>
                            <th className="p-4 pl-6">Requester</th>
                            <th className="p-4">Target Resource</th>
                            <th className="p-4">Action</th>
                            <th className="p-4 text-right pr-6">Management</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 block md:table-row-group">
                        {loading ? (
                            <tr><td colSpan={4} className="p-12 text-center text-heritage-gold animate-pulse">Loading pending requests...</td></tr>
                        ) : requests.map((req) => (
                            <div key={req._id} className="contents">
                                {/* Desktop Row */}
                                <tr className="hidden md:table-row hover:bg-gray-50/20 group">
                                    <td className="p-4 pl-6">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-heritage-brown">{req.requester?.name || 'Unknown'}</span>
                                            <span className="text-[10px] text-gray-400 uppercase tracking-tighter">{req.requester?.role?.replace('_', ' ')}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-heritage-green flex items-center gap-1">
                                                {req.targetId?.name || <span className="text-red-400 italic">Resource Deleted</span>}
                                                <span className="text-[10px] bg-heritage-gold/10 text-heritage-gold px-1.5 py-0.5 rounded uppercase font-bold">{req.targetType}</span>
                                            </span>
                                            <span className="text-[10px] text-gray-300 font-mono">{req.targetId?._id || req.targetId}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${req.action === 'DELETE' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                                            {req.action}
                                        </span>
                                    </td>
                                    <td className="p-4 pr-6 text-right flex justify-end gap-2">
                                        <button
                                            onClick={() => toggleExpand(req._id)}
                                            className="p-2 text-gray-400 hover:text-heritage-brown hover:bg-gray-100 rounded-lg transition"
                                            title="View Details"
                                        >
                                            {expandedId === req._id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                        </button>
                                        <Button size="sm" onClick={() => openConfirm(req._id, 'approve', req.requester?.name)} className="bg-emerald-600 hover:bg-emerald-700 text-white h-9 px-4">Approve</Button>
                                        <Button size="sm" onClick={() => openConfirm(req._id, 'reject', req.requester?.name)} className="bg-rose-100 text-rose-600 hover:bg-rose-200 h-9 px-4">Reject</Button>
                                    </td>
                                </tr>

                                {/* Expansion Panel */}
                                {expandedId === req._id && (
                                    <tr className="hidden md:table-row bg-heritage-cream/10">
                                        <td colSpan={4} className="p-8 border-l-4 border-heritage-gold">
                                            <div className="space-y-6">
                                                <div>
                                                    <h5 className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-3 flex items-center gap-2">
                                                        <AlertTriangle className="w-3 h-3 text-heritage-gold" /> Reason for this restricted action
                                                    </h5>
                                                    <p className="text-sm text-gray-700 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm italic leading-relaxed">
                                                        "{req.reason || 'No reason provided'}"
                                                    </p>
                                                </div>

                                                {req.action === 'UPDATE' && (
                                                    <div>
                                                        <h5 className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-3">Proposed Data Changes</h5>
                                                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                                                            {renderNewData(req.newData)}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                )}

                                {/* Mobile Card View */}
                                <div className="md:hidden flex flex-col p-6 border-b border-gray-100 space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{req.requester?.name}</span>
                                            <h4 className="font-bold text-heritage-green flex items-center gap-2 mt-1">
                                                {req.targetId?.name || 'Deleted Resource'}
                                                <span className="text-[8px] bg-heritage-gold/10 text-heritage-gold px-1 rounded uppercase">{req.targetType}</span>
                                            </h4>
                                        </div>
                                        <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${req.action === 'DELETE' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                                            {req.action}
                                        </span>
                                    </div>

                                    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                                        <p className="text-xs text-gray-600 italic">"{req.reason || 'No reason provided'}"</p>
                                    </div>

                                    {expandedId === req._id && req.action === 'UPDATE' && (
                                        <div className="bg-white p-4 rounded-xl border border-heritage-gold/20 text-xs">
                                            {renderNewData(req.newData)}
                                        </div>
                                    )}

                                    <div className="flex gap-2">
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            onClick={() => toggleExpand(req._id)}
                                            className="flex-1 h-10 border border-gray-200"
                                        >
                                            {expandedId === req._id ? 'Hide Details' : 'View Details'}
                                        </Button>
                                        <Button size="sm" onClick={() => openConfirm(req._id, 'approve', req.requester?.name)} className="flex-1 bg-emerald-600 text-white h-10 font-bold">Approve</Button>
                                        <Button size="sm" onClick={() => openConfirm(req._id, 'reject', req.requester?.name)} className="flex-1 bg-rose-600 text-white h-10 font-bold">Reject</Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {!loading && requests.length === 0 && (
                            <tr>
                                <td colSpan={4} className="p-24 text-center">
                                    <div className="flex flex-col items-center gap-4">
                                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-200">
                                            <Eye className="w-8 h-8" />
                                        </div>
                                        <p className="text-gray-400 font-serif italic text-lg text-center">
                                            All caught up!<br />
                                            No pending action requests to review.
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Confirmation Modal */}
            <AnimatePresence>
                {confirmModal?.isOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden border border-heritage-gold/20"
                        >
                            <div className={`p-8 text-center ${confirmModal.action === 'approve' ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 ${confirmModal.action === 'approve' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                                    <AlertTriangle className="w-7 h-7" />
                                </div>
                                <h3 className="font-serif text-2xl mb-2 text-heritage-green">
                                    {confirmModal.action === 'approve' ? 'Confirm Approval?' : 'Confirm Rejection?'}
                                </h3>
                                <p className="text-sm text-gray-500 leading-relaxed px-4">
                                    Are you sure you want to <strong>{confirmModal.action}</strong> this request from <strong>{confirmModal.name}</strong>?
                                    {confirmModal.action === 'approve' && <span className="block mt-2 text-emerald-600 font-bold">This will update the live database immediately.</span>}
                                </p>
                            </div>

                            <div className="p-6 flex gap-3 bg-white border-t border-gray-100">
                                <Button
                                    onClick={() => setConfirmModal(null)}
                                    className="flex-1 bg-gray-50 text-gray-600 hover:bg-gray-100 border-none"
                                >
                                    Go Back
                                </Button>
                                <Button
                                    onClick={handleConfirmAction}
                                    className={`flex-1 ${confirmModal.action === 'approve' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'} text-white shadow-lg`}
                                >
                                    {confirmModal.action === 'approve' ? 'Approve Now' : 'Reject Now'}
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
