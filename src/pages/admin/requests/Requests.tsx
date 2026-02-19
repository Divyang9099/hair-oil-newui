
import { useState, useEffect } from 'react';
import { adminApi } from '@/features/admin/api';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';

export default function Requests() {
    const [requests, setRequests] = useState<any[]>([]);

    const fetchRequests = async () => {
        try {
            const res = await adminApi.getPendingRequests();
            setRequests(res || []);
        } catch (e) { }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleAction = async (id: string, action: 'approve' | 'reject') => {
        try {
            if (action === 'approve') await adminApi.approveRequest(id);
            else await adminApi.rejectRequest(id);
            toast.success(`Request ${action}d`);
            fetchRequests();
        } catch (error) {
            toast.error('Action failed');
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-serif text-heritage-green">Pending Requests</h2>
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                        <tr>
                            <th className="p-4">Requester</th>
                            <th className="p-4">Action</th>
                            <th className="p-4">Reason</th>
                            <th className="p-4 text-right">Decide</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {requests.map((req) => (
                            <tr key={req._id}>
                                <td className="p-4 font-bold">{req.requester?.name}</td>
                                <td className="p-4 text-xs uppercase bg-gray-100 rounded px-2">{req.action}</td>
                                <td className="p-4 text-sm text-gray-600">{req.reason}</td>
                                <td className="p-4 text-right flex justify-end gap-2">
                                    <Button size="sm" onClick={() => handleAction(req._id, 'approve')} className="bg-green-600 text-white h-8">Approve</Button>
                                    <Button size="sm" onClick={() => handleAction(req._id, 'reject')} className="bg-red-600 text-white h-8">Reject</Button>
                                </td>
                            </tr>
                        ))}
                        {requests.length === 0 && (
                            <tr><td colSpan={4} className="p-8 text-center text-gray-400">No pending requests</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
