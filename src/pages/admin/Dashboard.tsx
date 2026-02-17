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
    TrendingUp,
    Menu,
    X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const stats = [
        { label: 'Total Sales', value: '₹124,500', icon: TrendingUp, change: '+12.5%' },
        { label: 'Orders', value: '142', icon: ShoppingBag, change: '+5.2%' },
        { label: 'Customers', value: '890', icon: Users, change: '+18.1%' },
        { label: 'Inventory', value: '45 Items', icon: Package, change: 'Low Stock: 3' },
    ];

    return (
        <div className="flex min-h-screen bg-heritage-cream/10 text-heritage-brown relative overflow-hidden">
            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsSidebarOpen(false)}
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar (Desktop and Mobile) */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-heritage-green text-white flex flex-col p-6 transition-transform duration-300 transform lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between mb-10 px-2">
                    <div className="flex items-center gap-3">
                        <span className="text-2xl">🌿</span>
                        <span className="font-serif text-2xl">Heritage Admin</span>
                    </div>
                    <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 hover:bg-white/10 rounded-xl transition">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <nav className="flex-1 space-y-2">
                    <SidebarLink
                        icon={LayoutDashboard}
                        label="Dashboard"
                        active={activeTab === 'dashboard'}
                        onClick={() => { setActiveTab('dashboard'); setIsSidebarOpen(false); }}
                    />
                    <SidebarLink
                        icon={Package}
                        label="Products"
                        active={activeTab === 'products'}
                        onClick={() => { setActiveTab('products'); setIsSidebarOpen(false); }}
                    />
                    <SidebarLink
                        icon={ShoppingBag}
                        label="Orders"
                        active={activeTab === 'orders'}
                        onClick={() => { setActiveTab('orders'); setIsSidebarOpen(false); }}
                    />
                    <SidebarLink
                        icon={Users}
                        label="Customers"
                        active={activeTab === 'customers'}
                        onClick={() => { setActiveTab('customers'); setIsSidebarOpen(false); }}
                    />
                    <SidebarLink
                        icon={BarChart3}
                        label="Analytics"
                        active={activeTab === 'analytics'}
                        onClick={() => { setActiveTab('analytics'); setIsSidebarOpen(false); }}
                    />
                </nav>

                <div className="mt-auto border-t border-white/10 pt-6">
                    <SidebarLink icon={Settings} label="Settings" active={false} onClick={() => { }} />
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-x-hidden">
                <div className="container mx-auto p-4 md:p-8">
                    {/* Top Header */}
                    <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-8 md:mb-10">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="lg:hidden p-2 bg-white rounded-xl border border-heritage-gold/20 text-heritage-green shadow-sm"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                            <div>
                                <h1 className="text-2xl md:text-3xl font-serif text-heritage-green">Dashboard Overview</h1>
                                <p className="text-xs md:text-sm text-gray-500">Welcome back, Administrator</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 md:gap-6 w-full sm:w-auto">
                            <div className="relative flex-1 sm:flex-initial">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="pl-10 pr-4 py-2 rounded-xl border border-gray-100 bg-white focus:border-heritage-gold outline-none w-full sm:w-48 md:w-64 text-sm"
                                />
                            </div>
                            <button className="relative p-2 rounded-xl bg-white border border-gray-100 hover:border-heritage-gold transition shadow-sm">
                                <Bell className="w-5 h-5 text-gray-600" />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                            </button>
                            <div className="w-10 h-10 rounded-full bg-heritage-gold text-heritage-brown flex items-center justify-center font-bold shadow-md shrink-0">
                                AD
                            </div>
                        </div>
                    </header>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-10">
                        {stats.map((stat, i) => (
                            <div key={i} className="bg-white p-6 rounded-3xl border border-heritage-gold/5 shadow-sm hover:shadow-md transition group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-3 rounded-2xl bg-heritage-cream/50 text-heritage-gold group-hover:bg-heritage-gold group-hover:text-heritage-brown transition-colors">
                                        <stat.icon className="w-6 h-6" />
                                    </div>
                                    <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest ${stat.change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'}`}>
                                        {stat.change}
                                    </span>
                                </div>
                                <h3 className="text-gray-400 text-[10px] uppercase font-bold tracking-[0.2em]">{stat.label}</h3>
                                <p className="text-2xl font-serif text-heritage-green mt-1 font-bold">{stat.value}</p>
                            </div>
                        ))}
                    </div>

                    {/* Main Content Area */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 md:gap-10">
                        {/* Recent Orders */}
                        <div className="xl:col-span-2 bg-white rounded-3xl md:rounded-[2.5rem] border border-heritage-gold/5 shadow-sm p-6 md:p-8">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-xl font-serif text-heritage-green flex items-center gap-2">
                                    Recent Orders
                                    <span className="text-[10px] font-sans bg-heritage-cream text-heritage-gold px-2 py-1 rounded-full font-bold">LIVE</span>
                                </h2>
                                <Button variant="ghost" className="text-[10px] uppercase tracking-widest font-black text-heritage-gold hover:text-heritage-green transition">View All &rarr;</Button>
                            </div>

                            <div className="overflow-x-auto min-w-full -mx-6 md:mx-0">
                                <div className="inline-block min-w-full align-middle px-6 md:px-0">
                                    <table className="w-full text-left">
                                        <thead className="text-[10px] text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">
                                            <tr>
                                                <th className="pb-4 font-bold">Order ID</th>
                                                <th className="pb-4 font-bold">Customer</th>
                                                <th className="pb-4 font-bold hidden md:table-cell">Product</th>
                                                <th className="pb-4 font-bold">Amount</th>
                                                <th className="pb-4 font-bold">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-sm">
                                            <OrderRow id="#ORD-0421" user="Aarav Sharma" product="Hair Oil" amount="₹899" status="Processing" color="text-amber-500 bg-amber-50" />
                                            <OrderRow id="#ORD-0420" user="Priya Patel" product="Oil Bundle" amount="₹1,699" status="Shipped" color="text-sky-500 bg-sky-50" />
                                            <OrderRow id="#ORD-0419" user="Vikram Singh" product="Scalp Massager" amount="₹499" status="Delivered" color="text-emerald-500 bg-emerald-50" />
                                            <OrderRow id="#ORD-0418" user="Anaya Gupta" product="Hair Oil" amount="₹899" status="Processing" color="text-amber-500 bg-amber-50" />
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-heritage-green text-white rounded-3xl md:rounded-[2.5rem] p-8 shadow-2xl shadow-heritage-green/10 flex flex-col">
                            <h2 className="text-xl font-serif mb-8 flex items-center gap-2">
                                Quick Rituals
                                <TrendingUp className="w-4 h-4 text-heritage-gold" />
                            </h2>
                            <div className="space-y-4">
                                <ActionBtn icon={Plus} label="Add New Product" />
                                <ActionBtn icon={Package} label="Inventory Ritual" />
                                <ActionBtn icon={Users} label="Send Invitations" />
                            </div>

                            <div className="mt-10 md:mt-12 bg-white/5 p-6 rounded-2xl border border-white/10 mt-auto">
                                <h3 className="text-heritage-gold font-serif mb-2 italic text-lg leading-tight">Stock Alert</h3>
                                <p className="text-xs opacity-70 mb-5 leading-relaxed font-light">Traditional Amla Hair Oil is running low in the sanctuary (8 bottles left).</p>
                                <Button className="w-full bg-heritage-gold text-heritage-brown hover:bg-white hover:text-heritage-green rounded-xl font-bold uppercase tracking-widest text-[10px] py-6 shadow-xl shadow-black/20">Restock Now</Button>
                            </div>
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
            className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-500 ${active
                ? 'bg-heritage-gold text-heritage-brown shadow-xl shadow-black/20 translate-x-1'
                : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
        >
            <Icon className="w-5 h-5 shrink-0" />
            <span className="font-bold text-[10px] uppercase tracking-widest">{label}</span>
        </button>
    );
}

function OrderRow({ id, user, product, amount, status, color }: any) {
    return (
        <tr className="border-b border-gray-50 group hover:bg-gray-50/50 transition-colors">
            <td className="py-5 font-bold text-[10px] text-gray-400 font-sans">{id}</td>
            <td className="py-5 font-serif text-heritage-green font-bold text-base">{user}</td>
            <td className="py-5 text-gray-500 font-light hidden md:table-cell">{product}</td>
            <td className="py-5 font-bold text-heritage-brown">{amount}</td>
            <td className="py-5">
                <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${color}`}>
                    {status}
                </span>
            </td>
        </tr>
    );
}

function ActionBtn({ icon: Icon, label }: any) {
    return (
        <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group active:scale-95">
            <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-heritage-gold/20 text-heritage-gold group-hover:bg-heritage-gold group-hover:text-heritage-brown transition-all duration-500">
                    <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-black tracking-widest">{label}</span>
            </div>
            <span className="text-white/20 group-hover:text-heritage-gold group-hover:translate-x-1 transition-all">&rarr;</span>
        </button>
    );
}

