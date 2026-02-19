
import { useState, useEffect } from 'react';
import { adminApi } from '@/features/admin/api';
import { useAdminStore } from '@/features/admin/store';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';
import { Trash2, Edit, Plus, Image as ImageIcon } from 'lucide-react';

export default function Products() {
    const { admin } = useAdminStore();
    const [products, setProducts] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);

    // Request Modal State
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const [requestData, setRequestData] = useState({ targetId: '', action: 'update', reason: '' });

    // Form State
    const [formData, setFormData] = useState<any>({
        name: '',
        price: '',
        stock: '',
        category: '',
        description: '',
    });
    const [imageFiles, setImageFiles] = useState<File[]>([]);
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
            setImageFiles(Array.from(e.target.files));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // 🖼️ Phase 5: Client-Side Image Validation
        const isNewUpload = imageFiles.length > 0;
        if (!editingId && (imageFiles.length < 2 || imageFiles.length > 5)) {
            toast.error("Please upload between 2 and 5 images");
            return;
        }
        if (editingId && isNewUpload && (imageFiles.length < 2 || imageFiles.length > 5)) {
            toast.error("Please upload between 2 and 5 images");
            return;
        }

        const data = new FormData();
        data.append('name', formData.name);
        data.append('price', formData.price);
        data.append('stock', formData.stock);
        data.append('category', formData.category);
        data.append('description', formData.description);

        imageFiles.forEach(file => {
            data.append('images', file);
        });

        try {
            if (editingId) {
                await adminApi.updateProduct(editingId, data);
                toast.success('Product updated');
            } else {
                await adminApi.createProduct(data);
                toast.success('Product created');
            }
            setIsFormOpen(false);
            setFormData({ name: '', price: '', stock: '', category: '', description: '' });
            setImageFiles([]);
            setEditingId(null);
            fetchData();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure?')) return;
        try {
            await adminApi.deleteProduct(id);
            toast.success('Product deleted');
            fetchData();
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    const openRequestModal = (product: any, action: 'update' | 'delete') => {
        setRequestData({ targetId: product._id, action, reason: '' });
        setIsRequestModalOpen(true);
    };

    const handleRequestSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await adminApi.submitRequest({
                action: requestData.action === 'update' ? 'update_product' : 'delete_product',
                targetId: requestData.targetId,
                reason: requestData.reason
            });
            toast.success('Request submitted to Root Admin');
            setIsRequestModalOpen(false);
        } catch (error: any) {
            toast.error('Failed to submit request');
        }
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
                <Button onClick={() => { setIsFormOpen(true); setEditingId(null); setFormData({}); }} className="bg-heritage-green text-white">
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
                                <input type="file" multiple onChange={handleFileChange} className="w-full p-2 border rounded" />
                                <p className="text-xs text-green-600 mt-1 font-bold">Requirement: 2 to 5 images.</p>
                            </div>

                            <div className="flex gap-2 justify-end pt-4">
                                <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)}>Cancel</Button>
                                <Button type="submit" className="bg-heritage-gold text-heritage-brown">Save Product</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Request Change Modal */}
            {isRequestModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">
                        <h3 className="font-bold mb-4 text-xl">Request {requestData.action === 'update' ? 'Update' : 'Deletion'}</h3>
                        <form onSubmit={handleRequestSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Reason for Request</label>
                                <textarea
                                    value={requestData.reason}
                                    onChange={e => setRequestData({ ...requestData, reason: e.target.value })}
                                    required
                                    placeholder="Why do you want to modify this product?"
                                    className="w-full p-2 border rounded h-32"
                                />
                            </div>
                            <div className="flex gap-2 justify-end pt-4">
                                <Button type="button" variant="ghost" onClick={() => setIsRequestModalOpen(false)}>Cancel</Button>
                                <Button type="submit" className="bg-heritage-gold text-heritage-brown">Submit Request</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                        <tr>
                            <th className="p-4">Product</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Stock</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {products.map((p) => {
                            const allowed = canEdit(p);
                            return (
                                <tr key={p._id} className="hover:bg-gray-50/50">
                                    <td className="p-4 flex items-center gap-3">
                                        {p.images?.[0] ? <img src={p.images[0]} className="w-10 h-10 object-cover rounded" /> : <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center"><ImageIcon className="w-4 h-4 text-gray-400" /></div>}
                                        <span className="font-bold text-heritage-green">{p.name}</span>
                                    </td>
                                    <td className="p-4 text-gray-500">{p.category?.name || 'Uncategorized'}</td>
                                    <td className="p-4 font-bold">₹{p.price}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${p.stock > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                            {p.stock}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right flex justify-end gap-2">
                                        {allowed ? (
                                            <>
                                                <button onClick={() => {
                                                    setEditingId(p._id);
                                                    setFormData({
                                                        name: p.name,
                                                        price: p.price,
                                                        stock: p.stock,
                                                        category: p.category?._id || p.category,
                                                        description: p.description
                                                    });
                                                    setIsFormOpen(true);
                                                }} className="p-2 text-blue-600 hover:bg-blue-50 rounded" title="Edit">
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button onClick={() => handleDelete(p._id)} className="p-2 text-red-600 hover:bg-red-50 rounded" title="Delete">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </>
                                        ) : (
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => openRequestModal(p, 'update')}
                                                className="text-[10px] h-8 border-dashed border-gray-300 text-gray-500"
                                            >
                                                Request Change
                                            </Button>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
