import type { Meta, StoryObj } from "@storybook/react";
import { Navbar } from "./Navbar";
import NavbarDropdown from "./NavDropdown";
import { Button } from "../button"

/* ─────────────────────────────────────────────
   Example icons — replace with your own icon library
   e.g. import { BarChart2, Users, Briefcase } from "lucide-react"
   ───────────────────────────────────────────── */
const IconChart = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);
const IconGrid = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
  </svg>
);
const IconStar = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
const IconUsers = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const IconBriefcase = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);
const IconReport = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
  </svg>
);

/* ─────────────────────────────────────────────
   Meta
   ───────────────────────────────────────────── */
const meta: Meta<typeof Navbar> = {
  title: "Components/Navbar",
  component: Navbar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    sticky: { control: "boolean" },
    bordered: { control: "boolean" },
    maxWidth: { control: "text" },
  },
  args: {
    bordered: true,
    sticky: false,
  },
};

export default meta;
type Story = StoryObj<typeof Navbar>;

/* ─────────────────────────────────────────────
   Default story
   ───────────────────────────────────────────── */
export const Default: Story = {
  args: {
    /* ── Mobile action (shown right of hamburger on small screens) ── */
    mobileAction: (
      <Button variant="primary" size="sm">
        Join Now
      </Button>
    ),

    /* ── Mobile menu content (slide-down panel) ── */
    mobileMenu: (
      <div className="flex flex-col gap-4">
        <nav className="flex flex-col">
          <NavbarDropdown
            mobile
            label="For Creators"
            items={[
              { title: "Campaign Dashboard", description: "Manage all creator campaigns", href: "#dashboard", icon: <IconGrid /> },
              { title: "Analytics", description: "Track growth and engagement", href: "#analytics", icon: <IconChart /> },
              { title: "Brand Deals", description: "Discover sponsorship opportunities", href: "#deals", icon: <IconStar /> },
            ]}
          />
          <NavbarDropdown
            mobile
            label="For Business"
            items={[
              { title: "Find Creators", description: "Search influencers by niche", href: "#find-creators", icon: <IconUsers /> },
              { title: "Campaign Management", description: "Launch and monitor campaigns", href: "#campaigns", icon: <IconBriefcase /> },
            ]}
          />
          <NavbarDropdown
            mobile
            label="For Agency"
            items={[
              { title: "Team Workspace", description: "Manage multiple clients", href: "#workspace", icon: <IconUsers /> },
              { title: "Advanced Reporting", description: "Export detailed campaign reports", href: "#reports", icon: <IconReport /> },
            ]}
          />
        </nav>

        <div className="border-t border-[var(--it-border-default,rgba(255,255,255,0.08))] pt-4">
          <Button variant="ghost" size="sm" className="w-full">
            Download Now
          </Button>
        </div>
      </div>
    ),

    /* ── Desktop layout via compound components ── */
    children: (
      <>
        {/* Brand */}
        <Navbar.Brand>
          <a href="/" className="flex items-center gap-3 no-underline text-inherit">
            <Navbar.BrandIcon className="h-9 w-9 shrink-0" />
            <span className="hidden sm:block text-lg font-bold tracking-tight">
              Virally
            </span>
          </a>
        </Navbar.Brand>

        {/* Desktop Nav */}
        <Navbar.Nav>
          <NavbarDropdown
            label="For Creators"
            items={[
              { title: "Campaign Dashboard", description: "Manage all creator campaigns", href: "#dashboard", icon: <IconGrid /> },
              { title: "Analytics", description: "Track growth and engagement", href: "#analytics", icon: <IconChart /> },
              { title: "Brand Deals", description: "Discover sponsorship opportunities", href: "#deals", icon: <IconStar /> },
            ]}
          />
          <NavbarDropdown
            label="For Business"
            items={[
              { title: "Find Creators", description: "Search influencers by niche", href: "#find-creators", icon: <IconUsers /> },
              { title: "Campaign Management", description: "Launch and monitor campaigns", href: "#campaigns", icon: <IconBriefcase /> },
            ]}
          />
          <NavbarDropdown
            label="For Agency"
            items={[
              { title: "Team Workspace", description: "Manage multiple clients", href: "#workspace", icon: <IconUsers /> },
              { title: "Advanced Reporting", description: "Export detailed campaign reports", href: "#reports", icon: <IconReport /> },
            ]}
          />
        </Navbar.Nav>

        {/* Desktop Actions */}
        <Navbar.End>
          <Button variant="ghost" size="sm">Download Now</Button>
          <Button variant="primary" size="sm">Join Now</Button>
        </Navbar.End>
      </>
    ),
  },
};

/* ─────────────────────────────────────────────
   Sticky variant
   ───────────────────────────────────────────── */
export const Sticky: Story = {
  args: {
    ...Default.args,
    sticky: true,
  },
  parameters: {
    docs: { description: { story: "Sticks to top with backdrop blur on scroll." } },
  },
};

/* ─────────────────────────────────────────────
   No border
   ───────────────────────────────────────────── */
export const NoBorder: Story = {
  args: {
    ...Default.args,
    bordered: false,
  },
};

/* ─────────────────────────────────────────────
   Max-width constrained
   ───────────────────────────────────────────── */
export const MaxWidth: Story = {
  args: {
    ...Default.args,
    maxWidth: "1280px",
  },
};