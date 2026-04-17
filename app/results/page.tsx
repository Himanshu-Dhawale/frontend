import React from "react";
import Link from "next/link";
import ComplianceChip from "../components/ComplianceChip";

const checkData = [
  { time: "09:41 AM", id: "CHK-001", description: "Identity Verification", status: "PASS" as const },
  { time: "09:45 AM", id: "CHK-002", description: "AML Sanctions Screening", status: "PASS" as const },
  { time: "09:50 AM", id: "CHK-003", description: "Source of Funds Analysis", status: "FAIL" as const },
  { time: "10:15 AM", id: "CHK-004", description: "Entity Structure Validation", status: "PENDING" as const },
  { time: "11:00 AM", id: "CHK-005", description: "Final Director Review", status: "PENDING" as const },
];

export default function ResultsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-surface px-0 py-12 pb-24">
      {/* Header Area */}
      <header className="mb-10 px-6">
        <div className="flex items-center gap-4 mb-4">
          <Link href="/" className="text-label-md text-outline hover:text-primary transition-colors">
            ← BACK
          </Link>
        </div>
        <h1 className="text-display-lg text-on-surface mb-2 tracking-tight">Audit Trail</h1>
        <p className="text-body-md text-on-surface-variant max-w-sm">
          Chronological ledger of compliance checks for the current scanning period.
        </p>
      </header>

      {/* Screen Results List - The "Audit Trail" */}
      <section className="relative flex flex-col w-full">
        {/* The Vertical Audit Trail Line */}
        <div className="absolute left-[38px] sm:left-[54px] top-4 bottom-12 w-[1px] bg-outline-variant opacity-20 hidden xs:block"></div>

        {checkData.map((check, index) => {
          // Zebra-stripe logic based on Sovereign Architect rules
          const isAlternate = index % 2 === 1;
          const bgColor = isAlternate ? "bg-surface-container-low" : "bg-surface";

          return (
            <div key={check.id} className={`relative flex items-start gap-4 sm:gap-6 px-6 py-6 ${bgColor}`}>
              {/* Node connecting to the vertical line */}
              <div className="relative z-10 flex flex-col items-center justify-start pt-1">
                <div className="w-2.5 h-2.5 rounded-full bg-surface-container-highest border-2 border-surface shadow-[0_4px_12px_rgba(40,52,59,0.08)]"></div>
              </div>

              <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-label-sm text-outline tracking-wider uppercase mb-1">
                    {check.time} • {check.id}
                  </span>
                  <span className="text-body-md font-medium text-on-surface">
                    {check.description}
                  </span>
                </div>
                <div>
                  <ComplianceChip status={check.status} />
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
