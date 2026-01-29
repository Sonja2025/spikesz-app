
import Link from "next/link";

export default function WarRoomPage() {
    return (
        <main className="min-h-screen bg-warm-stone">
            <section className="bg-slate-blue text-warm-stone py-16 px-6">
                <div className="max-w-4xl mx-auto">
                    <Link href="/" className="text-sage-green font-semibold hover:underline mb-8 inline-block">
                        ← Back to Home
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">HR IT Programme Reset Sprint</h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-3xl">
                        Get a stuck HR IT programme back to executable delivery in 10 working days.
                    </p>
                </div>
            </section>

            <section className="py-16 px-6">
                <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-sm border border-gray-200">
                    <h2 className="text-2xl font-bold text-slate-blue mb-6">Why programmes get stuck</h2>
                    <ul className="list-disc list-inside space-y-3 text-lg text-gray-700 mb-10">
                        <li>Programme status is permanently Amber or Red.</li>
                        <li>Vendors blame each other and scope keeps drifting.</li>
                        <li>Steering committees repeat the same conversations.</li>
                        <li>Delivery plans exist but are no longer trusted.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-slate-blue mb-6">What you get (The Reset)</h2>
                    <div className="grid md:grid-cols-2 gap-8 mb-10">
                        <div className="bg-gray-50 p-6 rounded">
                            <h3 className="font-bold text-charcoal mb-2">Re-baselined Scope</h3>
                            <p className="text-gray-600">A prioritized, buildable backlog that vendors can actually execute against.</p>
                        </div>
                        <div className="bg-gray-50 p-6 rounded">
                            <h3 className="font-bold text-charcoal mb-2">Decision Rights</h3>
                            <p className="text-gray-600">Clear escalation paths so decisions close instead of looping.</p>
                        </div>
                        <div className="bg-gray-50 p-6 rounded">
                            <h3 className="font-bold text-charcoal mb-2">Execution Plan</h3>
                            <p className="text-gray-600">A consolidated 30/60/90 day plan with strict cadence.</p>
                        </div>
                    </div>

                    <div className="text-center">
                        <Link href="/contact" className="inline-block bg-accent-clay text-white font-bold py-3 px-8 rounded hover:bg-opacity-90 transition-all shadow-md">
                            Start the Reset
                        </Link>
                        <p className="mt-4 text-gray-500">This is a reset — not a reimplementation.</p>
                    </div>
                </div>
            </section>
        </main>
    );
}
