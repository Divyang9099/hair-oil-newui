import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MapPin, CreditCard, ChevronRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

export default function Checkout() {
    const { items, totalPrice, clearCart } = useCartStore();
    const [step, setStep] = useState<'shipping' | 'payment'>('shipping');
    const [isProcessing, setIsProcessing] = useState(false);
    const navigate = useNavigate();

    const handlePlaceOrder = async () => {
        setIsProcessing(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsProcessing(false);
        toast.success('Divine! Your order has been placed.');
        clearCart();
        navigate('/');
    };

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-6 py-32 text-center">
                <Link to="/shop" className="inline-flex items-center gap-2 text-heritage-gold font-bold hover:text-heritage-green transition group">
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition" />
                    Return to Apothecary
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-heritage-cream/10 min-h-screen pb-24">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <header className="mb-12">
                    <h1 className="text-5xl font-serif text-heritage-green mb-2">Finalize Your Ritual</h1>
                    <p className="text-gray-500 italic font-light">Securely process your handcrafted order</p>
                </header>

                <div className="grid lg:grid-cols-12 gap-16 items-start">
                    {/* Left Column: Forms */}
                    <div className="lg:col-span-8 space-y-10">
                        {/* Stepper */}
                        <div className="flex items-center gap-8 bg-white p-6 rounded-[2rem] shadow-sm border border-heritage-gold/10 overflow-x-auto">
                            <StepIndicator
                                number="1"
                                label="Sacred Delivery"
                                active={step === 'shipping'}
                                completed={step === 'payment'}
                            />
                            <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
                            <StepIndicator
                                number="2"
                                label="Divine Payment"
                                active={step === 'payment'}
                                completed={false}
                            />
                        </div>

                        <AnimatePresence mode="wait">
                            {step === 'shipping' ? (
                                <motion.div
                                    key="shipping"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-heritage-gold/5 border border-heritage-gold/5 space-y-8"
                                >
                                    <h2 className="font-serif text-3xl text-heritage-green flex items-center gap-3">
                                        <MapPin className="text-heritage-gold" />
                                        Where should we send it?
                                    </h2>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <InputField label="First Name" placeholder="Divine" />
                                        <InputField label="Last Name" placeholder="Soul" />
                                    </div>
                                    <InputField label="Email for Manifest (Confirmation)" placeholder="you@universe.com" />
                                    <InputField label="Sanctuary Address" placeholder="123 Lotus Lane, Spiritual District" />

                                    <div className="grid grid-cols-2 gap-6">
                                        <InputField label="City" placeholder="Ahmedabad" />
                                        <InputField label="Pincode / Sacred Code" placeholder="380001" />
                                    </div>
                                    <InputField label="Vibration Line (Phone)" placeholder="+91 90000 00000" />

                                    <Button
                                        onClick={() => setStep('payment')}
                                        className="w-full py-8 rounded-2xl bg-heritage-green hover:bg-black text-white text-lg font-bold shadow-xl shadow-heritage-green/20 transition-all hover:scale-[1.01]"
                                    >
                                        Proceed to Payment Ritual
                                    </Button>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="payment"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-heritage-gold/5 border border-heritage-gold/5 space-y-8"
                                >
                                    <header>
                                        <button
                                            onClick={() => setStep('shipping')}
                                            className="text-xs font-bold text-heritage-gold mb-6 flex items-center gap-2 hover:text-heritage-green transition uppercase tracking-widest"
                                        >
                                            &larr; Amend Address
                                        </button>
                                        <h2 className="font-serif text-3xl text-heritage-green flex items-center gap-3">
                                            <CreditCard className="text-heritage-gold" />
                                            Choose Payment Offering
                                        </h2>
                                    </header>

                                    <div className="space-y-4">
                                        <PaymentOption
                                            title="Digital Transfer (Razorpay)"
                                            desc="Cards, UPI, NetBanking. Fast & Secure."
                                            defaultChecked
                                        />
                                        <PaymentOption
                                            title="Sacred Hand-Off (COD)"
                                            desc="Additional ₹50 fee may apply for cash handling."
                                        />
                                    </div>

                                    <div className="p-6 bg-heritage-cream/40 rounded-2xl border border-heritage-gold/10">
                                        <div className="flex items-center gap-3 text-heritage-green mb-2">
                                            <ShieldCheck className="w-5 h-5 text-heritage-gold" />
                                            <span className="text-sm font-bold uppercase tracking-widest">Trust Protocol</span>
                                        </div>
                                        <p className="text-xs text-gray-500 leading-relaxed italic">
                                            Your energy and data are safe with us. We use bank-grade encryption for all divine transactions.
                                        </p>
                                    </div>

                                    <Button
                                        onClick={handlePlaceOrder}
                                        disabled={isProcessing}
                                        className="w-full py-8 rounded-2xl bg-heritage-gold text-heritage-brown hover:bg-amber-500 text-lg font-bold shadow-xl shadow-heritage-gold/20 transition-all hover:scale-[1.01]"
                                    >
                                        {isProcessing ? 'Aligning Stars...' : `Finalize Offering: ₹${totalPrice}`}
                                    </Button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:col-span-4 lg:sticky lg:top-32">
                        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-heritage-gold/10">
                            <h3 className="font-serif text-2xl text-heritage-green italic mb-8 border-b border-heritage-gold/20 pb-4">Order Essence</h3>

                            <div className="space-y-6 max-h-[40vh] overflow-y-auto pr-4 custom-scrollbar mb-8">
                                {items.map((item) => (
                                    <div key={item.product._id} className="flex gap-4 group">
                                        <div className="w-20 h-20 bg-heritage-cream/20 rounded-2xl overflow-hidden border border-heritage-gold/5 flex-shrink-0 relative group-hover:shadow-md transition">
                                            <img
                                                src={item.product.images[0]?.url || 'https://via.placeholder.com/150'}
                                                alt={item.product.name}
                                                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute -top-2 -right-2 bg-heritage-gold text-heritage-brown text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-lg border-2 border-white z-10">
                                                {item.quantity}
                                            </div>
                                        </div>
                                        <div className="flex-1 min-w-0 py-2">
                                            <p className="text-sm font-serif text-heritage-green font-bold line-clamp-1">{item.product.name}</p>
                                            <p className="text-xs text-gray-400 font-bold tracking-widest uppercase mt-1">₹{item.product.price}</p>
                                        </div>
                                        <div className="py-2 text-sm font-bold text-heritage-brown">
                                            ₹{item.product.price * item.quantity}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4 pt-8 border-t border-heritage-gold/10">
                                <SummaryLine label="Subtotal" value={`₹${totalPrice}`} />
                                <SummaryLine label="Sacred Shipping" value="Gratis" color="text-heritage-gold" />
                                <div className="pt-4 flex justify-between items-end">
                                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400">Total Offering</span>
                                    <span className="text-4xl font-serif text-heritage-green font-bold leading-none">₹{totalPrice}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StepIndicator({ number, label, active, completed }: any) {
    return (
        <div className={`flex items-center gap-3 whitespace-nowrap transition-colors duration-500 ${active ? 'text-heritage-green' : completed ? 'text-heritage-gold' : 'text-gray-300'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${active ? 'ring-4 ring-heritage-green/10 border-heritage-green bg-heritage-green text-white' : completed ? 'border-heritage-gold bg-heritage-gold text-white' : 'border-gray-200 bg-white'}`}>
                {completed ? <CheckCircle2 className="w-5 h-5" /> : number}
            </div>
            <span className={`text-sm tracking-widest uppercase font-bold ${active ? 'opacity-100' : 'opacity-60'}`}>{label}</span>
        </div>
    );
}

function InputField({ label, placeholder }: { label: string; placeholder: string }) {
    return (
        <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">{label}</label>
            <input
                type="text"
                placeholder={placeholder}
                className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-heritage-cream/10 focus:bg-white focus:border-heritage-gold focus:ring-4 focus:ring-heritage-gold/10 outline-none transition font-medium"
            />
        </div>
    );
}

function PaymentOption({ title, desc, defaultChecked }: any) {
    return (
        <label className="flex items-start gap-4 p-6 border rounded-3xl cursor-pointer hover:border-heritage-gold transition-all bg-white group hover:shadow-lg hover:shadow-heritage-gold/5">
            <div className="mt-1 relative flex items-center justify-center">
                <input type="radio" name="payment" defaultChecked={defaultChecked} className="peer appearance-none w-5 h-5 rounded-full border-2 border-gray-200 checked:border-heritage-gold transition-all" />
                <div className="absolute w-2.5 h-2.5 bg-heritage-gold rounded-full opacity-0 peer-checked:opacity-100 transition-opacity"></div>
            </div>
            <div>
                <span className="font-serif text-lg text-heritage-green group-hover:text-heritage-gold transition">{title}</span>
                <p className="text-xs text-gray-400 mt-1 font-medium italic">{desc}</p>
            </div>
        </label>
    );
}

function SummaryLine({ label, value, color = "text-heritage-brown" }: any) {
    return (
        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
            <span className="text-gray-400 font-medium">{label}</span>
            <span className={color}>{value}</span>
        </div>
    );
}
