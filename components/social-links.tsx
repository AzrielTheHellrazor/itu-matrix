import React from "react";
import { INSTAGRAM_URL, LINKEDIN_URL } from "@/data/materials-data";

const ACCOUNTS = [
  {
    id: "linkedin",
    name: "LinkedIn",
    href: LINKEDIN_URL,
    icon: (
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z"
      />
    ),
  },
  {
    id: "instagram",
    name: "Instagram",
    href: INSTAGRAM_URL,
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </g>
    ),
  },
];

/** LinkedIn and Instagram buttons, shared by the contact section and the footer. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {ACCOUNTS.map((account) => (
        <a
          key={account.id}
          href={account.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md border border-white/[0.12] bg-surface px-4 text-sm font-medium text-zinc-200 transition-colors hover:border-accent-purple hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]">
            {account.icon}
          </svg>
          {account.name}
        </a>
      ))}
    </div>
  );
}
