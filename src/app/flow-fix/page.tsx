
import Link from "next/link";

export default function FlowFixPage() {
    return (
        <main className="min-h-screen bg-warm-stone">
            <section className="bg-slate-blue text-warm-stone py-16 px-6">
                <div className="max-w-4xl mx-auto">
                    <Link href="/" className="text-sage-green font-semibold hover:underline mb-8 inline-block">
                        ← Back to Home
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">HR AI Adoption Fix</h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-3xl">
                        Make AI usable in day-to-day HR operations beyond pilots and demos.
                    </p>
                </div>
            </section>

            <section className="py-16 px-6">
                <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-sm border border-gray-200">
                    <h2 className="text-2xl font-bold text-slate-blue mb-6">The AI Reality Gap</h2>
                    <ul className="list-disc list-inside space-y-3 text-lg text-gray-700 mb-10">
                        <li>AI tools are live but nothing changed operationally.</li>
                        <li>Bots are empty or confidently wrong.</li>
                        <li>Permissions, knowledge, and workflows block value.</li>
                        <li>Adoption is discussed but not measurable.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-slate-blue mb-6">Outcomes (3-4 Weeks)</h2>
                    <div className="grid md:grid-cols-2 gap-8 mb-10">
                        <div className="bg-gray-50 p-6 rounded">
                            <h3 className="font-bold text-charcoal mb-2">Real Use Cases</h3>
                            <p className="text-gray-600">Two to three AI use cases that work end-to-end in reality.</p>
                        </div>
                        <div className="bg-gray-50 p-6 rounded">
                            <h3 className="font-bold text-charcoal mb-2">Knowledge Ownership</h3>
                            <p className="text-gray-600">Clear ownership for knowledge base access and maintenance.</p>
                        </div>
                        <div className="bg-gray-50 p-6 rounded">
                            <h3 className="font-bold text-charcoal mb-2">Adoption Metrics</h3>
                            <p className="text-gray-600">Metrics tied to actual ticket reduction and cycle time.</p>
                        </div>
                    </div>

                    <div className="text-center">
                        <Link href="/contact" className="inline-block bg-accent-clay text-white font-bold py-3 px-8 rounded hover:bg-opacity-90 transition-all shadow-md">
                            Fix AI Adoption
                        </Link>
                        <p className="mt-4 text-gray-500">No model hype. Just operational readiness.</p>
                    </div>
                </div>
            </section>
        </main>
    );
}
