import React from "react";
import { Trophy } from "lucide-react";
import type { ProjectAwardCopy } from "@/data/materials-data";

/** Golden award and funding note; `below` places it as a separate card under a project card. */
export function ProjectAward({
  award,
  below = false,
}: {
  award: ProjectAwardCopy;
  below?: boolean;
}) {
  return (
    <div className={below ? "mt-4 lg:absolute lg:inset-x-0 lg:top-full" : "mt-6 max-w-xl"}>
      <div
        data-testid="project-award"
        className="award-glow flex items-start gap-3 rounded-xl border p-4"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(145deg,#FDE68A,#F59E0B)] text-[#451A03] shadow-[0_0_16px_rgba(251,191,36,0.6)]">
          <Trophy aria-hidden="true" className="h-5 w-5" />
        </span>
        <div className="text-sm leading-snug">
          <p className="text-base font-bold text-zinc-100">{award.name}</p>
          <p className="mt-0.5 text-zinc-300">{award.event}</p>
          <p className="mt-1.5 text-xs font-semibold text-zinc-100">{award.funding}</p>
        </div>
      </div>
    </div>
  );
}
