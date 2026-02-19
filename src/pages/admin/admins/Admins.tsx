
import { useState, useEffect } from 'react';
import { adminApi } from '@/features/admin/api';
import { Button } from '@/components/ui/button';
import { Plus, User, X } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

interface Admin {
    _id: string;
    name: string;
    email: string;
    role: string;
}

export default function Admins() {
    const [admins, setAdmins] = useState<Admin[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'PRODUCT_MANAGER'
    });
    const [actionLoading, setActionLoading] = useState(false);

    const fetchAdmins = async () => {
        try {
            const res = await adminApi.getAllAdmins();
            setAdmins(res || []);
        } catch (error) {
            console.error('Failed to fetch admins', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAdmins();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setActionLoading(true);
        try {
            await adminApi.createAdmin(formData);
            toast.success('Admin created successfully');
            setIsFormOpen(false);
            setFormData({ name: '', email: '', password: '', role: 'PRODUCT_MANAGER' });
            fetchAdmins();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to create admin');
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-serif text-heritage-green">Admin Management</h1>
                <Button
                    onClick={() => setIsFormOpen(true)}
                    className="bg-heritage-gold text-heritage-brown hover:bg-yellow-500 font-bold"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Admin
                </Button>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="hidden md:table-header-group bg-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Role</th>
                            <th className="p-4">Email</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 block md:table-row-group">
                        {loading ? (
                            <tr><td colSpan={3} className="p-8 text-center text-gray-500">Loading admins...</td></tr>
                        ) : admins.map((admin) => (
                            <div key={admin._id} className="contents">
                                <tr className="hidden md:table-row hover:bg-gray-50/50">
                                    <td className="p-4 font-bold text-heritage-brown flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-heritage-green/10 flex items-center justify-center text-heritage-green">
                                            <User className="w-4 h-4" />
                                        </div>
                                        {admin.name}
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${admin.role === 'ROOT_ADMIN' ? 'bg-purple-100 text-purple-700' :
                                                admin.role === 'PRODUCT_MANAGER' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-orange-100 text-orange-700'
                                            }`}>
                                            {admin.role.replace('_', ' ')}
                                        </span>
                                    </td>
                                    <td className="p-4 text-gray-500 font-mono text-xs">{admin.email}</td>
                                </tr>

                                {/* Mobile Card */}
                                <div className="md:hidden p-4 border-b border-gray-100 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-heritage-green/10 flex items-center justify-center text-heritage-green">
                                            <User className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-heritage-brown">{admin.name}</h4>
                                            <p className="text-xs text-gray-500">{admin.email}</p>
                                        </div>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${admin.role === 'ROOT_ADMIN' ? 'bg-purple-100 text-purple-700' :
                                            admin.role === 'PRODUCT_MANAGER' ? 'bg-blue-100 text-blue-700' :
                                                'bg-orange-100 text-orange-700'
                                        }`}>
                                        {admin.role === 'ROOT_ADMIN' ? 'ROOT' : admin.role === 'PRODUCT_MANAGER' ? 'PRODUCT' : 'ORDER'}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {!loading && admins.length === 0 && (
                            <tr><td colSpan={3} className="p-8 text-center text-gray-500">No admins found other than you.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isFormOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-heritage-gold/20"
                        >
                            <div className="bg-heritage-cream/20 p-6 border-b border-heritage-gold/10 flex justify-between items-center">
                                <h3 className="font-serif text-2xl text-heritage-green">Create New Admin</h3>
                                <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-black/5 rounded-full transition">
                                    <X className="w-5 h-5 text-gray-500" />
                                </button>
                            </div>

                            <div className="p-6">
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Name</label>
                                        <input
                                            required
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full p-3 bg-gray-50 border rounded-xl focus:border-heritage-gold outline-none transition"
                                            placeholder="Admin Name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Email</label>
                                        <input
                                            required
                                            type="email"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full p-3 bg-gray-50 border rounded-xl focus:border-heritage-gold outline-none transition"
                                            placeholder="admin@heritage.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Password</label>
                                        <input
                                            required
                                            type="password"
                                            value={formData.password}
                                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                                            className="w-full p-3 bg-gray-50 border rounded-xl focus:border-heritage-gold outline-none transition"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Role</label>
                                        <select
                                            value={formData.role}
                                            onChange={e => setFormData({ ...formData, role: e.target.value })}
                                            className="w-full p-3 bg-gray-50 border rounded-xl focus:border-heritage-gold outline-none transition"
                                        >
                                            <option value="PRODUCT_MANAGER">Product Manager</option>
                                            <option value="ORDER_MANAGER">Order Manager</option>
                                            <option value="ROOT_ADMIN">Root Admin (Super User)</option>
                                        </select>
                                    </div>
                                    <Button type="submit" disabled={actionLoading} className="w-full bg-heritage-green text-white h-12 rounded-xl mt-4 hover:bg-black transition">
                                        {actionLoading ? 'Creating...' : 'Create Admin'}
                                    </Button>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
