"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const POLICIES = [
  { id: "aml", label: "Anti-Money Laundering", sub: "FATF 40 Recommendations", defaultChecked: true },
  { id: "kyc", label: "KYC Verification", sub: "Global ID Integrity Standards", defaultChecked: true },
  { id: "inv", label: "Invoicing Standards", sub: "VAT & Tax Nexus Accuracy", defaultChecked: false },
  { id: "sox", label: "SOX Compliance", sub: "Section 302 & 404 Controls", defaultChecked: false },
];

export default function ScreeningParams() {
  const router = useRouter();
  const [checked, setChecked] = useState<Record<string, boolean>>(
    Object.fromEntries(POLICIES.map((p) => [p.id, p.defaultChecked]))
  );
  const [scanning, setScanning] = useState(false);

  const togglePolicy = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  const activeCount = Object.values(checked).filter(Boolean).length;

  const handleScan = () => {
    setScanning(true);
    // Simulate kick-off then navigate to results
    setTimeout(() => router.push("/results"), 1800);
  };

  return (
    <div className="bg-[color:var(--color-surface-container-lowest)] rounded-xl p-8 shadow-[0_12px_32px_-4px_rgba(40,52,59,0.08)]">
      <h4 className="text-xs font-bold uppercase tracking-widest text-[color:var(--color-on-surface)] mb-6">
        Screening Parameters
      </h4>

      {/* Policy Selector */}
      <div className="space-y-4 mb-8">
        <p className="text-xs font-semibold text-[color:var(--color-outline)] mb-3">
          Select Active Policies
        </p>
        <div className="space-y-3">
          {POLICIES.map((policy) => (
            <label key={policy.id} className="block cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={checked[policy.id]}
                onChange={() => togglePolicy(policy.id)}
              />
              <div className="p-4 rounded-lg border-2 border-transparent bg-[color:var(--color-surface-container-low)] peer-checked:bg-[color:var(--color-primary)]/5 peer-checked:border-[color:var(--color-primary)]/30 transition-all flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[color:var(--color-on-surface)]">
                    {policy.label}
                  </p>
                  <p className="text-[10px] text-[color:var(--color-outline)] mt-0.5">
                    {policy.sub}
                  </p>
                </div>
                <span
                  className={`material-symbols-outlined text-[color:var(--color-primary)] text-xl transition-all duration-200 ${
                    checked[policy.id] ? "scale-100 opacity-100" : "scale-0 opacity-0"
                  }`}
                >
                  check_circle
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Depth Indicator */}
      <div className="p-4 bg-[color:var(--color-surface-container-high)] rounded-lg mb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="material-symbols-outlined text-[color:var(--color-primary)] text-base">
            security
          </span>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[color:var(--color-on-surface)]">
            Analysis Depth
          </p>
        </div>
        <div className="w-full bg-[color:var(--color-surface-container-highest)] h-1 rounded-full overflow-hidden">
          <div
            className="h-full bg-[color:var(--color-primary)] transition-all duration-500"
            style={{ width: `${(activeCount / POLICIES.length) * 100}%` }}
          />
        </div>
        <p className="text-[10px] mt-2 text-[color:var(--color-outline)]">
          {activeCount === 0
            ? "No policies selected"
            : activeCount === POLICIES.length
            ? "Full Sovereign Scan (Max Depth)"
            : `Standard Deep Scan — ${activeCount} of ${POLICIES.length} policies`}
        </p>
      </div>

      {/* CTA */}
      <button
        id="start-screening-btn"
        onClick={handleScan}
        disabled={activeCount === 0 || scanning}
        className="w-full bg-gradient-primary text-white py-4 rounded-md font-bold text-base shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
      >
        <span className="material-symbols-outlined">
          {scanning ? "sync" : "rocket_launch"}
        </span>
        {scanning ? "Initiating Scan…" : "Start Screening"}
      </button>

      <p className="text-center text-[10px] text-[color:var(--color-outline)] mt-6 italic leading-relaxed">
        By proceeding, you agree to the Sovereign Finance Data Privacy Agreement and Audit Protocols.
      </p>

      {/* Audit Performance */}
      <div className="mt-8 p-5 bg-[color:var(--color-surface-container-low)]/60 rounded-xl border border-[color:var(--color-outline-variant)]/10">
        <h5 className="text-xs font-bold text-[color:var(--color-on-surface)] mb-1">
          Audit Performance
        </h5>
        <p className="text-[10px] text-[color:var(--color-outline)] leading-snug mb-4">
          Estimated analysis time is ~14 minutes using Sovereign Quantum Compute clusters.
        </p>
        <div className="flex -space-x-2">
          {["JD", "AS", "+4"].map((label) => (
            <div
              key={label}
              className="w-6 h-6 rounded-full border-2 border-[color:var(--color-surface)] bg-[color:var(--color-surface-container-highest)] flex items-center justify-center text-[8px] font-bold text-[color:var(--color-on-surface)]"
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
