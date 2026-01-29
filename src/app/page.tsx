
import Link from "next/link";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import ClarityTable from "@/components/ClarityTable";
import StackSignalScan from "@/components/StackSignalScan";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />

      {/* StackSignal Scan - Diagnostic Tool */}
      <section className="py-12 px-6 bg-slate-blue/5 -mt-10 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-blue">Not sure where to start?</h2>
            <p className="text-gray-600">Take the 10-second diagnostic.</p>
          </div>
          <StackSignalScan />
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-charcoal mb-6">The Problem: Broken Handoffs & Unclear Ownership</h2>
          <p className="text-xl text-gray-700 mb-4">
            We work with organisations where SAP HCM, SuccessFactors, and related tools exist — yet daily HR work still runs through <span className="font-semibold text-slate-blue">tickets, inboxes, spreadsheets, and manual workarounds</span>.
          </p>
          <p className="text-lg text-gray-600">
            We operate at the operational layer: fixing ownership, workflows, and decision-making. No system configuration. No excuses.
          </p>
        </div>
      </section>

      {/* Service Tiers */}
      <section className="py-20 px-6 bg-warm-stone">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <ServiceCard
            title="HR Tech Operational Health Check"
            purpose="Create operational clarity and a realistic plan to reduce manual HR work."
            bestFit={[
              "HRIS is live but HR work still runs through tickets",
              "Approvals and handoffs regularly break",
              "No one can clearly answer 'who owns what'"
            ]}
            outcomes={[
              "Clear overview of owner gaps",
              "Deep dive into 3 critical workflows",
              "90-day roadmap"
            ]}
            ctaText="StackSignal Call"
            ctaLink="/contact"
          />
          <ServiceCard
            title="HR IT Programme Reset Sprint"
            purpose="Get a stuck HR IT programme back to executable delivery."
            bestFit={[
              "Programme status is amber or red",
              "Vendors blame each other",
              "Delivery plans are untrusted"
            ]}
            outcomes={[
              "Re-baselined scope",
              "Vendor-ready backlog",
              "30/60/90 day execution plan"
            ]}
            ctaText="Reset the Programme"
            ctaLink="/war-room"
          />
          <ServiceCard
            title="HR AI Adoption Fix"
            purpose="Make AI usable in day-to-day HR operations beyond pilots."
            bestFit={[
              "AI tools live but operationally unchanged",
              "Bots are empty or confidently wrong",
              "Adoption not measurable"
            ]}
            outcomes={[
              "2-3 end-to-end working AI use cases",
              "Clear knowledge ownership",
              "Adoption metrics"
            ]}
            ctaText="Fix AI"
            ctaLink="/flow-fix"
          />
        </div>
      </section>

      {/* Clarity Table */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-charcoal mb-12">Scope Boundaries</h2>
          <ClarityTable />
        </div>
      </section>

      {/* Proof */}
      <section className="py-16 px-6 bg-slate-blue text-warm-stone text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Proof by Day 3</h2>
          <p className="text-xl text-gray-300 mb-8">
            We don't do month-long discoveries. You will see value and clarity within the first 72 hours of engagement.
            <span className="block mt-4 text-white font-semibold">That is our Decision Velocity guarantee.</span>
          </p>
          <Link href="/contact" className="inline-block bg-accent-clay hover:bg-opacity-90 text-white font-bold py-3 px-10 rounded-md transition-all">
            Start Decision Velocity
          </Link>
        </div>
      </section>
    </main>
  );
}
