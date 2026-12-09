// Facts for the Kilo case study and the home page's quality section. Every number says where it was counted.
// Kilo's repository is private, so the sources name the place and the date of the count, not a link.
// Recount before changing a number: merged PRs with `gh pr list --state merged --limit 2000`, test files with
// `git ls-tree -r origin/main --name-only | grep -E '\.(test|spec)\.(ts|tsx|js|jsx)$'`, checks in `.github/workflows/ci.yml`.

export const countedOn = '9 December 2026';

export interface Stat {
  value: string;
  label: string;
  source: string;
}

export const stats: Stat[] = [
  {
    value: '651',
    label: 'changes merged in 4 months',
    source: 'Merged pull requests on Kilo’s GitHub, 10 August to 9 December 2026.',
  },
  {
    value: '679',
    label: 'test files',
    source: 'Test files on Kilo’s main branch, counted on 9 December 2026.',
  },
  {
    value: '5',
    label: 'automatic checks on every change',
    source: 'The five jobs in Kilo’s CI workflow on GitHub Actions.',
  },
  {
    value: '3',
    label: 'review rounds, then it comes back to me',
    source: 'The review rule in Kilo’s instructions for its coding agents.',
  },
];

/** How a change gets in, in order. */
export const gate: string[] = [
  'Today every change is reviewed by a different agent than the one that built it.',
  'Three rounds of fixes at most. After that, it comes back to me.',
  'Five automatic checks have to pass. One is the full test suite, another scans for leaked passwords and keys.',
  'Screen changes come with simulator screenshots in Portuguese and English, light and dark mode. I look at those myself.',
  'When a mistake shows up twice, it becomes a test. Some checks count old problems and only let that number go down.',
];

export interface Check {
  name: string;
  does: string;
}

export const checks: Check[] = [
  { name: 'Tests', does: 'Runs the full test suite, then checks the map of the code, that outside tools are pinned to exact versions and that no agent instruction hides text.' },
  { name: 'iPhone build', does: 'Builds the iPhone bundle, checks which code it pulls in and how much of it runs before the home screen opens.' },
  { name: 'Release scan', does: 'Builds the release bundle the way the App Store gets it and scans it for secrets and source maps.' },
  { name: 'Database proofs', does: 'Starts a real PostgreSQL 16 database and runs the proofs that the data rules hold.' },
  { name: 'Secret scan', does: 'Scans every change for leaked passwords and keys.' },
];

export interface Step {
  id: string;
  label: string;
  title: string;
  body: string;
}

/** One real fix, followed through the gate: pull request #677, merged 22 October 2026. */
export const walk: Step[] = [
  {
    id: 'report',
    label: 'I found it',
    title: 'The app crashed on my test iPhone',
    body: 'In October, build 13 crashed at the reminders step of sign-up, right when I tapped to finish. I sent the crash screen with the report.',
  },
  {
    id: 'ticket',
    label: 'Ticket',
    title: 'What “fixed” has to mean',
    body: 'The report became an issue with acceptance criteria: sign-up must never crash there, and if saving reminders fails, the screen must say so and offer to try again.',
  },
  {
    id: 'build',
    label: 'Agent builds',
    title: 'An agent found the cause',
    body: 'The reminders code loaded the whole of React Native in a way that also woke up an old notifications part. On iPhone that part throws, and the crash took the app down before any error handling could run. The fix loads only the two pieces it needs.',
  },
  {
    id: 'review',
    label: 'Second agent reviews',
    title: 'Reviewed by agents that did not write it',
    body: 'Two separate reviews: one against the coding standards, one against the ticket. The fixes they asked for went in before the checks ran.',
  },
  {
    id: 'checks',
    label: 'Checks pass',
    title: 'Every check green',
    body: 'The full suite passed, 6,426 app tests among them, plus the type check and an exported iPhone bundle with its import graph checked.',
  },
  {
    id: 'guard',
    label: 'Guard test',
    title: 'It cannot come back quietly',
    body: 'A new test fails the build if any file loads React Native that way again. The same bug was also on the data export screen and was fixed in the same change.',
  },
  {
    id: 'me',
    label: 'I approve',
    title: 'I read it, then it ships',
    body: 'I reviewed the change before it merged on 22 October. The next build came with a phone checklist: 20 runs through sign-up with every reminder on.',
  },
];

export interface Bug {
  title: string;
  when: string;
  before: string;
  after: string;
  cause: string;
  guard: string;
  image?: { src: string; alt: string };
}

export const bugs: Bug[] = [
  {
    title: 'Sign-up crashed at the reminders step',
    when: 'October 2026',
    before: 'Crash',
    after: 'Fixed',
    cause:
      'Loading React Native the slow way woke up an old notifications part that throws on iPhone. I caught it on my own test iPhone, before launch.',
    guard: 'A test now fails the build if that kind of code comes back.',
  },
  {
    title: 'One food froze search for 10 seconds',
    image: {
      src: '/kilo/film-food-search.jpg',
      alt: 'Kilo food search in Portuguese, from the product film: “iogurte natural” typed in, one result, 87 kcal for a 170 g pot, from the TACO',
    },
    when: 'October 2026',
    before: '10 s',
    after: '1 ms',
    cause:
      'Kilo searches a food database that anyone can edit. One product listed its serving size as a 100,000-digit number, and reading it took longer the longer it was. Search froze for about 10 seconds for anyone who got that product.',
    guard:
      'The same product now loads in about a millisecond. A test compares the old and new reading on about 33,000 serving texts, and speed tests fail if it ever slows down again.',
  },
];
