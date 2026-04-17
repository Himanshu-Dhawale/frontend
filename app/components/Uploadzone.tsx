"use client";

import React, { useCallback, useState } from "react";

interface QueuedFile {
  id: string;
  name: string;
  size: string;
  icon: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileIcon(name: string): string {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "pdf") return "picture_as_pdf";
  if (ext === "csv") return "table_chart";
  if (ext === "zip") return "folder_zip";
  if (ext === "json") return "data_object";
  return "description";
}

export default function UploadZone() {
  const [isDragging, setIsDragging] = useState(false);
  const [queue, setQueue] = useState<QueuedFile[]>([
    { id: "f1", name: "Q3_Sovereign_Ledger.csv", size: "124.8 MB", icon: "table_chart" },
    { id: "f2", name: "Compliance_Certificates_2024.zip", size: "287.7 MB", icon: "folder_zip" },
  ]);

  const addFiles = useCallback((files: FileList | null) => {
    if (!files) return;
    const newFiles: QueuedFile[] = Array.from(files).map((f) => ({
      id: crypto.randomUUID(),
      name: f.name,
      size: formatBytes(f.size),
      icon: fileIcon(f.name),
    }));
    setQueue((prev) => [...prev, ...newFiles]);
  }, []);

  const removeFile = (id: string) => setQueue((prev) => prev.filter((f) => f.id !== id));

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      addFiles(e.dataTransfer.files);
    },
    [addFiles]
  );

  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      <div className="relative group">
        {/* Ambient glow */}
        <div
          className={`absolute -inset-0.5 bg-gradient-to-br from-[color:var(--color-primary)]/20 to-transparent blur transition-opacity duration-500 ${
            isDragging ? "opacity-60" : "opacity-20 group-hover:opacity-40"
          }`}
        />

        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`relative bg-[color:var(--color-surface-container-lowest)] border-2 border-dashed rounded-xl p-16 flex flex-col items-center justify-center text-center transition-all duration-300 ${
            isDragging
              ? "border-[color:var(--color-primary)]/60 bg-[color:var(--color-surface-container-high)]/40"
              : "border-[color:var(--color-outline-variant)]/30 hover:border-[color:var(--color-primary)]/40"
          }`}
        >
          <div className="w-20 h-20 rounded-full bg-[color:var(--color-surface-container-low)] flex items-center justify-center mb-6">
            <span
              className="material-symbols-outlined text-[color:var(--color-primary)]"
              style={{ fontSize: "2.5rem" }}
            >
              cloud_upload
            </span>
          </div>
          <h3 className="text-headline-sm text-[color:var(--color-on-surface)] mb-2">
            Drag and drop repository
          </h3>
          <p className="text-[color:var(--color-outline)] mb-8 max-w-sm text-sm leading-relaxed">
            Support for structured CSV, high-fidelity PDFs, encrypted JSON clusters, and ZIP archives.
          </p>
          <label className="bg-gradient-primary text-white px-8 py-3 rounded-md font-semibold text-sm cursor-pointer transition-opacity hover:opacity-90 active:scale-[0.98] shadow-sm">
            Browse Local Files
            <input
              type="file"
              multiple
              className="sr-only"
              onChange={(e) => addFiles(e.target.files)}
            />
          </label>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs font-medium text-[color:var(--color-outline)]">
            {["Max 2GB", "Folders Supported", "E2EE Encryption"].map((cap) => (
              <span key={cap} className="flex items-center gap-1">
                <span className="material-symbols-outlined text-base leading-none">check_circle</span>
                {cap}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Queue Manifest */}
      {queue.length > 0 && (
        <div className="bg-[color:var(--color-surface-container-low)] rounded-xl p-6">
          <div className="flex justify-between items-center mb-6 px-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[color:var(--color-on-surface)]">
              Queue Manifest ({queue.length})
            </h4>
            <span className="text-xs font-medium text-[color:var(--color-outline)]">
              {queue.length} file{queue.length !== 1 ? "s" : ""} staged
            </span>
          </div>
          <div className="space-y-3">
            {queue.map((file) => (
              <div
                key={file.id}
                className="bg-[color:var(--color-surface-container-lowest)] p-4 rounded-lg flex items-center justify-between group transition-all hover:translate-x-0.5"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-[color:var(--color-primary)]/5 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[color:var(--color-primary)] text-xl">
                      {file.icon}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[color:var(--color-on-surface)] truncate max-w-[280px]">
                      {file.name}
                    </p>
                    <p className="text-[10px] text-[color:var(--color-outline)] uppercase tracking-tight mt-0.5">
                      {file.size} • Ready
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeFile(file.id)}
                  className="opacity-0 group-hover:opacity-100 material-symbols-outlined text-[color:var(--color-error)] hover:bg-[color:var(--color-error)]/10 p-1 rounded transition-all text-xl"
                  aria-label={`Remove ${file.name}`}
                >
                  close
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}