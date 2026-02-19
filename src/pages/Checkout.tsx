import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '@/features/cart/store';
import { useCurrentUser } from '@/features/auth/store';
import { ordersApi } from '@/features/orders/api';
import { couponsApi } from '@/features/coupons/api';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MapPin, CreditCard, ChevronRight, ShieldCheck, CheckCircle2, Tag } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

interface ShippingForm {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phoneNumber: string;
}

export default function Checkout() {
    const { items, totalPrice, clearCart } = useCartStore();
    const user = useCurrentUser();
    const [step, setStep] = useState<'shipping' | 'payment'>('shipping');
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<'COD' | 'CARD'>('CARD');
    const [couponCode, setCouponCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const [isCouponLoading, setIsCouponLoading] = useState(false);
    const navigate = useNavigate();

    const [form, setForm] = useState<ShippingForm>({
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        phoneNumber: '',
    });

    useEffect(() => {
        if (user && user.defaultAddress) {
            setForm(prev => ({
                ...prev,
                firstName: user.name.split(' ')[0] || '',
                lastName: user.name.split(' ').slice(1).join(' ') || '',
                address: user.defaultAddress?.address || '',
                city: user.defaultAddress?.city || '',
                state: user.defaultAddress?.state || '',
                zipCode: user.defaultAddress?.zipCode || '',
                phoneNumber: user.phoneNumber || '',
            }));
        } else if (user) {
            setForm(prev => ({
                ...prev,
                firstName: user.name.split(' ')[0] || '',
                lastName: user.name.split(' ').slice(1).join(' ') || '',
                phoneNumber: user.phoneNumber || '',
            }))
        }
    }, [user]);

    const handleFormChange = (field: keyof ShippingForm, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const handleShippingSubmit = () => {
        const { firstName, address, city, state, zipCode, phoneNumber } = form;
        if (!firstName || !address || !city || !state || !zipCode || !phoneNumber) {
            toast.error('Please fill in all required fields.');
            return;
        }
        setStep('payment');
    };

    const [couponError, setCouponError] = useState('');

    // ... (existing effects)

    const handleApplyCoupon = async () => {
        setCouponError('');
        if (!couponCode.trim()) return;
        setIsCouponLoading(true);
        try {
            const res = await couponsApi.validate({ code: couponCode.trim(), orderAmount: totalPrice });
            setDiscount(res.discountAmount);
            toast.success(`Coupon applied! You save ₹${res.discountAmount}`);
        } catch (err: any) {
            const msg = err.response?.data?.message || 'Invalid or expired coupon.';
            setCouponError(msg);
            setDiscount(0);
        } finally {
            setIsCouponLoading(false);
        }
    };

    const handlePlaceOrder = async () => {
        if (items.length === 0) return;
        setIsProcessing(true);
        try {
            await ordersApi.place({
                shippingInfo: {
                    address: form.address,
                    city: form.city,
                    state: form.state,
                    zipCode: form.zipCode,
                },
                phoneNumber: form.phoneNumber,
                paymentMethod,
                couponCode: discount > 0 ? couponCode.trim() : undefined,
            });
            await clearCart();
            toast.success('Your order has been placed!');
            navigate('/orders');
        } catch (err: any) {
            console.error(err);
            toast.error(err.response?.data?.message || 'Transaction failed. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    const finalTotal = totalPrice - discount;

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-6 py-24 md:py-32 text-center">
                <Link to="/shop" className="inline-flex items-center gap-2 text-heritage-gold font-bold hover:text-heritage-green transition group text-sm md:text-base">
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition" />
                    Return to Apothecary
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-heritage-cream/10 min-h-screen pb-16 md:pb-24">
            <div className="max-w-7xl mx-auto px-6 py-10 md:py-16">
                <header className="mb-8 md:mb-12">
                    <h1 className="text-4xl md:text-5xl font-serif text-heritage-green mb-2">Finalize Your Ritual</h1>
                    <p className="text-gray-500 italic font-light text-sm md:text-base">Securely process your handcrafted order</p>
                </header>

                <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
                    {/* Left Column: Forms */}
                    <div className="w-full lg:w-2/3 space-y-8 md:space-y-10">
                        {/* Stepper */}
                        <div className="flex items-center justify-between sm:justify-start gap-4 sm:gap-8 bg-white p-4 md:p-6 rounded-2xl md:rounded-[2rem] shadow-sm border border-heritage-gold/10">
                            <StepIndicator number="1" label="Sacred Delivery" active={step === 'shipping'} completed={step === 'payment'} />
                            <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
                            <StepIndicator number="2" label="Divine Payment" active={step === 'payment'} completed={false} />
                        </div>

                        <AnimatePresence mode="wait">
                            {step === 'shipping' ? (
                                <motion.div
                                    key="shipping"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="bg-white p-6 md:p-10 rounded-3xl md:rounded-[2.5rem] shadow-xl shadow-heritage-gold/5 border border-heritage-gold/5 space-y-8"
                                >
                                    <h2 className="font-serif text-2xl md:text-3xl text-heritage-green flex items-center gap-3">
                                        <MapPin className="text-heritage-gold w-6 h-6 shrink-0" />
                                        Where should we send it?
                                    </h2>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <InputField label="First Name *" placeholder="Divine" value={form.firstName} onChange={v => handleFormChange('firstName', v)} />
                                        <InputField label="Last Name" placeholder="Soul" value={form.lastName} onChange={v => handleFormChange('lastName', v)} />
                                    </div>
                                    <InputField label="Full Address *" placeholder="123 Lotus Lane, Spiritual District" value={form.address} onChange={v => handleFormChange('address', v)} />

                                    <div className="grid grid-cols-2 gap-6">
                                        <InputField label="City *" placeholder="Ahmedabad" value={form.city} onChange={v => handleFormChange('city', v)} />
                                        <InputField label="State *" placeholder="Gujarat" value={form.state} onChange={v => handleFormChange('state', v)} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        <InputField label="Pincode *" placeholder="380001" value={form.zipCode} onChange={v => handleFormChange('zipCode', v)} />
                                        <InputField label="Phone Number *" placeholder="+91 90000 00000" value={form.phoneNumber} onChange={v => handleFormChange('phoneNumber', v)} />
                                    </div>

                                    <Button
                                        onClick={handleShippingSubmit}
                                        className="w-full py-6 md:py-8 rounded-xl md:rounded-2xl bg-heritage-green hover:bg-black text-white text-base md:text-lg font-bold shadow-xl shadow-heritage-green/20 transition-all hover:scale-[1.01] min-h-[56px]"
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
                                    className="bg-white p-6 md:p-10 rounded-3xl md:rounded-[2.5rem] shadow-xl shadow-heritage-gold/5 border border-heritage-gold/5 space-y-8"
                                >
                                    <header>
                                        <button
                                            onClick={() => setStep('shipping')}
                                            className="text-[10px] font-bold text-heritage-gold mb-6 flex items-center gap-2 hover:text-heritage-green transition uppercase tracking-[0.2em]"
                                        >
                                            &larr; Amend Address
                                        </button>
                                        <h2 className="font-serif text-2xl md:text-3xl text-heritage-green flex items-center gap-3">
                                            <CreditCard className="text-heritage-gold w-6 h-6 shrink-0" />
                                            Choose Payment Offering
                                        </h2>
                                    </header>

                                    <div className="space-y-4">
                                        <PaymentOption
                                            id="card"
                                            title="Digital Transfer (Card/UPI)"
                                            desc="Cards, UPI, NetBanking. Fast & Secure."
                                            checked={paymentMethod === 'CARD'}
                                            onChange={() => setPaymentMethod('CARD')}
                                        />
                                        <PaymentOption
                                            id="cod"
                                            title="Sacred Hand-Off (COD)"
                                            desc="Additional ₹50 fee may apply for cash handling."
                                            checked={paymentMethod === 'COD'}
                                            onChange={() => setPaymentMethod('COD')}
                                        />
                                    </div>

                                    {/* Coupon Code */}
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-1 block flex items-center gap-2">
                                            <Tag className="w-3 h-3" /> Coupon Code (Optional)
                                        </label>
                                        <div className="flex flex-col gap-1">
                                            <div className="flex gap-3">
                                                <input
                                                    type="text"
                                                    value={couponCode}
                                                    onChange={e => {
                                                        setCouponCode(e.target.value.toUpperCase());
                                                        setCouponError('');
                                                    }}
                                                    placeholder="HERITAGE10"
                                                    className={`flex-1 px-5 py-3.5 rounded-xl border ${couponError ? 'border-red-300 bg-red-50' : 'border-gray-100 bg-heritage-cream/10'} focus:bg-white focus:border-heritage-gold focus:ring-4 focus:ring-heritage-gold/10 outline-none transition font-medium text-sm tracking-widest`}
                                                />
                                                <button
                                                    onClick={handleApplyCoupon}
                                                    disabled={isCouponLoading || !couponCode.trim()}
                                                    className="px-5 py-3 bg-heritage-green text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-black transition disabled:opacity-50"
                                                >
                                                    {isCouponLoading ? '...' : 'Apply'}
                                                </button>
                                            </div>
                                            {couponError && (
                                                <span className="text-xs text-red-500 font-bold ml-1">{couponError}</span>
                                            )}
                                            {discount > 0 && !couponError && (
                                                <p className="text-xs text-emerald-600 font-bold ml-1">✓ Saving ₹{discount} with this coupon!</p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="p-5 md:p-6 bg-heritage-cream/40 rounded-2xl border border-heritage-gold/10">
                                        <div className="flex items-center gap-3 text-heritage-green mb-2">
                                            <ShieldCheck className="w-5 h-5 text-heritage-gold" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest">Trust Protocol</span>
                                        </div>
                                        <p className="text-[11px] text-gray-500 leading-relaxed italic">
                                            Your energy and data are safe with us. We use bank-grade encryption for all divine transactions.
                                        </p>
                                    </div>

                                    <Button
                                        onClick={handlePlaceOrder}
                                        disabled={isProcessing}
                                        className="w-full py-6 md:py-8 rounded-xl md:rounded-2xl bg-heritage-gold text-heritage-brown hover:bg-amber-500 text-base md:text-lg font-bold shadow-xl shadow-heritage-gold/20 transition-all hover:scale-[1.01] min-h-[56px]"
                                    >
                                        {isProcessing ? 'Placing Order...' : `Finalize Offering: ₹${finalTotal}`}
                                    </Button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="w-full lg:w-1/3 lg:sticky lg:top-32">
                        <div className="bg-white p-6 md:p-10 rounded-3xl md:rounded-[2.5rem] shadow-xl border border-heritage-gold/10">
                            <h3 className="font-serif text-2xl text-heritage-green italic mb-6 md:mb-8 border-b border-heritage-gold/20 pb-4">Order Essence</h3>

                            <div className="space-y-6 max-h-[35vh] md:max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar mb-8">
                                {items.map((item) => (
                                    <div key={item.product._id} className="flex gap-4 group">
                                        <div className="w-16 h-16 md:w-20 md:h-20 bg-heritage-cream/20 rounded-xl md:rounded-2xl overflow-hidden border border-heritage-gold/5 flex-shrink-0 relative group-hover:shadow-md transition">
                                            <img
                                                src={Array.isArray(item.product.images) ? item.product.images[0] : 'https://via.placeholder.com/150'}
                                                alt={item.product.name}
                                                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute -top-1.5 -right-1.5 bg-heritage-gold text-heritage-brown text-[9px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg border-2 border-white z-10">
                                                {item.quantity}
                                            </div>
                                        </div>
                                        <div className="flex-1 min-w-0 py-1">
                                            <p className="text-sm font-serif text-heritage-green font-bold line-clamp-1">{item.product.name}</p>
                                            <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase mt-1">₹{item.product.price}</p>
                                        </div>
                                        <div className="py-1 text-sm font-bold text-heritage-brown">
                                            ₹{item.product.price * item.quantity}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4 pt-6 md:pt-8 border-t border-heritage-gold/10">
                                <SummaryLine label="Subtotal" value={`₹${totalPrice}`} />
                                {discount > 0 && <SummaryLine label="Coupon Discount" value={`-₹${discount}`} color="text-emerald-600" />}
                                <SummaryLine label="Sacred Shipping" value="Gratis" color="text-heritage-gold" />
                                <div className="pt-4 flex justify-between items-end">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Total Offering</span>
                                    <span className="text-3xl md:text-4xl font-serif text-heritage-green font-bold leading-none">₹{finalTotal}</span>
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
        <div className={`flex items-center gap-2 md:gap-3 whitespace-nowrap transition-colors duration-500 ${active ? 'text-heritage-green' : completed ? 'text-heritage-gold' : 'text-gray-300'}`}>
            <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-[10px] md:text-xs font-bold border-2 ${active ? 'ring-4 ring-heritage-green/10 border-heritage-green bg-heritage-green text-white' : completed ? 'border-heritage-gold bg-heritage-gold text-white' : 'border-gray-200 bg-white'}`}>
                {completed ? <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" /> : number}
            </div>
            <span className={`text-[9px] md:text-xs tracking-widest uppercase font-bold ${active ? 'opacity-100' : 'opacity-60'} ${!active && 'hidden sm:block'}`}>{label}</span>
        </div>
    );
}

function InputField({ label, placeholder, value, onChange }: { label: string; placeholder: string; value: string; onChange: (v: string) => void }) {
    return (
        <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-1 block">{label}</label>
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={e => onChange(e.target.value)}
                className="w-full px-5 py-3.5 md:px-6 md:py-4 rounded-xl md:rounded-2xl border border-gray-100 bg-heritage-cream/10 focus:bg-white focus:border-heritage-gold focus:ring-4 focus:ring-heritage-gold/10 outline-none transition font-medium text-sm"
            />
        </div>
    );
}

function PaymentOption({ id, title, desc, checked, onChange }: any) {
    return (
        <label htmlFor={id} className={`flex items-start gap-4 p-5 md:p-6 border rounded-2xl md:rounded-3xl cursor-pointer transition-all bg-white group hover:shadow-lg hover:shadow-heritage-gold/5 ${checked ? 'border-heritage-gold shadow-md' : 'border-gray-100 hover:border-heritage-gold/50'}`}>
            <div className="mt-1 relative flex items-center justify-center">
                <input id={id} type="radio" name="payment" checked={checked} onChange={onChange} className="peer appearance-none w-5 h-5 rounded-full border-2 border-gray-200 checked:border-heritage-gold transition-all" />
                <div className={`absolute w-2.5 h-2.5 bg-heritage-gold rounded-full transition-opacity ${checked ? 'opacity-100' : 'opacity-0'}`}></div>
            </div>
            <div>
                <span className="font-serif text-base md:text-lg text-heritage-green group-hover:text-heritage-gold transition">{title}</span>
                <p className="text-[11px] text-gray-400 mt-1 font-medium italic">{desc}</p>
            </div>
        </label>
    );
}

function SummaryLine({ label, value, color = "text-heritage-brown" }: any) {
    return (
        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
            <span className="text-gray-400 font-medium">{label}</span>
            <span className={color}>{value}</span>
        </div>
    );
}
