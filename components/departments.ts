import type { CSSProperties } from "react";
import { TEAM_ROSTER, type Department, type TeamMember } from "@/data/materials-data";

const DEPARTMENT_COLORS: Record<Department, string> = {
  metallurgy: "var(--theme-multifunctional)",
  chemical: "var(--theme-energy)",
  chemistry: "var(--theme-sustainable)",
  management: "var(--accent-amber)",
  control: "var(--theme-aerospace)",
  electronics: "var(--dept-electrical)",
  biology: "var(--dept-biology)",
};

export const DEPARTMENTS = Object.keys(DEPARTMENT_COLORS) as Department[];

export const EVERYONE: TeamMember[] = [
  ...TEAM_ROSTER.board,
  ...TEAM_ROSTER.audit,
  ...TEAM_ROSTER.members,
];

/** Sets `--dept` to the department's color for the element and its children. */
export function departmentStyle(department?: Department) {
  return {
    "--dept": department ? DEPARTMENT_COLORS[department] : "var(--text-secondary)",
  } as CSSProperties;
}
