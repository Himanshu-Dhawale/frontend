import React from "react";

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function ActionButton({ children, className, ...props }: ActionButtonProps) {
  return (
    <button
      className={`bg-gradient-primary text-[color:var(--color-on-primary,white)] rounded-md px-6 py-3 font-inter font-medium text-sm border-none shadow-sm transition-opacity hover:opacity-90 active:opacity-100 ${className || ""}`}
      {...props}
    >
      {children}
    </button>
  );
}
