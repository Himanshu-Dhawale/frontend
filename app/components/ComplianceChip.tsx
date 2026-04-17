import React from "react";

interface ComplianceChipProps {
  status: "PASS" | "FAIL" | "PENDING";
}

export default function ComplianceChip({ status }: ComplianceChipProps) {
  let bgColor = "surface-container-high";
  let textColor = "on-surface";
  
  if (status === "FAIL") {
    bgColor = "error-container";
    textColor = "on-error-container";
  } else if (status === "PASS") {
    // We don't have green in the explicit design system JSON, but typically it would use a success variant.
    // Let's use a subtle outline or secondary color, or just standard variant for PASS if not strictly error.
    bgColor = "surface-container-low";
    textColor = "primary";
  }

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-label-sm font-bold bg-${bgColor} text-${textColor} uppercase tracking-wider`}
    >
      {status}
    </span>
  );
}
