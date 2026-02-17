import { useState } from 'react';
import {
    LayoutDashboard,
    ShoppingBag,
    Users,
    Package,
    BarChart3,
    Settings,
    Plus,
    Search,
    Bell,
    TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('dashboard');

    const stats = [
        { label: 'Total Sales', value: '₹124,500', icon: TrendingUp, change: '+12.5%' },
        { label: 'Orders', value: '142', icon: ShoppingBag, change: '+5.2%' },
        { label: 'Customers', value: '890', icon: Users, change: '+18.1%' },
        { label: 'Inventory', value: '45 Items', icon: Package, change: 'Low Stock: 3' },
    ];

    return (
        <div className="flex min-h-screen bg-heritage-cream/10 text-heritage-brown">
            {/* Sidebar */}
            <aside className="w-64 bg-heritage-green text-white flex flex-col p-6 sticky top-0 h-screen">
                <div className="flex items-center gap-3 mb-10 px-2">
                    <span className="text-2xl">🌿</span>
                    <span className="font-serif text-2xl">Heritage Admin</span>
                </div>

                <nav className="flex-1 space-y-2">
                    <SidebarLink
                        icon={LayoutDashboard}
                        label="Dashboard"
                        active={activeTab === 'dashboard'}
                        onClick={() => setActiveTab('dashboard')}
                    />
                    <SidebarLink
                        icon={Package}
                        label="Products"
                        active={activeTab === 'products'}
                        onClick={() => setActiveTab('products')}
                    />
                    <SidebarLink
                        icon={ShoppingBag}
                        label="Orders"
                        active={activeTab === 'orders'}
                        onClick={() => setActiveTab('orders')}
                    />
                    <SidebarLink
                        icon={Users}
                        label="Customers"
                        active={activeTab === 'customers'}
                        onClick={() => setActiveTab('customers')}
                    />
                    <SidebarLink
                        icon={BarChart3}
                        label="Analytics"
                        active={activeTab === 'analytics'}
                        onClick={() => setActiveTab('analytics')}
                    />
                </nav>

                <div className="mt-auto border-t border-white/10 pt-6">
                    <SidebarLink icon={Settings} label="Settings" active={false} onClick={() => { }} />
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                {/* Top Header */}
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-serif text-heritage-green">Dashboard Overview</h1>
                        <p className="text-gray-500">Welcome back, Administrator</p>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search everything..."
                                className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:border-heritage-gold outline-none w-64 text-sm"
                            />
                        </div>
                        <button className="relative p-2 rounded-xl border border-gray-200 hover:bg-white transition">
                            <Bell className="w-5 h-5 text-gray-600" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="w-10 h-10 rounded-full bg-heritage-gold/20 border border-heritage-gold/30 flex items-center justify-center font-bold text-heritage-green">
                            AD
                        </div>
                    </div>
                </header>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {stats.map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-3xl border border-heritage-gold/5 shadow-sm hover:shadow-md transition">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 rounded-2xl bg-heritage-cream text-heritage-gold">
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                                    {stat.change}
                                </span>
                            </div>
                            <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
                            <p className="text-2xl font-serif text-heritage-green mt-1">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Recent Orders */}
                    <div className="lg:col-span-2 bg-white rounded-[2rem] border border-heritage-gold/5 shadow-sm p-8">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-xl font-serif text-heritage-green">Recent Orders</h2>
                            <Button variant="outline" className="text-xs rounded-xl">View All</Button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="text-gray-400 text-xs uppercase tracking-wider border-b border-gray-50">
                                    <tr>
                                        <th className="pb-4 font-medium">Order ID</th>
                                        <th className="pb-4 font-medium">Customer</th>
                                        <th className="pb-4 font-medium">Product</th>
                                        <th className="pb-4 font-medium">Amount</th>
                                        <th className="pb-4 font-medium">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    <OrderRow id="#ORD-0421" user="Aarav Sharma" product="Hair Oil" amount="₹899" status="Processing" color="text-amber-500 bg-amber-50" />
                                    <OrderRow id="#ORD-0420" user="Priya Patel" product="Oil Bundle" amount="₹1,699" status="Shipped" color="text-blue-500 bg-blue-50" />
                                    <OrderRow id="#ORD-0419" user="Vikram Singh" product="Scalp Massager" amount="₹499" status="Delivered" color="text-green-500 bg-green-50" />
                                    <OrderRow id="#ORD-0418" user="Anaya Gupta" product="Hair Oil" amount="₹899" status="Processing" color="text-amber-500 bg-amber-50" />
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-heritage-green text-white rounded-[2rem] p-8 shadow-xl shadow-heritage-green/20">
                        <h2 className="text-xl font-serif mb-6">Quick Actions</h2>
                        <div className="space-y-4">
                            <ActionBtn icon={Plus} label="Add New Product" />
                            <ActionBtn icon={Package} label="Bulk Inventory Update" />
                            <ActionBtn icon={Users} label="Send Customer Invite" />
                        </div>

                        <div className="mt-12 bg-white/10 p-6 rounded-2xl border border-white/10">
                            <h3 className="text-heritage-gold font-serif mb-2 italic text-lg">Inventory Warning</h3>
                            <p className="text-sm opacity-70 mb-4">Traditional Amla Hair Oil is running low (8 bottles left).</p>
                            <Button className="w-full bg-heritage-gold text-heritage-brown hover:bg-amber-500 rounded-xl">Restock Now</Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

function SidebarLink({ icon: Icon, label, active, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 ${active
                    ? 'bg-heritage-gold text-heritage-brown shadow-lg'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
        >
            <Icon className="w-5 h-5" />
            <span className="font-medium text-sm">{label}</span>
        </button>
    );
}

function OrderRow({ id, user, product, amount, status, color }: any) {
    return (
        <tr className="border-b border-gray-50 group hover:bg-gray-50 transition">
            <td className="py-5 font-medium text-gray-500">{id}</td>
            <td className="py-5 font-semibold text-heritage-green">{user}</td>
            <td className="py-5 text-gray-600">{product}</td>
            <td className="py-5 font-bold">{amount}</td>
            <td className="py-5">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${color}`}>
                    {status}
                </span>
            </td>
        </tr>
    );
}

function ActionBtn({ icon: Icon, label }: any) {
    return (
        <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition group">
            <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-heritage-gold/20 text-heritage-gold group-hover:bg-heritage-gold group-hover:text-heritage-brown transition">
                    <Icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium">{label}</span>
            </div>
            <span className="text-white/30 group-hover:text-heritage-gold transition">&rarr;</span>
        </button>
    );
}
