
import { useState, useEffect } from 'react';
import { adminApi } from '@/features/admin/api';
import { useAdminStore } from '@/features/admin/store';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';
import { Trash2, Edit, Plus, Image as ImageIcon, X } from 'lucide-react';
import ActionRequestModal from '@/components/admin/ActionRequestModal';

export default function Products() {
    const { admin } = useAdminStore();
    const [products, setProducts] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);

    // Request Modal State
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const [requestTarget, setRequestTarget] = useState<{ id: string, name: string, action: string, targetType: 'PRODUCT' | 'CATEGORY', newData?: any }>({ id: '', name: '', action: '', targetType: 'PRODUCT' });

    // Form State
    const [formData, setFormData] = useState<any>({
        name: '',
        price: '',
        stock: '',
        category: '',
        description: '',
        isActive: true,
    });
    // Image State
    const [existingImages, setExistingImages] = useState<string[]>([]);
    const [newImages, setNewImages] = useState<File[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);

    const fetchData = async () => {
        try {
            const [prodRes, catRes] = await Promise.all([
                adminApi.getProducts({ adminView: true, limit: 100 }),
                adminApi.getCategories()
            ]);
            setProducts(prodRes.products || []);
            setCategories(catRes || []);
        } catch (error) {
            toast.error('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const canEdit = (product: any) => {
        if (!admin) return false;
        if (admin.role === 'ROOT_ADMIN') return true;

        const creatorId = typeof product.createdBy === 'object' ? product.createdBy?._id : product.createdBy;
        return creatorId === admin._id;
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setNewImages(prev => [...prev, ...Array.from(e.target.files!)]);
        }
    };

    const removeNewImage = (index: number) => {
        setNewImages(prev => prev.filter((_, i) => i !== index));
    };

    const removeExistingImage = (url: string) => {
        setExistingImages(prev => prev.filter(img => img !== url));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const totalImages = existingImages.length + newImages.length;
        if (totalImages < 2 || totalImages > 5) {
            toast.error(`Image count must be between 2 and 5. Current: ${totalImages}`);
            return;
        }

        // Intercept Non-Owners
        const product = products.find(p => p._id === editingId);
        if (editingId && product && !canEdit(product)) {
            setRequestTarget({
                id: editingId,
                name: product.name,
                action: 'UPDATE',
                targetType: 'PRODUCT',
                newData: {
                    ...formData,
                    existingImages
                }
            });
            setIsFormOpen(false);
            setIsRequestModalOpen(true);
            return;
        }

        const data = new FormData();
        data.append('name', formData.name);
        data.append('price', formData.price);
        data.append('stock', formData.stock);
        data.append('category', formData.category);
        data.append('description', formData.description);
        data.append('isActive', String(formData.isActive));

        // Append new images
        newImages.forEach(file => {
            data.append('images', file);
        });

        data.append('existingImages', JSON.stringify(existingImages));

        try {
            if (editingId) {
                await adminApi.updateProduct(editingId, data);
                toast.success('Product updated');
            } else {
                await adminApi.createProduct(data);
                toast.success('Product created');
            }
            setIsFormOpen(false);
            resetForm();
            fetchData();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const resetForm = () => {
        setFormData({ name: '', price: '', stock: '', category: '', description: '', isActive: true });
        setExistingImages([]);
        setNewImages([]);
        setEditingId(null);
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete "${name}"?`)) return;
        try {
            await adminApi.deleteProduct(id);
            toast.success('Product deleted');
            fetchData();
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    const handleOpenRequest = (product: any, action: 'update' | 'delete') => {
        setRequestTarget({
            id: product._id,
            name: product.name,
            action: action === 'update' ? 'UPDATE' : 'DELETE',
            targetType: 'PRODUCT'
        });
        setIsRequestModalOpen(true);
    };



    if (loading) {
        return (
            <div className="flex justify-center items-center h-64 text-heritage-green">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-heritage-gold"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif text-heritage-green">Products</h2>
                <Button onClick={() => { setIsFormOpen(true); resetForm(); }} className="bg-heritage-green text-white">
                    <Plus className="w-4 h-4 mr-2" /> Add Product
                </Button>
            </div>

            {/* Product Form Modal */}
            {isFormOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <h3 className="font-bold mb-4 text-xl">{editingId ? 'Edit Product' : 'New Product'}</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Name</label>
                                    <input value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required className="w-full p-2 border rounded" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Category</label>
                                    <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} required className="w-full p-2 border rounded">
                                        <option value="">Select Category</option>
                                        {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Price</label>
                                    <input type="number" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required className="w-full p-2 border rounded" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Stock</label>
                                    <input type="number" value={formData.stock} onChange={e => setFormData({ ...formData, stock: e.target.value })} required className="w-full p-2 border rounded" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full p-2 border rounded h-24" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Images (Min 2, Max 5)</label>
                                <div className="space-y-4">
                                    <div className="flex flex-wrap gap-2">
                                        {/* Existing Images */}
                                        {existingImages.map((url) => (
                                            <div key={url} className="relative w-20 h-20 group">
                                                <img src={url} className="w-full h-full object-cover rounded shadow-sm opacity-100 group-hover:opacity-75 transition" />
                                                <button
                                                    type="button"
                                                    onClick={() => removeExistingImage(url)}
                                                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </div>
                                        ))}
                                        {/* New Images */}
                                        {newImages.map((file, idx) => (
                                            <div key={idx} className="relative w-20 h-20 group border-2 border-dashed border-heritage-gold/50 rounded flex items-center justify-center bg-gray-50">
                                                <span className="text-xs text-center text-gray-500 truncate w-full px-1">{file.name}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => removeNewImage(idx)}
                                                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </div>
                                        ))}
                                        <label className="w-20 h-20 border-2 border-dashed border-gray-300 rounded flex items-center justify-center cursor-pointer hover:border-heritage-green hover:bg-gray-50 transition">
                                            <Plus className="w-6 h-6 text-gray-400" />
                                            <input type="file" multiple onChange={handleFileChange} className="hidden" accept="image/*" />
                                        </label>
                                    </div>
                                    <p className="text-xs text-gray-400">Total: {existingImages.length + newImages.length} (Req: 2-5)</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.isActive}
                                        onChange={e => setFormData({ ...formData, isActive: e.target.checked })}
                                        className="rounded border-gray-300 text-heritage-green focus:ring-heritage-gold"
                                    />
                                    <span className="text-sm font-medium text-heritage-brown">Active Product</span>
                                </label>
                            </div>

                            <div className="flex gap-2 justify-end pt-4">
                                <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)}>Cancel</Button>
                                <Button type="submit" className="bg-heritage-gold text-heritage-brown">Save Product</Button>
                            </div>
                        </form>
                    </div>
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
            />

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="hidden md:table-header-group bg-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                        <tr>
                            <th className="p-4">Product</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Stock</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 block md:table-row-group">
                        {products.map((p) => {
                            const allowed = canEdit(p);
                            return (
                                <div key={p._id} className="contents">
                                    {/* Desktop Row */}
                                    <tr className="hidden md:table-row hover:bg-gray-50/50">
                                        <td className="p-4 flex items-center gap-3">
                                            {p.images?.[0] ? <img src={p.images[0]} className="w-10 h-10 object-cover rounded" /> : <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center"><ImageIcon className="w-4 h-4 text-gray-400" /></div>}
                                            <span className="font-bold text-heritage-green">{p.name}</span>
                                        </td>
                                        <td className="p-4 text-gray-500">{p.category?.name || 'Uncategorized'}</td>
                                        <td className="p-4 font-bold">₹{p.price}</td>
                                        <td className="p-4">
                                            <div className="flex flex-col gap-1">
                                                <span className={`px-2 py-1 rounded-full text-xs font-bold inline-block w-max ${p.stock > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                                    {p.stock}
                                                </span>
                                                {p.isActive === false && <span className="text-[10px] uppercase font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full w-max">Inactive</span>}
                                            </div>
                                        </td>
                                        <td className="p-4 text-right flex justify-end gap-2">
                                            {/* Edit Button (Available to all) */}
                                            <button onClick={() => {
                                                setEditingId(p._id);
                                                setFormData({
                                                    name: p.name,
                                                    price: p.price,
                                                    stock: p.stock,
                                                    category: p.category?._id || p.category,
                                                    description: p.description,
                                                    isActive: p.isActive !== false
                                                });
                                                setExistingImages(p.images || []);
                                                setNewImages([]);
                                                setIsFormOpen(true);
                                            }} className="p-2 text-blue-600 hover:bg-blue-50 rounded" title={allowed ? "Edit Product" : "Request Changes"}>
                                                <Edit className="w-4 h-4" />
                                            </button>

                                            {allowed ? (
                                                <button onClick={() => handleDelete(p._id, p.name)} className="p-2 text-red-600 hover:bg-red-50 rounded" title="Delete">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            ) : (
                                                <button onClick={() => handleOpenRequest(p, 'delete')} className="p-2 text-red-400 hover:bg-red-50 rounded hover:text-red-600" title="Request Delete">
                                                    <Trash2 className="w-4 h-4 opacity-50" />
                                                </button>
                                            )}
                                        </td>
                                    </tr>

                                    {/* Mobile Card View */}
                                    <div className="md:hidden flex flex-col p-4 border-b border-gray-100">
                                        <div className="flex gap-4">
                                            {p.images?.[0] ? <img src={p.images[0]} className="w-20 h-20 object-cover rounded-lg" /> : <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center"><ImageIcon className="w-6 h-6 text-gray-400" /></div>}
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h4 className="font-bold text-heritage-green">{p.name}</h4>
                                                        <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">{p.category?.name}</p>
                                                    </div>
                                                    <span className="font-bold text-heritage-gold">₹{p.price}</span>
                                                </div>
                                                <div className="flex justify-between items-end mt-4">
                                                    <div className="flex flex-col gap-1">
                                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${p.stock > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                                            Stock: {p.stock}
                                                        </span>
                                                        {p.isActive === false && <span className="text-[10px] uppercase font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full w-max">Inactive</span>}
                                                    </div>
                                                    <div className="flex gap-2">
                                                        {/* Edit Button */}
                                                        <button onClick={() => {
                                                            setEditingId(p._id);
                                                            setFormData({
                                                                name: p.name,
                                                                price: p.price,
                                                                stock: p.stock,
                                                                category: p.category?._id || p.category,
                                                                description: p.description,
                                                                isActive: p.isActive !== false
                                                            });
                                                            setExistingImages(p.images || []);
                                                            setNewImages([]);
                                                            setIsFormOpen(true);
                                                        }} className="p-2 text-blue-600 hover:bg-blue-50 rounded bg-blue-50/50" title={allowed ? "Edit Product" : "Request Changes"}>
                                                            <Edit className="w-4 h-4" />
                                                        </button>

                                                        {allowed ? (
                                                            <button onClick={() => handleDelete(p._id, p.name)} className="p-2 text-red-600 hover:bg-red-50 rounded bg-red-50/50" title="Delete">
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        ) : (
                                                            <button onClick={() => handleOpenRequest(p, 'delete')} className="p-2 text-red-400 hover:bg-red-50 rounded hover:text-red-600" title="Request Delete">
                                                                <Trash2 className="w-4 h-4 opacity-50" />
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
