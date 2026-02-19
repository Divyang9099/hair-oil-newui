import { useState } from 'react';
import {
    LayoutDashboard,
    ShoppingBag,
    Package,
    BarChart3,
    Settings,
    Menu,
    X,
    Bell,
    Share2,
    Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAdminStore } from '@/features/admin/store';
import { Toaster } from 'react-hot-toast';

export default function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();
    const { admin, adminLogout } = useAdminStore();

    const isActive = (path: string) => location.pathname === path || (path !== '/admin' && location.pathname.startsWith(path));

    return (
        <div className="flex min-h-screen bg-heritage-cream/10 text-heritage-brown relative overflow-hidden font-sans">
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
                        to="/admin"
                        active={location.pathname === '/admin'}
                        onClick={() => setIsSidebarOpen(false)}
                    />

                    {['ROOT_ADMIN', 'PRODUCT_MANAGER'].includes(admin?.role || '') && (
                        <>
                            <SidebarLink
                                icon={Package}
                                label="Products"
                                to="/admin/products"
                                active={isActive('/admin/products')}
                                onClick={() => setIsSidebarOpen(false)}
                            />
                            <SidebarLink
                                icon={Share2}
                                label="Categories"
                                to="/admin/categories"
                                active={isActive('/admin/categories')}
                                onClick={() => setIsSidebarOpen(false)}
                            />
                        </>
                    )}

                    {['ROOT_ADMIN', 'ORDER_MANAGER'].includes(admin?.role || '') && (
                        <SidebarLink
                            icon={ShoppingBag}
                            label="Orders"
                            to="/admin/orders"
                            active={isActive('/admin/orders')}
                            onClick={() => setIsSidebarOpen(false)}
                        />
                    )}

                    {admin?.role === 'ROOT_ADMIN' && (
                        <>
                            <SidebarLink
                                icon={Users}
                                label="Admins"
                                to="/admin/admins"
                                active={isActive('/admin/admins')}
                                onClick={() => setIsSidebarOpen(false)}
                            />
                            <SidebarLink
                                icon={BarChart3}
                                label="Requests"
                                to="/admin/requests"
                                active={isActive('/admin/requests')}
                                onClick={() => setIsSidebarOpen(false)}
                            />
                            <SidebarLink
                                icon={Settings}
                                label="Coupons"
                                to="/admin/coupons"
                                active={isActive('/admin/coupons')}
                                onClick={() => setIsSidebarOpen(false)}
                            />
                        </>
                    )}
                </nav>

                <div className="mt-auto border-t border-white/10 pt-6">
                    <button
                        onClick={adminLogout}
                        className="w-full flex items-center gap-4 px-4 py-4 rounded-xl text-white/60 hover:text-red-400 hover:bg-white/5 transition-all duration-300"
                    >
                        <Settings className="w-5 h-5 shrink-0" />
                        <span className="font-bold text-[10px] uppercase tracking-widest">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-x-hidden flex flex-col min-h-0">
                <header className="px-8 py-6 flex justify-between items-center bg-white/50 backdrop-blur-sm border-b border-heritage-gold/5 sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden p-2 bg-white rounded-xl border border-heritage-gold/20 text-heritage-green shadow-sm"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <div>
                            <h1 className="text-xl font-serif text-heritage-green">
                                {location.pathname.split('/').pop()?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Dashboard'}
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 rounded-xl bg-white border border-gray-100 hover:border-heritage-gold transition shadow-sm">
                            <Bell className="w-5 h-5 text-gray-600" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-bold text-heritage-green">{admin?.name || 'Administrator'}</p>
                                <p className="text-[10px] text-gray-400 uppercase tracking-wider">{admin?.role?.replace('_', ' ') || 'Admin'}</p>
                            </div>
                            <div className="w-9 h-9 rounded-lg bg-heritage-green text-heritage-gold flex items-center justify-center font-bold shadow-md">
                                {admin?.name?.charAt(0) || 'A'}
                            </div>
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-auto p-4 md:p-8">
                    <Outlet />
                </div>
            </main>
            <Toaster position="top-right" toastOptions={{
                style: {
                    background: '#1B4332',
                    color: '#fff',
                },
            }} />
        </div>
    );
}

function SidebarLink({ icon: Icon, label, to, active, onClick }: any) {
    return (
        <Link
            to={to}
            onClick={onClick}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${active
                ? 'bg-heritage-gold text-heritage-brown shadow-lg translate-x-1'
                : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
        >
            <Icon className="w-5 h-5 shrink-0" />
            <span className="font-bold text-[10px] uppercase tracking-widest">{label}</span>
        </Link>
    );
}
