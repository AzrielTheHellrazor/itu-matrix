import React from "react";
import { EVERYONE, departmentStyle } from "@/components/departments";
import { Reveal } from "@/components/motion-effects";
import type { ProjectDetail } from "@/data/materials-data";
import type { SiteCopy } from "@/data/i18n";

/** Project lead and advisor side by side, then the rest of the team with their departments. */
export function ProjectTeam({
  detail,
  labels,
  departments,
}: {
  detail: ProjectDetail;
  labels: SiteCopy["research"]["labels"];
  departments: SiteCopy["team"]["departments"];
}) {
  // People who have left the roster are still credited, without a department.
  const departmentOf = (name: string) =>
    EVERYONE.find((person) => person.name === name)?.department;
  const members = detail.team?.filter((name) => name !== detail.lead) ?? [];
  const leadDepartment = detail.lead ? departmentOf(detail.lead) : undefined;

  if (!detail.lead && !detail.guidance && members.length === 0) return null;

  return (
    <Reveal
      as="section"
      data-testid="project-team"
      className="rounded-xl border border-white/[0.08] bg-surface p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:gap-x-10">
        {detail.lead && (
          <div style={departmentStyle(leadDepartment)}>
            <h2 className="text-sm text-zinc-400">{labels.lead}</h2>
            <p className="mt-1 text-2xl font-semibold leading-tight tracking-[-0.03em] text-zinc-100">
              {detail.lead}
            </p>
            {leadDepartment && (
              <p className="mt-1.5 text-sm text-(--dept)">{departments[leadDepartment]}</p>
            )}
          </div>
        )}
        {detail.guidance && (
          <div>
            <h2 className="text-sm text-zinc-400">{labels.guidance}</h2>
            <p className="mt-1 text-2xl font-semibold leading-tight tracking-[-0.03em] text-zinc-100">
              {detail.guidance}
            </p>
          </div>
        )}
      </div>

      {members.length > 0 && (
        <div className="mt-9">
          <h2 className="mb-3 text-sm text-zinc-400">{labels.team}</h2>
          <ul className="border-t border-white/[0.12] lg:grid lg:grid-cols-2 lg:gap-x-10">
            {members.map((name) => {
              const department = departmentOf(name);
              return (
                <li
                  key={name}
                  style={departmentStyle(department)}
                  className="group relative flex flex-col gap-0.5 border-b border-white/[0.12] py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -mx-3 origin-left scale-x-0 rounded-md bg-[linear-gradient(90deg,color-mix(in_srgb,var(--dept)_30%,transparent),transparent)] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <span className="relative text-lg font-semibold leading-tight tracking-[-0.02em] text-zinc-100 transition-transform duration-300 group-hover:translate-x-1">
                    {name}
                  </span>
                  {department && (
                    <span className="relative text-sm text-(--dept) sm:whitespace-nowrap">
                      {departments[department]}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </Reveal>
  );
}
