import { useState, useEffect } from 'react';
import { useCurrentUser } from '@/features/auth/store';
import { authApi } from '@/features/auth/api';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';
import { User, MapPin, Mail, Save, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Profile() {
    const currentUser = useCurrentUser();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        phoneNumber: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
    });

    useEffect(() => {
        if (currentUser) {
            setFormData({
                name: currentUser.name || '',
                phoneNumber: currentUser.phoneNumber || '',
                address: currentUser.defaultAddress?.address || '',
                city: currentUser.defaultAddress?.city || '',
                state: currentUser.defaultAddress?.state || '',
                zipCode: currentUser.defaultAddress?.zipCode || '',
            });
        }
    }, [currentUser]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await authApi.updateProfile({
                name: formData.name,
                phoneNumber: formData.phoneNumber,
                defaultAddress: {
                    address: formData.address,
                    city: formData.city,
                    state: formData.state,
                    zipCode: formData.zipCode,
                },
            });

            toast.success('Profile updated successfully');
            setIsEditing(false);
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    if (!currentUser) return null;

    return (
        <div className="min-h-screen bg-heritage-cream/20 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden border border-heritage-gold/10"
                >
                    {/* Header */}
                    <div className="bg-heritage-green px-8 py-10 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                        <div className="relative z-10 flex items-center gap-6">
                            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center border-2 border-white/20 backdrop-blur-sm">
                                <User size={40} className="text-heritage-gold" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-serif mb-1">{currentUser.name}</h1>
                                <p className="text-white/60 flex items-center gap-2 text-sm">
                                    <Mail size={14} /> {currentUser.email}
                                </p>
                            </div>
                            <Button
                                onClick={() => setIsEditing(!isEditing)}
                                variant="outline"
                                className="ml-auto border-white/20 text-heritage-brown hover:bg-white/10 hover:text-white transition-colors"
                            >
                                {isEditing ? 'Cancel Edit' : 'Edit Profile'}
                            </Button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Personal Info */}
                            <section>
                                <h2 className="text-xl font-serif text-heritage-brown mb-6 flex items-center gap-2 pb-2 border-b border-gray-100">
                                    <User size={20} className="text-heritage-gold" />
                                    Personal Details
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            className="w-full p-3 bg-heritage-cream/10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-heritage-gold/20 focus:border-heritage-gold outline-none transition disabled:opacity-60 disabled:cursor-not-allowed"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phoneNumber"
                                            value={formData.phoneNumber}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            placeholder="+91..."
                                            className="w-full p-3 bg-heritage-cream/10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-heritage-gold/20 focus:border-heritage-gold outline-none transition disabled:opacity-60 disabled:cursor-not-allowed"
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* Address Info */}
                            <section>
                                <h2 className="text-xl font-serif text-heritage-brown mb-6 flex items-center gap-2 pb-2 border-b border-gray-100">
                                    <MapPin size={20} className="text-heritage-gold" />
                                    Default Shipping Address
                                </h2>
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Street Address</label>
                                        <input
                                            type="text"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            placeholder="123 Heritage Lane..."
                                            className="w-full p-3 bg-heritage-cream/10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-heritage-gold/20 focus:border-heritage-gold outline-none transition disabled:opacity-60 disabled:cursor-not-allowed"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-gray-500">City</label>
                                            <input
                                                type="text"
                                                name="city"
                                                value={formData.city}
                                                onChange={handleChange}
                                                disabled={!isEditing}
                                                className="w-full p-3 bg-heritage-cream/10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-heritage-gold/20 focus:border-heritage-gold outline-none transition disabled:opacity-60 disabled:cursor-not-allowed"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-gray-500">State</label>
                                            <input
                                                type="text"
                                                name="state"
                                                value={formData.state}
                                                onChange={handleChange}
                                                disabled={!isEditing}
                                                className="w-full p-3 bg-heritage-cream/10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-heritage-gold/20 focus:border-heritage-gold outline-none transition disabled:opacity-60 disabled:cursor-not-allowed"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Zip Code</label>
                                            <input
                                                type="text"
                                                name="zipCode"
                                                value={formData.zipCode}
                                                onChange={handleChange}
                                                disabled={!isEditing}
                                                className="w-full p-3 bg-heritage-cream/10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-heritage-gold/20 focus:border-heritage-gold outline-none transition disabled:opacity-60 disabled:cursor-not-allowed"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {isEditing && (
                                <div className="flex justify-end pt-6 border-t border-gray-100">
                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="bg-heritage-gold text-heritage-brown hover:bg-heritage-brown hover:text-white min-w-[150px]"
                                    >
                                        {loading ? (
                                            <Loader2 className="animate-spin w-5 h-5" />
                                        ) : (
                                            <>
                                                <Save className="w-4 h-4 mr-2" /> Save Changes
                                            </>
                                        )}
                                    </Button>
                                </div>
                            )}
                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
