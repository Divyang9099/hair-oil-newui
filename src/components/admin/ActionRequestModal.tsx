
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { adminApi } from '@/features/admin/api';
import { toast } from 'react-hot-toast';

interface ActionRequestModalProps {
    isOpen: boolean;
    onClose: () => void;
    action: string;
    targetId: string;
    targetName?: string;
    targetType: 'PRODUCT' | 'CATEGORY';
    newData?: any;
    onSuccess?: () => void;
}

export default function ActionRequestModal({ isOpen, onClose, action, targetId, targetName, targetType, newData, onSuccess }: ActionRequestModalProps) {
    const [reason, setReason] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!reason.trim()) {
            toast.error('Please provide a reason');
            return;
        }

        setIsSubmitting(true);
        try {
            await adminApi.submitRequest({
                action,
                targetId,
                targetType,
                newData,
                reason
            });
            toast.success('Request submitted successfully');
            if (onSuccess) onSuccess();
            onClose();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to submit request');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-heritage-gold/20"
                >
                    <div className="bg-heritage-cream/20 p-6 border-b border-heritage-gold/10 flex justify-between items-center">
                        <div>
                            <h3 className="text-xl font-serif text-heritage-green flex items-center gap-2">
                                <AlertCircle className="w-5 h-5 text-heritage-gold" />
                                Action Restricted
                            </h3>
                            <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider">Approval Required</p>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full transition">
                            <X className="w-5 h-5 text-gray-500" />
                        </button>
                    </div>

                    <div className="p-6">
                        <p className="text-gray-600 mb-6 text-sm">
                            You do not have permission to directly <strong>{action.replace('_', ' ').toLowerCase()}</strong> the resource
                            {targetName && <span className="font-bold"> "{targetName}"</span>}.
                            Please submit a request to the Root Admin.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                                    Reason for Action
                                </label>
                                <textarea
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-heritage-gold focus:ring-1 focus:ring-heritage-gold outline-none min-h-[100px] text-sm"
                                    placeholder="Explain why this action is necessary..."
                                    required
                                />
                            </div>

                            <div className="flex gap-3 justify-end pt-2">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-500 hover:bg-gray-100 transition"
                                >
                                    Cancel
                                </button>
                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="px-6 py-3 rounded-xl bg-heritage-green text-white text-xs font-bold uppercase tracking-widest hover:bg-heritage-brown transition shadow-lg shadow-heritage-green/20"
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit Request'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
