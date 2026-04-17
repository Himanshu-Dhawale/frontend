import React from "react";
import Link from "next/link";
import ComplianceChip from "../../components/ComplianceChip";
import ActionButton from "../../components/ActionButton";

// Note: Next.js 15 requires accessing params asynchronously using the `use` hook or async components
// For simplicity in this demo structure, we use the `await` syntax if it's an async component, 
// or since this is a demonstration of UI, we will type it properly.

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function DocumentPage({ params }: PageProps) {
  const { id } = await params;
  
  return (
    <div className="flex flex-col min-h-screen bg-surface px-6 py-12">
      {/* Header Area */}
      <header className="mb-10">
        <div className="flex items-center gap-4 mb-4">
          <Link href="/results" className="text-label-md text-outline hover:text-primary transition-colors">
            ← BACK TO AUDIT TRAIL
          </Link>
        </div>
        <h1 className="text-display-lg text-on-surface mb-2 tracking-tight line-clamp-2">
          {id}
        </h1>
        <div className="flex items-center gap-3">
          <span className="text-body-md text-on-surface-variant font-medium">
            Financial Ledger & Analysis
          </span>
          <ComplianceChip status="FAIL" />
        </div>
      </header>

      {/* Input Field Section (Floating label) */}
      <section className="mb-10 w-full relative">
        <div className="bg-surface-container-low rounded-md transition-colors focus-within:bg-surface-container-lowest focus-within:ring-1 focus-within:ring-primary p-1">
          <div className="relative px-3 pt-4 pb-2">
            <input 
              type="text" 
              id={`notes-${id}`}
              className="peer w-full bg-transparent border-none outline-none text-body-md text-on-surface placeholder-transparent"
              placeholder="Add investigator notes..." 
            />
            <label 
              htmlFor={`notes-${id}`}
              className="absolute left-3 top-2 text-label-md text-outline transition-all peer-placeholder-shown:text-body-md peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-label-md peer-focus:text-primary"
            >
              Investigator Notes
            </label>
          </div>
        </div>
      </section>

      {/* Structured Data Table without dividers */}
      <section className="bg-surface-container -mx-6 px-6 py-8 flex-1">
        <h2 className="text-headline-sm text-on-surface mb-6">Ledger Details</h2>
        
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-1">
              <span className="text-label-sm text-outline-variant font-bold tracking-wider uppercase">Extracted Entity</span>
              <span className="text-body-md text-on-surface font-mono">Quantum Holdings LLC</span>
            </div>
          </div>
          
          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-1">
              <span className="text-label-sm text-outline-variant font-bold tracking-wider uppercase">Source of Funds</span>
              <span className="text-body-md text-on-surface font-mono">Unverified Offshore Account</span>
            </div>
            <ComplianceChip status="FAIL" />
          </div>

          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-1">
              <span className="text-label-sm text-outline-variant font-bold tracking-wider uppercase">Transaction Volume</span>
              <span className="text-body-md text-on-surface font-mono">$4,250,500.00</span>
            </div>
          </div>
          
           <div className="flex justify-between items-start">
            <div className="flex flex-col gap-1">
              <span className="text-label-sm text-outline-variant font-bold tracking-wider uppercase">Analyst Confidence</span>
              <span className="text-body-md text-on-surface font-mono">92.4%</span>
            </div>
            <ComplianceChip status="PASS" />
          </div>
        </div>
      </section>

      {/* Primary Weighted Action Button */}
      <div className="sticky bottom-6 flex justify-center z-20 mt-6 px-4">
        <ActionButton className="w-full shadow-[0_12px_32px_-4px_rgba(40,52,59,0.08)]">
          Submit Override Request
        </ActionButton>
      </div>
    </div>
  );
}
