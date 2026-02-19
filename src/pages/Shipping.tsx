import { motion } from 'framer-motion';

export default function Shipping() {
    return (
        <PolicyLayout title="Shipping Policy" subtitle="Delivering heritage to your doorstep">
            <Section title="Processing Time">
                <p>All orders are processed within 1-2 business days. Orders are not shipped or delivered on weekends or holidays.</p>
                <p>If we are experiencing a high volume of orders, shipments may be delayed by a few days. Please allow additional days in transit for delivery. If there will be a significant delay in shipment of your order, we will contact you via email or telephone.</p>
            </Section>

            <Section title="Shipping Rates & Delivery Estimates">
                <p>Shipping charges for your order will be calculated and displayed at checkout.</p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li><strong>Standard Shipping (India):</strong> Free for orders over ₹999. Flat rate of ₹50 for orders under ₹999. Estimated delivery: 3-5 business days.</li>
                    <li><strong>Express Shipping (India):</strong> Flat rate of ₹150. Estimated delivery: 1-2 business days.</li>
                    <li><strong>International Shipping:</strong> Calculated at checkout based on weight and destination. Delivery times vary by region (typically 7-14 days).</li>
                </ul>
            </Section>

            <Section title="Shipment Confirmation & Order Tracking">
                <p>You will receive a Shipment Confirmation email once your order has shipped containing your tracking number(s). The tracking number will be active within 24 hours.</p>
            </Section>

            <Section title="Customs, Duties and Taxes">
                <p>Heritage Hair Oil is not responsible for any customs and taxes applied to your order. All fees imposed during or after shipping are the responsibility of the customer (tariffs, taxes, etc.).</p>
            </Section>

            <Section title="Damages">
                <p>Heritage Hair Oil is not liable for any products damaged or lost during shipping. If you received your order damaged, please contact the shipment carrier to file a claim.</p>
                <p>Please save all packaging materials and damaged goods before filing a claim.</p>
            </Section>
        </PolicyLayout>
    );
}

function PolicyLayout({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-heritage-cream/20 pb-20">
            <header className="bg-heritage-brown text-white py-16 md:py-24 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="container mx-auto px-6"
                >
                    <span className="text-heritage-gold font-bold uppercase tracking-[0.3em] text-xs block mb-4">Policy</span>
                    <h1 className="text-3xl md:text-5xl font-serif mb-4">{title}</h1>
                    <p className="opacity-70 font-light">{subtitle}</p>
                </motion.div>
            </header>
            <div className="container mx-auto px-6 max-w-4xl -mt-10">
                <div className="bg-white p-8 md:p-16 rounded-3xl shadow-xl border border-heritage-gold/10 text-gray-600 font-light leading-relaxed space-y-8">
                    {children}
                </div>
            </div>
        </div>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section>
            <h2 className="text-2xl font-serif text-heritage-green mb-4">{title}</h2>
            <div className="space-y-4 text-justify">
                {children}
            </div>
        </section>
    );
}
