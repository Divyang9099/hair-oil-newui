import { motion } from 'framer-motion';

export default function Privacy() {
    return (
        <PolicyLayout title="Privacy Policy" subtitle="Protecting your personal information">
            <Section title="Information We Collect">
                <p>We collect information you provide directly to us. For example, we collect information when you create an account, make a purchase, participate in any interactive features of the Services, fill out a form, request customer support, or otherwise communicate with us.</p>
                <p>The types of information we may collect include your name, email address, postal address, credit card information, and other contact or identifying information you choose to provide.</p>
            </Section>

            <Section title="How We Use Your Information">
                <p>We use the information we collect to provide, maintain, and improve our services, such as to:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Process transactions and send you related information, including confirmations and invoices.</li>
                    <li>Send you technical notices, updates, security alerts, and support and administrative messages.</li>
                    <li>Respond to your comments, questions, and requests and provide customer service.</li>
                    <li>Communicate with you about products, services, offers, promotions, rewards, and events offered by Heritage Hair Oil and others.</li>
                </ul>
            </Section>

            <Section title="Sharing of Information">
                <p>We may share information about you as follows or as otherwise described in this Privacy Policy:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>With vendors, consultants, and other service providers who need access to such information to carry out work on our behalf.</li>
                    <li>In response to a request for information if we believe disclosure is in accordance with any applicable law, regulation, or legal process.</li>
                </ul>
            </Section>

            <Section title="Security">
                <p>Heritage Hair Oil takes reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction.</p>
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
