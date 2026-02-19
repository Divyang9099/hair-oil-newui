
import { useState, useEffect } from 'react';
import { adminApi } from '@/features/admin/api';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';
import { Trash2, Edit, Plus } from 'lucide-react';

export default function Categories() {
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    // Simple inline form state for demo
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', description: '' });
    const [editingId, setEditingId] = useState<string | null>(null);

    const fetchCategories = async () => {
        try {
            const res = await adminApi.getCategories();
            // userAxios returns data directly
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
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
        } catch (error) {
            toast.error('Operation failed');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure?')) return;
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
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
                    <h3 className="font-bold mb-4">{editingId ? 'Edit Category' : 'New Category'}</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Name</label>
                            <input
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                required
                                className="w-full p-2 border rounded"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Description</label>
                            <input
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                className="w-full p-2 border rounded"
                            />
                        </div>
                        <div className="flex gap-2 justify-end">
                            <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)}>Cancel</Button>
                            <Button type="submit" className="bg-heritage-gold text-heritage-brown">Save</Button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Description</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {categories.map((cat) => (
                            <tr key={cat._id} className="hover:bg-gray-50/50">
                                <td className="p-4 font-bold text-heritage-green">{cat.name}</td>
                                <td className="p-4 text-gray-500">{cat.description}</td>
                                <td className="p-4 text-right flex justify-end gap-2">
                                    <button onClick={() => { setEditingId(cat._id); setFormData({ name: cat.name, description: cat.description || '' }); setIsFormOpen(true); }} className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => handleDelete(cat._id)} className="p-2 text-red-600 hover:bg-red-50 rounded">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {!loading && categories.length === 0 && (
                            <tr><td colSpan={3} className="p-8 text-center text-gray-400">No categories found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
