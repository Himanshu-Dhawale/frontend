import React from "react";
import type { Metadata } from "next";
import UploadZone from "../components/Uploadzone";
import ScreeningParams from "../components/ScreeningParams";

export const metadata: Metadata = {
  title: "Upload & Scan | Automated Compliance Screener",
  description:
    "Initiate a sovereign-grade compliance audit by uploading financial datasets. Our architect engine maps against global regulatory frameworks in real-time.",
};

export default function UploadPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[color:var(--color-surface)]">
      {/* Top App Bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[color:var(--color-outline-variant)]/15 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <span
            className="material-symbols-outlined text-[color:var(--color-primary)]"
            aria-hidden="true"
          >
            cloud_upload
          </span>
          <h1 className="text-lg font-black text-[color:var(--color-on-surface)] tracking-tight">
            Upload &amp; Scan
          </h1>
        </div>
        {/* System Status Pill */}
        <div className="flex items-center gap-2 px-3 py-1 bg-[color:var(--color-surface-container-low)] rounded-full">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-semibold text-[color:var(--color-on-surface-variant)] tracking-wide uppercase">
            System Status: Healthy
          </span>
        </div>
      </header>

      {/* Main Canvas */}
      <main className="flex-1 px-6 py-10 max-w-7xl mx-auto w-full">
        {/* Page Header */}
        <div className="mb-10">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[color:var(--color-primary)] mb-2">
            Compliance Engine
          </p>
          <h2 className="text-display-lg text-[color:var(--color-on-surface)] mb-3">
            Upload &amp; Scan
          </h2>
          <p className="text-[color:var(--color-outline)] max-w-2xl leading-relaxed text-sm">
            Initiate a sovereign-grade compliance audit by uploading financial datasets. Our architect
            engine will map against global regulatory frameworks in real-time.
          </p>
        </div>

        {/* Bento Grid: Upload left, Config right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Upload Zone — 8 cols */}
          <div className="lg:col-span-8">
            <UploadZone />
          </div>

          {/* Screening Parameters — 4 cols, sticky */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <ScreeningParams />
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-10 px-6 bg-[color:var(--color-surface)] border-t border-[color:var(--color-outline-variant)]/5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="space-y-2">
            <h6 className="text-xs font-black uppercase tracking-widest text-[color:var(--color-on-surface)]">
              Sovereign Ecosystem
            </h6>
            <div className="flex gap-4 text-[10px] text-[color:var(--color-outline)] font-medium">
              {["Data Sovereignty", "Regulatory Roadmap", "API Documentation"].map((link) => (
                <a key={link} href="#" className="hover:text-[color:var(--color-primary)] transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-[color:var(--color-outline)] uppercase tracking-tighter">
              Instance: SV-FIN-ORD-4209
            </p>
            <p className="text-[10px] text-[color:var(--color-outline)] uppercase tracking-tighter">
              Latency: 14ms
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
