import { useState } from 'react';
import {
    ShoppingBag,
    Users,
    Package,
    TrendingUp,
    Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AdminDashboard() {
    const stats = [
        { label: 'Total Sales', value: '₹124,500', icon: TrendingUp, change: '+12.5%' },
        { label: 'Orders', value: '142', icon: ShoppingBag, change: '+5.2%' },
        { label: 'Customers', value: '890', icon: Users, change: '+18.1%' },
        { label: 'Inventory', value: '45 Items', icon: Package, change: 'Low Stock: 3' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif text-heritage-green">Overview</h2>
                <Button className="bg-heritage-gold text-heritage-brown hover:bg-heritage-green hover:text-white transition-colors">
                    <Plus className="w-4 h-4 mr-2" /> Add Product
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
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

                    <div className="overflow-x-auto">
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
