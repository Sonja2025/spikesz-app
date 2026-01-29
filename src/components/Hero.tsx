
import Link from "next/link";

export default function Hero() {
    return (
        <section className="bg-slate-blue text-warm-stone py-20 px-6 md:px-12 lg:px-24">
            <div className="max-w-5xl mx-auto text-center md:text-left">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                    Make HR tech actually run
                    <span className="block text-sage-green mt-2">(without configuration work)</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mb-10">
                    Restore operational clarity and decision velocity. Stop broken handoffs and unclear ownership.
                </p>
                <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
                    <Link href="/contact" className="bg-accent-clay hover:bg-opacity-90 text-white font-bold py-3 px-8 rounded-md transition-all shadow-md">
                        StackSignal Call
                    </Link>
                    <Link href="/war-room" className="border border-warm-stone text-warm-stone hover:bg-warm-stone hover:text-slate-blue font-bold py-3 px-8 rounded-md transition-all">
                        See the Proof
                    </Link>
                </div>
            </div>
        </section>
    );
}
