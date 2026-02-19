
import { useState, useEffect } from 'react';
import { adminApi } from '@/features/admin/api';
import { useAdminStore } from '@/features/admin/store';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';
import { Trash2, Edit, Plus } from 'lucide-react';
import ActionRequestModal from '@/components/admin/ActionRequestModal';

export default function Categories() {
    const { admin } = useAdminStore();
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Form and Request State
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', description: '' });
    const [editingId, setEditingId] = useState<string | null>(null);

    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const [requestTarget, setRequestTarget] = useState<{ id: string, name: string, action: string, targetType: 'PRODUCT' | 'CATEGORY', newData?: any }>({
        id: '', name: '', action: '', targetType: 'CATEGORY'
    });

    const fetchCategories = async () => {
        try {
            const res = await adminApi.getCategories();
            setCategories(res);
        } catch (error) {
            toast.error('Failed to load categories');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const canEdit = (category: any) => {
        if (!admin) return false;
        if (admin.role === 'ROOT_ADMIN') return true;

        const creatorId = typeof category.createdBy === 'object' ? category.createdBy?._id : category.createdBy;
        return creatorId === admin._id;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Maker-Checker Interception
        if (editingId) {
            const category = categories.find(c => c._id === editingId);
            if (category && !canEdit(category)) {
                setRequestTarget({
                    id: editingId,
                    name: formData.name,
                    action: 'UPDATE',
                    targetType: 'CATEGORY',
                    newData: formData
                });
                setIsFormOpen(false);
                setIsRequestModalOpen(true);
                return;
            }
        }

        try {
            if (editingId) {
                await adminApi.updateCategory(editingId, formData);
                toast.success('Category updated');
            } else {
                await adminApi.createCategory(formData);
                toast.success('Category created');
            }
            setIsFormOpen(false);
            setFormData({ name: '', description: '' });
            setEditingId(null);
            fetchCategories();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id: string, name: string) => {
        const category = categories.find(c => c._id === id);
        if (category && !canEdit(category)) {
            setRequestTarget({
                id,
                name,
                action: 'DELETE',
                targetType: 'CATEGORY'
            });
            setIsRequestModalOpen(true);
            return;
        }

        if (!confirm(`Are you sure you want to delete category "${name}"?`)) return;
        try {
            await adminApi.deleteCategory(id);
            toast.success('Category deleted');
            fetchCategories();
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif text-heritage-green">Categories</h2>
                <Button onClick={() => { setIsFormOpen(true); setEditingId(null); setFormData({ name: '', description: '' }); }} className="bg-heritage-green text-white">
                    <Plus className="w-4 h-4 mr-2" /> Add Category
                </Button>
            </div>

            {isFormOpen && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-heritage-gold/20 mb-6">
                    <h3 className="font-serif text-xl text-heritage-green mb-4">{editingId ? 'Edit Category' : 'New Category'}</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Name</label>
                            <input
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                required
                                className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-heritage-gold focus:ring-1 focus:ring-heritage-gold outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Description</label>
                            <textarea
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-heritage-gold focus:ring-1 focus:ring-heritage-gold outline-none h-24"
                                placeholder="Briefly describe this category..."
                            />
                        </div>
                        <div className="flex gap-2 justify-end pt-2">
                            <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)} className="text-gray-500">Cancel</Button>
                            <Button type="submit" className="bg-heritage-green text-white px-8">
                                {editingId ? 'Update Category' : 'Create Category'}
                            </Button>
                        </div>
                    </form>
                </div>
            )}

            {/* Action Request Modal */}
            <ActionRequestModal
                isOpen={isRequestModalOpen}
                onClose={() => setIsRequestModalOpen(false)}
                action={requestTarget.action}
                targetId={requestTarget.id}
                targetName={requestTarget.name}
                targetType={requestTarget.targetType}
                newData={requestTarget.newData}
                onSuccess={fetchCategories}
            />

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="hidden md:table-header-group bg-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                        <tr>
                            <th className="p-4 pl-6">Name</th>
                            <th className="p-4">Description</th>
                            <th className="p-4 text-right pr-6">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 block md:table-row-group">
                        {!loading && categories.map((cat) => {
                            const allowed = canEdit(cat);
                            return (
                                <div key={cat._id} className="contents">
                                    <tr className="hidden md:table-row hover:bg-gray-50/50 transition-colors">
                                        <td className="p-4 pl-6 font-bold text-heritage-green">{cat.name}</td>
                                        <td className="p-4 text-sm text-gray-500">{cat.description || <span className="italic text-gray-300">No description</span>}</td>
                                        <td className="p-4 pr-6 text-right flex justify-end gap-2">
                                            <button
                                                onClick={() => {
                                                    setEditingId(cat._id);
                                                    setFormData({ name: cat.name, description: cat.description || '' });
                                                    setIsFormOpen(true);
                                                }}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                                                title={allowed ? "Edit" : "Request Change"}
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(cat._id, cat.name)}
                                                className={`p-2 rounded-lg transition ${allowed ? 'text-red-600 hover:bg-red-50' : 'text-red-300 hover:bg-red-50/50'}`}
                                                title={allowed ? "Delete" : "Request Delete"}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>

                                    {/* Mobile Card View */}
                                    <div className="md:hidden flex flex-col p-6 border-b border-gray-100 space-y-3">
                                        <div className="flex justify-between items-start">
                                            <h4 className="font-bold text-heritage-green text-lg">{cat.name}</h4>
                                            <div className="flex gap-2">
                                                <button onClick={() => { setEditingId(cat._id); setFormData({ name: cat.name, description: cat.description || '' }); setIsFormOpen(true); }} className="p-2 text-blue-600 bg-blue-50 rounded-lg shadow-sm">
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button onClick={() => handleDelete(cat._id, cat.name)} className={`p-2 bg-red-50 rounded-lg shadow-sm ${allowed ? 'text-red-600' : 'text-red-300'}`}>
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-500 leading-relaxed">{cat.description || 'No description'}</p>
                                    </div>
                                </div>
                            );
                        })}
                        {loading && (
                            <tr><td colSpan={3} className="p-12 text-center text-heritage-gold/50 animate-pulse font-serif italic text-lg">Loading categories...</td></tr>
                        )}
                        {!loading && categories.length === 0 && (
                            <tr><td colSpan={3} className="p-12 text-center text-gray-400 italic">No categories found in the system.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
