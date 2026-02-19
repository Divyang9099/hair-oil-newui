
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ordersApi } from '@/features/orders/api';
import { QUERY_KEYS, APP_NAME } from '@/utils/constants';
import { ChevronLeft, Package, Truck, CheckCircle2, XCircle, MapPin, Phone, CreditCard, ShoppingBag, AlertTriangle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';

const STATUS_STYLES: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
    PLACED: { bg: 'bg-amber-50', text: 'text-amber-700', icon: <Package className="w-5 h-5" /> },
    SHIPPED: { bg: 'bg-sky-50', text: 'text-sky-700', icon: <Truck className="w-5 h-5" /> },
    DELIVERED: { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: <CheckCircle2 className="w-5 h-5" /> },
    CANCELLED: { bg: 'bg-red-50', text: 'text-red-500', icon: <XCircle className="w-5 h-5" /> },
};

export default function OrderDetails() {
    const { id } = useParams<{ id: string }>();
    const [actionLoading, setActionLoading] = useState(false);

    const { data: order, isLoading, isError } = useQuery({
        queryKey: QUERY_KEYS.ORDER(id || ''),
        queryFn: () => ordersApi.getById(id || ''),
        enabled: !!id,
    });

    useEffect(() => {
        if (order) {
            document.title = `Order #${order._id.slice(-6).toUpperCase()} | ${APP_NAME}`;
        }
    }, [order]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen text-heritage-green">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-heritage-gold"></div>
            </div>
        );
    }

    if (isError || !order) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
                    <XCircle className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-serif text-heritage-green mb-2">Order Not Found</h2>
                <p className="text-gray-500 mb-8">We couldn't retrieve the details for this order.</p>
                <Link to="/orders" className="text-heritage-gold font-bold hover:underline">
                    Back to Orders
                </Link>
            </div>
        );
    }

    const handleCancel = async () => {
        if (!confirm('Are you sure you want to cancel this order? This action cannot be undone.')) return;
        setActionLoading(true);
        try {
            await ordersApi.cancel(id!);
            toast.success('Order cancelled successfully');
            window.location.reload(); // Simple reload to refresh state
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to cancel order');
        } finally {
            setActionLoading(false);
        }
    };

    const statusStyle = STATUS_STYLES[order.status] || STATUS_STYLES.PLACED;

    return (
        <div className="min-h-screen bg-heritage-cream/10 py-12 px-6">
            <div className="container mx-auto max-w-4xl">
                {/* Header */}
                <div className="mb-8">
                    <Link to="/orders" className="inline-flex items-center text-gray-500 hover:text-heritage-gold mb-6 transition-colors">
                        <ChevronLeft className="w-4 h-4 mr-1" />
                        Back to Orders
                    </Link>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                        <div>
                            <span className="text-heritage-gold font-bold uppercase tracking-[0.3em] text-xs block mb-2">Order Details</span>
                            <div className="flex items-center gap-3">
                                <h1 className="text-3xl md:text-4xl font-serif text-heritage-green">
                                    #{order._id.slice(-6).toUpperCase()}
                                </h1>
                                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 ${statusStyle.bg} ${statusStyle.text}`}>
                                    {statusStyle.icon}
                                    {order.status}
                                </span>
                            </div>
                            <p className="text-gray-500 mt-2">
                                Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </p>
                        </div>

                        {order.status === 'PLACED' && (
                            <Button
                                variant="destructive"
                                size="sm"
                                onClick={handleCancel}
                                disabled={actionLoading}
                                className="bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
                            >
                                <AlertTriangle className="w-4 h-4 mr-2" />
                                {actionLoading ? 'Cancelling...' : 'Cancel Order'}
                            </Button>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content - Items */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-heritage-gold/5">
                            <h2 className="font-serif text-xl text-heritage-green mb-6 flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5 text-heritage-gold" />
                                Items Ordered
                            </h2>
                            <div className="divide-y divide-gray-100">
                                {(order.items || []).map((item: any) => {
                                    const product = item.product || {};
                                    const image = Array.isArray(product.images) ? product.images[0] : null;

                                    return (
                                        <div key={item._id} className="py-6 first:pt-0 last:pb-0 flex gap-4 md:gap-6">
                                            <div className="w-20 h-20 bg-heritage-cream/20 rounded-xl overflow-hidden border border-heritage-gold/10 flex-shrink-0">
                                                <img
                                                    src={image || 'https://via.placeholder.com/150'}
                                                    alt={product.name || 'Product'}
                                                    loading="lazy"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start mb-1">
                                                    <h3 className="font-bold text-heritage-green font-serif text-lg leading-tight">
                                                        {(product as any).name || 'Product'}
                                                    </h3>
                                                    <span className="font-bold text-heritage-brown whitespace-nowrap ml-4">
                                                        ₹{item.price * item.quantity}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-500 mb-2">
                                                    {(product as any).description?.substring(0, 60)}...
                                                </p>
                                                <div className="text-xs font-bold uppercase tracking-wider text-gray-400">
                                                    Quantity: <span className="text-heritage-green">{item.quantity}</span> × ₹{item.price}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Payment Summary */}
                        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-heritage-gold/5">
                            <h2 className="font-serif text-xl text-heritage-green mb-6 flex items-center gap-2">
                                <CreditCard className="w-5 h-5 text-heritage-gold" />
                                Payment Summary
                            </h2>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>₹{order.totalAmount}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span>Free</span>
                                </div>
                                {order.discountAmount > 0 && (
                                    <div className="flex justify-between text-emerald-600">
                                        <span>Discount</span>
                                        <span>- ₹{order.discountAmount}</span>
                                    </div>
                                )}
                                <div className="pt-4 mt-4 border-t border-gray-100 flex justify-between items-center">
                                    <span className="font-bold text-lg text-heritage-green font-serif">Note Total</span>
                                    <span className="font-bold text-2xl text-heritage-brown font-serif">₹{order.finalAmount}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Shipping Address */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-heritage-gold/5 h-full">
                            <h2 className="font-serif text-xl text-heritage-green mb-6 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-heritage-gold" />
                                Delivery Details
                            </h2>

                            <div className="space-y-6">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Shipping Address</p>
                                    <div className="text-gray-600 space-y-1">
                                        {/* Assuming user name is part of the request context or stored separately, but address is in shippingInfo */}
                                        <p className="font-medium text-heritage-green">
                                            {order.shippingInfo?.address}
                                        </p>
                                        <p>{order.shippingInfo?.city}, {order.shippingInfo?.state}</p>
                                        <p>{order.shippingInfo?.zipCode}</p>
                                        <p>India</p>
                                    </div>
                                </div>

                                {order.phoneNumber && (
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 flex items-center gap-2">
                                            <Phone className="w-3 h-3" /> Phone Number
                                        </p>
                                        <p className="text-gray-600 font-medium">
                                            {order.phoneNumber}
                                        </p>
                                    </div>
                                )}

                                <div className="pt-6 mt-6 border-t border-gray-100">
                                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Payment Method</p>
                                    <p className="text-heritage-green font-medium">
                                        {order.paymentMethod === 'COD' ? 'Cash on Delivery' : 'Online Payment'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
