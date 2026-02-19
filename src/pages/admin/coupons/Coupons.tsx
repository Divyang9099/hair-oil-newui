
import { useState, useEffect } from 'react';
import { adminApi } from '@/features/admin/api';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';

export default function Coupons() {
    const [coupons, setCoupons] = useState<any[]>([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({
        code: '',
        discountType: 'PERCENTAGE',
        discountValue: 0,
        expiresAt: '',
        usageLimit: 0
    });

    const fetchCoupons = async () => {
        try {
            const res = await adminApi.getAllCoupons();
            setCoupons(res || []);
        } catch (error) {
            // Toast removed for fetch errors to avoid spam if unauthorized (although this page is admin protected)
        }
    };

    useEffect(() => {
        fetchCoupons();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await adminApi.createCoupon({
                ...formData,
                discountType: formData.discountType as 'PERCENTAGE' | 'FLAT'
            });
            toast.success('Coupon created');
            setIsFormOpen(false);
            setFormData({ code: '', discountType: 'PERCENTAGE', discountValue: 0, expiresAt: '', usageLimit: 0 });
            fetchCoupons();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to create coupon');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Delete coupon?')) return;
        try {
            await adminApi.deleteCoupon(id);
            toast.success('Coupon deleted');
            fetchCoupons();
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif text-heritage-green">Coupons</h2>
                <Button onClick={() => setIsFormOpen(true)} className="bg-heritage-green text-white">
                    <Plus className="w-4 h-4 mr-2" /> Add Coupon
                </Button>
            </div>

            {isFormOpen && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
                    <h3 className="font-bold mb-4">New Coupon</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Code</label>
                                <input value={formData.code} onChange={e => setFormData({ ...formData, code: e.target.value.toUpperCase() })} required className="w-full p-2 border rounded uppercase" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Expires At</label>
                                <input type="date" value={formData.expiresAt} onChange={e => setFormData({ ...formData, expiresAt: e.target.value })} required className="w-full p-2 border rounded" />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Type</label>
                                <select value={formData.discountType} onChange={e => setFormData({ ...formData, discountType: e.target.value })} className="w-full p-2 border rounded">
                                    <option value="PERCENTAGE">Percentage</option>
                                    <option value="FLAT">Flat Amount</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Value</label>
                                <input type="number" value={formData.discountValue} onChange={e => setFormData({ ...formData, discountValue: Number(e.target.value) })} required className="w-full p-2 border rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Limit</label>
                                <input type="number" value={formData.usageLimit} onChange={e => setFormData({ ...formData, usageLimit: Number(e.target.value) })} className="w-full p-2 border rounded" />
                            </div>
                        </div>
                        <div className="flex gap-2 justify-end">
                            <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)}>Cancel</Button>
                            <Button type="submit" className="bg-heritage-gold text-heritage-brown">Create</Button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="hidden md:table-header-group bg-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                        <tr>
                            <th className="p-4">Code</th>
                            <th className="p-4">Discount</th>
                            <th className="p-4">Expiry</th>
                            <th className="p-4">Usage</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 block md:table-row-group">
                        {coupons.map((c) => (
                            <div key={c._id} className="contents">
                                <tr className="hidden md:table-row hover:bg-gray-50/50">
                                    <td className="p-4 font-bold text-heritage-green font-mono">{c.code}</td>
                                    <td className="p-4">
                                        {c.discountType === 'PERCENTAGE' ? `${c.discountValue}%` : `₹${c.discountValue}`}
                                    </td>
                                    <td className="p-4 text-xs">{new Date(c.expiresAt).toLocaleDateString()}</td>
                                    <td className="p-4 text-xs">{c.usedCount} / {c.usageLimit || '∞'}</td>
                                    <td className="p-4 text-right">
                                        <button onClick={() => handleDelete(c._id)} className="p-2 text-red-600 hover:bg-red-50 rounded">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>

                                {/* Mobile Card View */}
                                <div className="md:hidden flex flex-col p-4 border-b border-gray-100 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="font-bold font-mono text-heritage-green text-lg tracking-wider">{c.code}</h4>
                                            <span className="text-xs text-gray-500">{new Date(c.expiresAt).toLocaleDateString()}</span>
                                        </div>
                                        <span className="bg-heritage-gold/20 text-heritage-brown px-3 py-1 rounded-full text-xs font-bold">
                                            {c.discountType === 'PERCENTAGE' ? `${c.discountValue}% OFF` : `₹${c.discountValue} OFF`}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="text-xs text-gray-500">
                                            Used: <span className="font-bold text-gray-700">{c.usedCount}</span> / {c.usageLimit || '∞'}
                                        </div>
                                        <button onClick={() => handleDelete(c._id)} className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg flex items-center gap-2 text-xs font-bold">
                                            <Trash2 className="w-4 h-4" /> Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
