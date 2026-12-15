// Facts for the Kilo case study and the home page's quality section. Every number says where it was counted.
// Kilo's repository is private, so the sources name the place and the date of the count, not a link.
// Recount before changing a number: merged PRs with `gh pr list --state merged --limit 2000`, test files with
// `git ls-tree -r origin/main --name-only | grep -E '\.(test|spec)\.(ts|tsx|js|jsx)$'`, checks in `.github/workflows/ci.yml`.

export const countedOn = '15 December 2026';

export interface Stat {
  value: string;
  label: string;
  source: string;
}

export const stats: Stat[] = [
  {
    value: '682+',
    label: 'changes merged (4 mo)',
    source: 'Kilo PRs on main, 10 Aug–15 Dec 2026.',
  },
  {
    value: '8,000+',
    label: 'automated tests',
    source: 'Across 700 test files on main, 15 Dec 2026.',
  },
  {
    value: '5',
    label: 'mandatory CI gates',
    source: 'GitHub Actions on every change.',
  },
  {
    value: '3',
    label: 'review rounds by default',
    source: 'Then stops for a rethink.',
  },
];

export interface LedgerItem {
  code: string;
  category: string;
  title: string;
  points: string[];
  proofs: string[];
}

/** Pre-launch security, privacy, visual QA, and CI proof verified 15 December 2026. */
export const ledger: LedgerItem[] = [
  {
    code: '01',
    category: 'Data & Privacy',
    title: 'RLS, SQLCipher & device-only keys',
    points: [
      'All 24 public Supabase tables enforce strict Row-Level Security with per-user auth scoping.',
      'Per-account SQLCipher databases, device-only Keychain hardening, and encrypted Apple Health profile fields.',
      'Zero leaked secrets across 2,584 commits; production dependency audit cut from 38 to 3 advisories (0 Critical/High).',
    ],
    proofs: ['24 RLS tables', '0 secrets / 2,584 commits', '38 → 3 advisories'],
  },
  {
    code: '02',
    category: 'Account Deletion',
    title: '34 user tables purged end-to-end',
    points: [
      'Server-side account deletion verified complete across all 34 user-linked tables plus pre-deletion Apple token revocation.',
      'Client-side purge clears local SQLCipher databases, Keychain markers, export caches, and guest-merge keys.',
      'Backed by repeatable PostgreSQL 16 proof scripts so deletion boundaries stay enforced.',
    ],
    proofs: ['34 user tables', 'Apple token revoke', 'PostgreSQL 16 proofs'],
  },
  {
    code: '03',
    category: 'Visual QA Gate',
    title: '112% iOS Simulator proof before ship',
    points: [
      'Every UI change is inspected side-by-side on native iOS Simulator screenshots across PT-BR & EN, dark & light modes, at 112% Dynamic Type.',
      'Independent 3-judge visual audit scored core screens launch-ready: Hoje 9.53/10, Live Workout 9.00/10, and Settings 8.63/10.',
      'Catches unit rounding leaks, light-mode contrast dips, and layout clipping before TestFlight.',
    ],
    proofs: ['Hoje 9.53/10', 'Live Workout 9.00/10', 'Settings 8.63/10'],
  },
  {
    code: '04',
    category: 'Automated CI',
    title: '8,000+ tests & 5 mandatory gates',
    points: [
      '682+ merged changes in 4 months guarded by 8,000+ automated tests across 700 test files.',
      'Different non-author agent reviews every PR (max 3 fix rounds before rethinking the spec).',
      'Repeat bugs become build-failing regression tests alongside bundle-graph and secret scans.',
    ],
    proofs: ['682+ merged PRs', '8,000+ tests · 700 files', '5 CI gates'],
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
