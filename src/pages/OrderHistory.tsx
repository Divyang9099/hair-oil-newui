import { useQuery } from '@tanstack/react-query';
import { ordersApi } from '@/features/orders/api';
import { Link } from 'react-router-dom';
import { QUERY_KEYS } from '@/utils/constants';
import { ShoppingBag, ChevronRight, Package, Truck, CheckCircle2, XCircle } from 'lucide-react';

// Backend order shape:
// { _id, status: 'PLACED'|'SHIPPED'|'DELIVERED'|'CANCELLED', items: [{product:{name,images}, quantity, price}],
//   totalAmount, discountAmount, finalAmount, shippingInfo, phoneNumber, createdAt }

const STATUS_STYLES: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
    PLACED: { bg: 'bg-amber-50', text: 'text-amber-700', icon: <Package className="w-4 h-4" /> },
    SHIPPED: { bg: 'bg-sky-50', text: 'text-sky-700', icon: <Truck className="w-4 h-4" /> },
    DELIVERED: { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: <CheckCircle2 className="w-4 h-4" /> },
    CANCELLED: { bg: 'bg-red-50', text: 'text-red-500', icon: <XCircle className="w-4 h-4" /> },
};

export default function OrderHistory() {
    const { data, isLoading, isError } = useQuery({
        queryKey: [QUERY_KEYS.ORDERS],
        queryFn: () => ordersApi.getAll(),
    });

    // Backend returns array directly (not wrapped in .orders)
    const orders: any[] = Array.isArray(data) ? data : [];

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen text-heritage-green">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-heritage-gold"></div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <p className="text-red-500 font-medium">Failed to load orders. Please try again.</p>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="container mx-auto px-6 py-24 md:py-32 text-center text-heritage-brown">
                <div className="w-20 h-20 bg-heritage-cream rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShoppingBag className="w-8 h-8 text-heritage-gold" />
                </div>
                <h2 className="text-3xl font-serif text-heritage-green mb-4">No Rituals Yet</h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">Your journey to holistic wellness awaits. Explore our collection of sacred oils.</p>
                <Link to="/shop" className="inline-block bg-heritage-green text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-heritage-gold transition">
                    Start Your Collection
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-heritage-cream/10 py-12 px-6">
            <div className="container mx-auto max-w-5xl">
                <header className="mb-10 md:mb-16 text-center">
                    <span className="text-heritage-gold font-bold uppercase tracking-[0.3em] text-xs block mb-3">Your Journey</span>
                    <h1 className="text-4xl md:text-5xl font-serif text-heritage-green">Order History</h1>
                </header>

                <div className="space-y-6 md:space-y-8">
                    {orders.map((order: any) => {
                        const statusStyle = STATUS_STYLES[order.status] || STATUS_STYLES.PLACED;
                        return (
                            <div key={order._id} className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-heritage-gold/5 transition hover:shadow-md">
                                {/* Order Header */}
                                <div className="flex flex-col md:flex-row justify-between md:items-center gap-6 mb-6 border-b border-gray-100 pb-6">
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Order ID</span>
                                            <span className="font-mono text-heritage-green font-bold">#{order._id.slice(-6).toUpperCase()}</span>
                                        </div>
                                        <p className="text-sm text-gray-500">
                                            Placed on <span className="font-bold text-heritage-brown">
                                                {new Date(order.createdAt).toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 ${statusStyle.bg} ${statusStyle.text}`}>
                                            {statusStyle.icon}
                                            {order.status}
                                        </div>
                                        <Link to={`/orders/${order._id}`} className="p-2 hover:bg-gray-100 rounded-full transition text-gray-400 hover:text-heritage-green">
                                            <ChevronRight className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>

                                {/* Order Items */}
                                <div className="space-y-4">
                                    {(order.items || []).map((item: any) => {
                                        const product = item.product || {};
                                        const image = Array.isArray(product.images) ? product.images[0] : null;
                                        return (
                                            <div key={item._id} className="flex items-center gap-4 md:gap-6">
                                                <div className="w-16 h-16 bg-heritage-cream/20 rounded-xl overflow-hidden border border-heritage-gold/10 flex-shrink-0">
                                                    <img
                                                        src={image || 'https://via.placeholder.com/150'}
                                                        alt={product.name || 'Product'}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h4 className="font-serif text-heritage-green font-bold truncate">{(product as any).name || 'Product'}</h4>
                                                    <p className="text-xs text-gray-400 mt-1">Qty: {item.quantity} × ₹{item.price}</p>
                                                </div>
                                                <span className="font-bold text-heritage-brown">₹{item.price * item.quantity}</span>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Order Footer */}
                                <div className="mt-6 pt-6 border-t border-gray-100 flex justify-between items-center">
                                    <div>
                                        {order.discountAmount > 0 && (
                                            <p className="text-xs text-emerald-600 font-medium mb-1">Saved ₹{order.discountAmount}</p>
                                        )}
                                        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Total Paid</span>
                                    </div>
                                    <span className="text-xl font-serif font-bold text-heritage-green">₹{order.finalAmount}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
