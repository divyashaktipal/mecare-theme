import React, { useState, useRef, useEffect } from "react";
import { cn } from "../utils/cn";

export interface NavDropdownItem {
  title: string;
  description?: string;
  href: string;
  icon?: React.ReactNode;
}

export interface NavbarDropdownProps {
  label: string;
  items: NavDropdownItem[];
  className?: string;
  /** Render as mobile accordion style */
  mobile?: boolean;
}

const ChevronIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
    className={className}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const NavbarDropdown = ({
  label,
  items,
  className,
  mobile = false,
}: NavbarDropdownProps) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click (desktop)
  useEffect(() => {
    if (mobile) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mobile]);

  // Close on Escape
  useEffect(() => {
    if (mobile) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobile]);

  /* ── MOBILE ACCORDION ── */
  if (mobile) {
    return (
      <div className="w-full border-b border-[var(--it-border-default,rgba(255,255,255,0.08))] last:border-b-0">
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between py-3 px-1 text-left text-sm font-medium text-[var(--it-text-primary,inherit)] transition-colors hover:text-[var(--it-accent,currentColor)]"
        >
          <span>{label}</span>
          <ChevronIcon
            className={cn(
              "transition-transform duration-200 shrink-0",
              open && "rotate-180"
            )}
          />
        </button>

        <div
          className={cn(
            "overflow-hidden transition-all duration-300 ease-in-out",
            open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="flex flex-col gap-1 pb-3 pl-2">
            {items.map((item) => (
              <a
                key={item.href + item.title}
                href={item.href}
                className="group flex items-start gap-3 rounded-xl p-3 text-sm transition-all duration-200 hover:bg-[var(--it-bg-hover,rgba(255,255,255,0.05))]"
              >
                {item.icon && (
                  <span className="mt-0.5 shrink-0 text-[var(--it-text-secondary,rgba(255,255,255,0.5))] group-hover:text-[var(--it-accent,currentColor)] transition-colors">
                    {item.icon}
                  </span>
                )}
                <div>
                  <div className="font-medium text-[var(--it-text-primary,inherit)]">
                    {item.title}
                  </div>
                  {item.description && (
                    <div className="mt-0.5 text-xs text-[var(--it-text-secondary,rgba(255,255,255,0.5))]">
                      {item.description}
                    </div>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── DESKTOP DROPDOWN ── */
  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((v) => !v);
          }
        }}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-[var(--it-text-primary,inherit)] transition-all duration-200 hover:bg-[var(--it-bg-hover,rgba(255,255,255,0.05))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--it-accent,currentColor)] focus-visible:ring-offset-1"
      >
        {label}
        <ChevronIcon
          className={cn(
            "transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {/* Dropdown panel */}
      <div
        role="menu"
        className={cn(
          "absolute left-1/2 top-full z-[var(--it-z-dropdown,300)] mt-3 w-72 -translate-x-1/2",
          "rounded-2xl border border-[var(--it-border-default,rgba(255,255,255,0.08))]",
          "bg-[var(--it-bg-popover,var(--it-bg-paper,#0a0a0a))]",
          "p-2 shadow-[0_16px_48px_rgba(0,0,0,0.5)]",
          "transition-all duration-200 ease-out origin-top",
          open
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-2 scale-95 pointer-events-none"
        )}
      >
        {/* Subtle top highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-[var(--it-border-default,rgba(255,255,255,0.12))] to-transparent" />

        <div className="flex flex-col gap-0.5">
          {items.map((item) => (
            <a
              key={item.href + item.title}
              href={item.href}
              role="menuitem"
              className="group flex items-start gap-3 rounded-xl p-3 transition-all duration-150 hover:bg-[var(--it-bg-hover,rgba(255,255,255,0.05))] focus-visible:outline-none focus-visible:bg-[var(--it-bg-hover,rgba(255,255,255,0.05))]"
              onClick={() => setOpen(false)}
            >
              {item.icon && (
                <span className="mt-0.5 shrink-0 text-[var(--it-text-secondary,rgba(255,255,255,0.4))] group-hover:text-[var(--it-accent,currentColor)] transition-colors duration-150">
                  {item.icon}
                </span>
              )}
              <div>
                <div className="text-sm font-medium text-[var(--it-text-primary,inherit)] group-hover:text-[var(--it-accent,currentColor)] transition-colors duration-150">
                  {item.title}
                </div>
                {item.description && (
                  <div className="mt-0.5 text-xs leading-relaxed text-[var(--it-text-secondary,rgba(255,255,255,0.5))]">
                    {item.description}
                  </div>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NavbarDropdown;