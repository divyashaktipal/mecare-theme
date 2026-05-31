import React, { useState, useEffect } from "react";
import { cn } from "../utils/cn";

/* ─────────────────────────────────────────────
   Sub-component display names used for slot detection
   ───────────────────────────────────────────── */
const BRAND_NAME = "NavbarBrand";
const NAV_NAME = "NavbarNav";
const END_NAME = "NavbarEnd";

/* ─────────────────────────────────────────────
   Sub-components
   ───────────────────────────────────────────── */
const NavbarBrand: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => (
  <div
    className={cn(
      "flex items-center gap-3 text-lg font-bold text-[var(--it-text-primary,inherit)] no-underline tracking-tight shrink-0",
      className
    )}
    {...props}
  />
);
NavbarBrand.displayName = BRAND_NAME;

const NavbarNav: React.FC<React.HTMLAttributes<HTMLElement>> = ({
  className,
  ...props
}) => (
  <nav
    className={cn(
      "hidden lg:flex items-center justify-center gap-1 flex-1 px-6",
      className
    )}
    {...props}
  />
);
NavbarNav.displayName = NAV_NAME;

const NavbarEnd: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => (
  <div
    className={cn(
      "hidden lg:flex items-center gap-3 justify-end shrink-0",
      className
    )}
    {...props}
  />
);
NavbarEnd.displayName = END_NAME;

/* ─────────────────────────────────────────────
   Brand Icon — consumers can replace with their own SVG/image
   Usage: <Navbar.BrandIcon className="h-8 w-8" />
   For a custom logo, ignore this and put your own element inside <Navbar.Brand>
   ───────────────────────────────────────────── */
const NavbarBrandIcon: React.FC<React.SVGProps<SVGSVGElement>> = ({
  className,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={cn("h-8 w-8", className)}
    aria-hidden="true"
    {...props}
  >
    {/* Default checkmark-circle icon — replace the path below with your own logo path */}
    <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM10.0001 16L7.0001 13L8.4101 11.59L10.0001 13.17L15.5901 7.58002L17.0001 8.99002L10.0001 16Z" />
  </svg>
);
NavbarBrandIcon.displayName = "NavbarBrandIcon";

/* ─────────────────────────────────────────────
   Hamburger / Close Icons
   ───────────────────────────────────────────── */
const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7H20" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 12H20" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 17H20" />
  </svg>
);

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6L18 18M6 18L18 6" />
  </svg>
);

/* ─────────────────────────────────────────────
   Helper: find a child by displayName
   ───────────────────────────────────────────── */
function findSlot(children: React.ReactNode, displayName: string): React.ReactNode {
  return React.Children.toArray(children).find(
    (child) =>
      React.isValidElement(child) &&
      (child.type as { displayName?: string }).displayName === displayName
  ) ?? null;
}

/* ─────────────────────────────────────────────
   Navbar Props
   ───────────────────────────────────────────── */
export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  /** Stick navbar to top of viewport on scroll */
  sticky?: boolean;
  /** Show bottom border */
  bordered?: boolean;
  /** Max width of the inner content row */
  maxWidth?: string;
  /**
   * Content shown inside the mobile slide-down menu.
   * Typically a stack of <NavbarDropdown mobile> items + a CTA button.
   */
  mobileMenu?: React.ReactNode;
  /**
   * Action rendered on the RIGHT side of the mobile header row
   * (beside the hamburger). Keep it small — one button max.
   */
  mobileAction?: React.ReactNode;
}

/* ─────────────────────────────────────────────
   Navbar
   ───────────────────────────────────────────── */
export const Navbar: React.FC<NavbarProps> & {
  BrandIcon: typeof NavbarBrandIcon;
  Brand: typeof NavbarBrand;
  Nav: typeof NavbarNav;
  End: typeof NavbarEnd;
} = ({
  sticky = false,
  bordered = true,
  maxWidth,
  className,
  children,
  style,
  mobileMenu,
  mobileAction,
  ...props
}) => {
    const [mobileOpen, setMobileOpen] = useState(false);

    // Close mobile menu on resize to desktop
    useEffect(() => {
      const onResize = () => {
        if (window.innerWidth >= 1024) setMobileOpen(false);
      };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
      document.body.style.overflow = mobileOpen ? "hidden" : "";
      return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    // Slot detection — order-independent, fragment-safe
    const brandSlot = findSlot(children, BRAND_NAME);
    const navSlot = findSlot(children, NAV_NAME);
    const endSlot = findSlot(children, END_NAME);

    return (
      <header
        className={cn(
          "relative w-full bg-[var(--it-bg-paper,#0c0c0c)] transition-all duration-300",
          sticky && "sticky top-0 backdrop-blur-md",
          bordered && "border-b border-[var(--it-border-default,rgba(255,255,255,0.08))]",
          className
        )}
        style={{
          zIndex: "var(--it-z-sticky, 200)",
          ...(sticky
            ? { backgroundColor: "rgb(var(--it-bg-paper-rgb, 12 12 12) / 0.85)" }
            : {}),
          ...style,
        }}
        {...props}
      >
        {/* ── Inner row ── */}
        <div
          className="mx-auto flex h-16 sm:h-18 md:h-20 w-full items-center px-4 sm:px-6"
          style={maxWidth ? { maxWidth } : undefined}
        >
          {/* Brand — always visible */}
          <div className="flex items-center shrink-0 min-w-0 flex-1 lg:flex-none lg:min-w-[180px]">
            {brandSlot}
          </div>

          {/* Desktop nav — centered */}
          <div className="hidden lg:flex flex-1 items-center justify-center">
            {navSlot}
          </div>

          {/* Right side */}
          <div className="flex items-center justify-end gap-2 shrink-0 lg:min-w-[180px]">
            {/* Mobile: mobileAction + hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              {mobileAction && (
                <div className="flex items-center">{mobileAction}</div>
              )}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="navbar-mobile-menu"
                className="flex items-center justify-center rounded-xl p-2 text-[var(--it-text-primary,inherit)] transition-all duration-200 hover:bg-[var(--it-bg-hover,rgba(255,255,255,0.06))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--it-accent,currentColor)]"
              >
                {mobileOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>

            {/* Desktop: end actions */}
            <div className="hidden lg:flex items-center gap-3">
              {endSlot}
            </div>
          </div>
        </div>

        {/* ── Mobile menu panel ── */}
        <div
          id="navbar-mobile-menu"
          aria-hidden={!mobileOpen}
          className={cn(
            "lg:hidden absolute left-0 top-full w-full overflow-hidden",
            "bg-[var(--it-bg-paper,#0c0c0c)] border-b border-[var(--it-border-default,rgba(255,255,255,0.08))]",
            "transition-all duration-300 ease-in-out",
            mobileOpen
              ? "max-h-[80vh] opacity-100 shadow-[0_24px_48px_rgba(0,0,0,0.4)]"
              : "max-h-0 opacity-0"
          )}
          style={{ zIndex: "var(--it-z-sticky, 200)" }}
        >
          <div className="overflow-y-auto max-h-[80vh] px-4 py-5 sm:px-6">
            {mobileMenu}
          </div>
        </div>
      </header>
    );
  };

Navbar.BrandIcon = NavbarBrandIcon;
Navbar.Brand = NavbarBrand;
Navbar.Nav = NavbarNav;
Navbar.End = NavbarEnd;
Navbar.displayName = "Navbar";