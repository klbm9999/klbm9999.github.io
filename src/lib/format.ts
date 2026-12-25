import { profile } from '../data/profile';

/** Joins items as "a, b and c". */
export function joinWithAnd(items: readonly string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;
}

/** "Hyderabad, India · open to remote or relocation · looking for ... roles, especially on ...." */
export function availabilityLine(): string {
  const roles = joinWithAnd(profile.targetRoles);
  return `${profile.location} · ${profile.availability} · looking for ${roles} roles, especially on ${profile.focus}.`;
}

/** "Granular AI · 2022 - 2026 · CTO 2025-2026, ..., ML engineer 2022-2023" ("Present" and "since" while ongoing) */
export function employmentLine(): string {
  type Span = { start: number; end?: number };
  // Widened from the literal profile type so an ongoing role or employer (no end) still type-checks.
  const { name, start, end, roles }: Span & { name: string; roles: readonly (Span & { title: string })[] } =
    profile.employer;
  const roleText = roles
    .map((role) => (role.end ? `${role.title} ${role.start}-${role.end}` : `${role.title} since ${role.start}`))
    .join(', ');
  return `${name} · ${start} - ${end ?? 'Present'} · ${roleText}`;
}
