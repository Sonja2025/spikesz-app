
import Link from "next/link";

interface ServiceCardProps {
    title: string;
    purpose: string;
    bestFit: string[];
    outcomes: string[];
    ctaText: string;
    ctaLink: string;
}

export default function ServiceCard({
    title,
    purpose,
    bestFit,
    outcomes,
    ctaText,
    ctaLink,
}: ServiceCardProps) {
    return (
        <div className="bg-warm-stone border border-gray-300 rounded-lg p-8 flex flex-col h-full hover:shadow-lg transition-shadow">
            <h3 className="text-2xl font-bold text-slate-blue mb-4">{title}</h3>

            <div className="mb-6">
                <p className="font-semibold text-charcoal mb-1">Purpose</p>
                <p className="text-gray-700">{purpose}</p>
            </div>

            <div className="mb-6">
                <p className="font-semibold text-charcoal mb-2">Best fit when</p>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {bestFit.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </div>

            <div className="flex-grow mb-8">
                <p className="font-semibold text-charcoal mb-2">Outcomes</p>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {outcomes.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </div>

            <Link href={ctaLink} className="block w-full text-center border-2 border-slate-blue text-slate-blue hover:bg-slate-blue hover:text-white font-bold py-2 px-4 rounded transition-colors">
                {ctaText}
            </Link>
        </div>
    );
}
