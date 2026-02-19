import { motion } from 'framer-motion';

export default function Terms() {
    return (
        <PolicyLayout title="Terms of Service" subtitle="Rules and regulations">
            <Section title="1. Acceptance of Terms">
                <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.</p>
            </Section>

            <Section title="2. Intellectual Property">
                <p>The Site and its original content, features, and functionality are owned by Heritage Hair Oil and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.</p>
            </Section>

            <Section title="3. Termination">
                <p>We may terminate your access to the Site, without cause or notice, which may result in the forfeiture and destruction of all information associated with you. All provisions of this Agreement that by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity, and limitations of liability.</p>
            </Section>

            <Section title="4. Governing Law">
                <p>This Agreement (and any further rules, polices, or guidelines incorporated by reference) shall be governed and construed in accordance with the laws of India, without giving effect to any principles of conflicts of law.</p>
            </Section>

            <Section title="5. Changes to This Agreement">
                <p>We reserve the right, at our sole discretion, to modify or replace these Terms of Service by posting the updated terms on the Site. Your continued use of the Site after any such changes constitutes your acceptance of the new Terms of Service.</p>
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
                    <span className="text-heritage-gold font-bold uppercase tracking-[0.3em] text-xs block mb-4">Legal</span>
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
