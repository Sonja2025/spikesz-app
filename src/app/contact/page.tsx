
import Link from "next/link";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-warm-stone py-20 px-6">
            <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-sm border border-gray-200">
                <Link href="/" className="text-slate-blue font-semibold hover:underline mb-8 inline-block">
                    ← Back to Home
                </Link>

                <h1 className="text-4xl font-bold text-slate-blue mb-6">StackSignal Call</h1>
                <p className="text-lg text-charcoal mb-8">
                    If your HR technology is live but not working in daily operations, we should talk.
                </p>

                <form className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-bold text-charcoal mb-2">Name</label>
                        <input type="text" id="name" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-slate-blue" placeholder="Your Name" />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-bold text-charcoal mb-2">Work Email</label>
                        <input type="email" id="email" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-slate-blue" placeholder="name@company.com" />
                    </div>

                    <div>
                        <label htmlFor="topic" className="block text-sm font-bold text-charcoal mb-2">What feels most broken?</label>
                        <select id="topic" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-slate-blue">
                            <option>Unclear Ownership / Handoffs</option>
                            <option>Programme Stuck (Amber/Red)</option>
                            <option>AI Adoption Issues</option>
                            <option>Other Operational Issue</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-bold text-charcoal mb-2">Outcome needed in 60-90 days</label>
                        <textarea id="message" rows={4} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-slate-blue" placeholder="Briefly describe the desired outcome..."></textarea>
                    </div>

                    <button type="button" className="w-full bg-slate-blue text-white font-bold py-4 rounded hover:bg-opacity-90 transition-opacity">
                        Request Discussion
                    </button>
                </form>

                <p className="mt-6 text-sm text-gray-500 text-center">
                    We will tell you honestly whether we can help — and which engagement fits.
                </p>
            </div>
        </main>
    );
}
