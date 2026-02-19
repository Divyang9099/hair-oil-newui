
import { useState, useEffect } from 'react';
import { adminApi } from '@/features/admin/api';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';

export default function Orders() {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<string | null>(null);

    const fetchOrders = async () => {
        try {
            const res = await adminApi.getAllOrders();
            setOrders(res || []);
        } catch (error) {
            toast.error('Failed to load orders');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleStatusUpdate = async (id: string, status: string) => {
        setActionLoading(id);
        try {
            await adminApi.updateOrderStatus(id, status);
            toast.success(`Order updated to ${status}`);
            fetchOrders();
        } catch (error) {
            toast.error('Update failed');
        } finally {
            setActionLoading(null);
        }
    };

    const handleCancel = async (id: string) => {
        if (!confirm('Cancel this order?')) return;
        setActionLoading(id);
        try {
            await adminApi.cancelOrder(id);
            toast.success('Order cancelled');
            fetchOrders();
        } catch (error) {
            toast.error('Cancel failed');
        } finally {
            setActionLoading(null);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64 text-heritage-green">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-heritage-gold"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-serif text-heritage-green">Orders</h2>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="hidden md:table-header-group bg-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                        <tr>
                            <th className="p-4">Order ID</th>
                            <th className="p-4">Customer</th>
                            <th className="p-4">Total</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Date</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 block md:table-row-group">
                        {orders.map((order) => (
                            <div key={order._id} className="contents">
                                <tr className="hidden md:table-row hover:bg-gray-50/50">
                                    <td className="p-4 font-mono text-xs text-gray-500">{order._id.slice(-6).toUpperCase()}</td>
                                    <td className="p-4 font-bold text-heritage-green">{order.user?.name || 'Guest'}</td>
                                    <td className="p-4 text-heritage-brown font-bold">₹{order.totalAmount}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider 
                                            ${order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' :
                                                order.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                                                    order.status === 'SHIPPED' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td className="p-4 text-right flex justify-end gap-2">
                                        <div className="flex items-center gap-2">
                                            {order.status !== 'CANCELLED' && (
                                                <select
                                                    className="text-xs p-2 border rounded-lg bg-gray-50 focus:border-heritage-gold outline-none cursor-pointer disabled:opacity-50"
                                                    value={order.status}
                                                    onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                                                    disabled={actionLoading === order._id || order.status === 'DELIVERED'}
                                                >
                                                    <option value="PLACED">Placed</option>
                                                    <option value="PROCESSING">Processing</option>
                                                    <option value="SHIPPED">Shipped</option>
                                                    <option value="DELIVERED">Delivered</option>
                                                </select>
                                            )}
                                            {order.status !== 'CANCELLED' && order.status !== 'DELIVERED' && (
                                                <Button
                                                    variant="ghost"
                                                    className="text-red-500 hover:bg-red-50 h-8 px-3 rounded-lg flex items-center gap-1 disabled:opacity-50"
                                                    onClick={() => handleCancel(order._id)}
                                                    disabled={actionLoading === order._id}
                                                >
                                                    Cancel
                                                </Button>
                                            )}
                                        </div>
                                    </td>
                                </tr>

                                {/* Mobile Card View */}
                                <div className="md:hidden flex flex-col p-4 border-b border-gray-100 space-y-3 bg-white rounded-xl my-2 shadow-sm mx-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">#{order._id.slice(-6)}</span>
                                            <h4 className="font-bold text-heritage-green mt-1">{order.user?.name || 'Guest'}</h4>
                                        </div>
                                        <span className="font-bold text-heritage-brown text-lg">₹{order.totalAmount}</span>
                                    </div>
                                    <div className="flex justify-between items-center bg-gray-50 p-2 rounded-lg">
                                        <span className={`px-2 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider 
                                            ${order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' :
                                                order.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                                                    order.status === 'SHIPPED' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                            {order.status}
                                        </span>
                                        <span className="text-[10px] text-gray-400 font-medium">{new Date(order.createdAt).toLocaleDateString()}</span>
                                    </div>

                                    {order.status !== 'CANCELLED' && (
                                        <div className="flex gap-2 pt-2">
                                            <select
                                                className="flex-1 text-xs p-2.5 border rounded-xl disabled:opacity-50 bg-white shadow-sm focus:ring-1 focus:ring-heritage-gold outline-none"
                                                value={order.status}
                                                onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                                                disabled={actionLoading === order._id || order.status === 'DELIVERED'}
                                            >
                                                <option value="PLACED">Placed</option>
                                                <option value="PROCESSING">Processing</option>
                                                <option value="SHIPPED">Shipped</option>
                                                <option value="DELIVERED">Delivered</option>
                                            </select>
                                            {order.status !== 'DELIVERED' && (
                                                <Button
                                                    variant="ghost"
                                                    className="text-red-500 bg-red-50 hover:bg-red-100 h-10 px-4 rounded-xl disabled:opacity-50 font-medium"
                                                    onClick={() => handleCancel(order._id)}
                                                    disabled={actionLoading === order._id}
                                                >
                                                    Cancel
                                                </Button>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
