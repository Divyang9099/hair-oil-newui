import { motion } from 'framer-motion';

export default function Returns() {
    return (
        <PolicyLayout title="Returns & Refunds" subtitle="Our promise of satisfaction">
            <Section title="Our Return Policy">
                <p>We want you to be completely satisfied with your Heritage purchase. If you are not entirely happy with your order, we are here to help.</p>
                <p>You have 30 calendar days to return an item from the date you received it. To be eligible for a return, your item must be unused and in the same condition that you received it. Your item must be in the original packaging.</p>
            </Section>

            <Section title="Refunds">
                <p>Once we receive your item, we will inspect it and notify you that we have received your returned item. We will immediately notify you on the status of your refund after inspecting the item.</p>
                <p>If your return is approved, we will initiate a refund to your credit card (or original method of payment). You will receive the credit within a certain amount of days, depending on your card issuer's policies.</p>
            </Section>

            <Section title="Shipping for Returns">
                <p>You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.</p>
            </Section>

            <Section title="Damaged or Defective Items">
                <p>If you received a damaged or defective product, please contact us immediately at returns@heritageoil.com with details and photos of the product and the defect. We will happily replace it at no extra cost to you.</p>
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
