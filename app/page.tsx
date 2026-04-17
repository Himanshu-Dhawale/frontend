import React from "react";
import ActionButton from "./components/ActionButton";
import ComplianceChip from "./components/ComplianceChip";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen bg-surface px-6 py-12">
      {/* Header Area */}
      <header className="mb-12 relative z-10">
        <h1 className="text-display-lg text-on-surface mb-2">Dashboard</h1>
        <p className="text-body-md text-on-surface-variant max-w-sm">
          Overview of current compliance status and critical architectural deviations.
        </p>
      </header>

      {/* Metrics Section */}
      <section className="bg-surface-container-low -mx-4 px-4 py-8 mb-12">
        <h2 className="text-headline-sm text-on-surface mb-6">System Health</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-lowest p-6 flex flex-col">
            <span className="text-label-md text-outline uppercase tracking-wider mb-2">Global Score</span>
            <span className="text-display-lg text-primary tracking-tight">98.4%</span>
          </div>
          <div className="flex flex-col gap-4">
            <div className="bg-surface-container-lowest p-4 flex flex-col justify-center flex-1">
              <span className="text-label-md text-outline uppercase tracking-wider">Critical</span>
              <span className="text-headline-md text-error">3 Alerts</span>
            </div>
            <div className="bg-surface-container-lowest p-4 flex flex-col justify-center flex-1">
              <span className="text-label-md text-outline uppercase tracking-wider">High Risk</span>
              <span className="text-headline-md text-on-surface">12 Alerts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Alerts Section */}
      <section className="flex-1 mb-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-headline-sm text-on-surface">Recent Alerts</h2>
          <Link href="/results" className="text-label-sm text-primary uppercase tracking-wider font-bold">
            View All
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          {[
            { id: "DOC-8923", name: "Q3 Financials", status: "FAIL" as const, time: "2h ago" },
            { id: "DOC-8924", name: "Audit Trail 2025", status: "PASS" as const, time: "5h ago" },
            { id: "DOC-8925", name: "Compliance Report", status: "FAIL" as const, time: "1d ago" },
          ].map((doc) => (
            <Link href={`/document/${doc.id}`} key={doc.id}>
              <div className="bg-surface-container hover:bg-surface-container-highest transition-colors p-4 flex items-center justify-between group">
                <div className="flex flex-col">
                  <span className="text-label-sm text-on-surface-variant uppercase tracking-wider">{doc.id}</span>
                  <span className="text-body-md font-semibold text-on-surface group-hover:text-primary transition-colors">
                    {doc.name}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-label-sm text-outline hidden sm:inline-block">{doc.time}</span>
                  <ComplianceChip status={doc.status} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Floating Action Area */}
      <div className="sticky bottom-6 flex justify-center z-20">
        <Link href="/upload" className="w-full max-w-sm">
          <ActionButton className="w-full shadow-[0_12px_32px_-4px_rgba(40,52,59,0.08)]">
            Initiate New Scan
          </ActionButton>
        </Link>
      </div>
    </div>
  );
}
