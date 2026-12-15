// Facts for the Kilo case study and the home page's quality section. Every number says where it was counted.
// Kilo's repository is private, so the sources name the place and the date of the count, not a link.
// Recount before changing a number: merged PRs with `gh pr list --state merged --limit 2000`, test files with
// `git ls-tree -r origin/main --name-only | grep -E '\.(test|spec)\.(ts|tsx|js|jsx)$'`, checks in `.github/workflows/ci.yml`.

export const countedOn = '14 December 2026';

export interface Stat {
  value: string;
  label: string;
  source: string;
}

export const stats: Stat[] = [
  {
    value: '682',
    label: 'changes merged (4 mo)',
    source: 'Kilo PRs, 10 Aug–14 Dec 2026.',
  },
  {
    value: '8,000+',
    label: 'automated tests',
    source: 'Across 700 test files on main, 14 Dec 2026.',
  },
  {
    value: '5',
    label: 'automatic CI checks',
    source: 'GitHub Actions, every change.',
  },
  {
    value: '3',
    label: 'review rounds by default',
    source: 'Then stops for a rethink.',
  },
];

/** How a change gets in, in order. */
export const gate: string[] = [
  'Different agent reviews every build.',
  '3 fix rounds by default, then stops.',
  '5 automatic CI checks on every change.',
  'I review PT/EN, light/dark screen shots.',
  'Repeat bugs become build-failing tests.',
];

export interface Check {
  name: string;
  does: string;
}

export const checks: Check[] = [
  { name: 'Tests', does: 'Full suite, code map, pinned versions, hidden-text scan.' },
  { name: 'iPhone build', does: 'Exports iPhone bundle; checks imports & startup load.' },
  { name: 'Release scan', does: 'App Store bundle scanned for secrets & source maps.' },
  { name: 'Database proofs', does: 'Real PostgreSQL 16 verifying data rules.' },
  { name: 'Secret scan', does: 'Scans every change for leaked keys & passwords.' },
];

export interface Step {
  id: string;
  label: string;
  title: string;
  body: string;
}

/** One real fix, followed through the gate: pull request #677, merged 21 October 2026 (São Paulo time). */
export const walk: Step[] = [
  {
    id: 'report',
    label: 'Found',
    title: 'Crash on my test iPhone',
    body: 'Build 13 crashed on sign-up reminders at finish. Filed with crash screen.',
  },
  {
    id: 'ticket',
    label: 'Ticket',
    title: 'Pass criteria set',
    body: 'Never crash on sign-up; if saving reminders fails, show error + retry.',
  },
  {
    id: 'build',
    label: 'Built',
    title: 'Root cause fixed',
    body: 'Broad React Native import woke an old iPhone notifications module that throws. Scoped to needed imports.',
  },
  {
    id: 'review',
    label: 'Reviewed',
    title: 'Two independent reviews',
    body: 'Non-author agents checked code standards and ticket fit before CI.',
  },
  {
    id: 'checks',
    label: 'CI green',
    title: 'All checks passed',
    body: '6,426 app tests, type check, and iPhone bundle import graph passed.',
  },
  {
    id: 'guard',
    label: 'Guarded',
    title: 'Blocked from returning',
    body: 'New guard test fails build on that import. Same bug fixed on data export.',
  },
  {
    id: 'me',
    label: 'Approved',
    title: 'Merged & re-tested',
    body: 'Merged 21 Oct. Verified next build with 20 sign-up runs, all reminders on.',
  },
];

export interface Bug {
  title: string;
  when: string;
  before: string;
  after: string;
  cause: string;
  guard: string;
}

export const bugs: Bug[] = [
  {
    title: 'Sign-up crash at reminders',
    when: 'Oct 2026',
    before: 'Crash',
    after: 'Fixed',
    cause:
      'Broad React Native import woke an old notifications module that throws on iPhone. Caught on my test phone.',
    guard: 'Guard test now fails the build if that import returns.',
  },
  {
    title: '10-second search freeze',
    when: 'Oct 2026',
    before: '10 s',
    after: '1 ms',
    cause:
      'A 100,000-digit serving size in an editable food database stalled search for ~10 s.',
    guard:
      'Now ~1 ms, checked on ~33,000 serving texts with speed tests.',
  },
];
