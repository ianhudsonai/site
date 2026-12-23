import type { APIRoute } from 'astro';
import { site, links, projects, proofAnchors, verifiedBenchmarks, hire } from '../data/site';
import { stats, ledger, gate, bugs, countedOn, kiloQa } from '../data/kilo';

// The whole site as one plain-text document, for agents that want everything in a single fetch.
export const GET: APIRoute = () => {
  const body = `# ${site.name} (${site.alternateName})

${site.jobTitle}. ${site.tagline}

Source: ${site.url}
Based in ${site.location} (${hire.timezone}). Speaks ${site.languages}.

## Role & Honest Framing

${site.roleFraming}

## Education

${site.education.summary}

## About

${site.about.join('\n\n')}

## Hire me

${hire.where}. Roles: ${hire.roles.join(', ')}.
${hire.languages.map((l) => `- ${l.name}: ${l.level}`).join('\n')}
- Time zone: ${hire.timezone}
- Education: ${hire.education}

## Verified Public Proof Anchors (${proofAnchors.length})

${proofAnchors.map((a, i) => `${i + 1}. ${a.name} — ${a.url}${a.secondaryUrls ? ` (also: ${a.secondaryUrls.join(', ')})` : ''}\n   ${a.summary}`).join('\n\n')}

## Verified Benchmarks & QA Ledger (${kiloQa.verifiedOn})

${verifiedBenchmarks
  .map(
    (b) =>
      `### ${b.code}. ${b.title} — ${b.headline} (${b.subheadline})\n\n${b.summary}\n${b.rows
        .map((r) => `- ${r.label}: ${r.value}${r.note ? ` (${r.note})` : ''}`)
        .join('\n')}`,
  )
  .join('\n\n')}

## Kilo: how I ship with AI agents (${site.url}/kilo/)

${gate.map((g) => `- ${g}`).join('\n')}

Verified QA Benchmarks (${kiloQa.verifiedOn}):
- ${kiloQa.mergedPrs}
- ${kiloQa.automatedTests}
- ${kiloQa.mutationKillRates}
- ${kiloQa.ciGates}
- ${kiloQa.foodSearchEval}
- ${kiloQa.visualBaselines}

Numbers (counted on ${countedOn}):
${stats.map((s) => `- ${s.value} ${s.label}. ${s.source}`).join('\n')}

Pre-Launch Verification Ledger:
${ledger.map((l) => `- [${l.code} · ${l.category}] ${l.title}: ${l.points.join(' ')}`).join('\n')}

Bugs caught before launch:
${bugs.map((b) => `- ${b.title} (${b.when}). ${b.cause} ${b.guard}`).join('\n')}

## Projects

${projects.map((p) => `### ${p.name} (${p.status})\n\n${p.summary}\n\nHighlights: ${p.metrics.join(' · ')}\n\n${p.links.map((l) => `- ${l.label}: ${l.href.startsWith('/') ? site.url + l.href : l.href}`).join('\n')}`).join('\n\n')}

## Now (updated ${site.nowUpdated})

${site.now.map((l) => `- ${l}`).join('\n')}

## Contact

- GitHub: ${links.github}
- LinkedIn: ${links.linkedin}
- X: ${links.x}
- Email: ${links.email}

## Machine-readable endpoints

- ${site.url}/resume.json
- ${site.url}/resume.txt
- ${site.url}/llms.txt
- ${site.url}/llms-full.txt
- ${site.url}/ai-index.json
- ${site.url}/sitemap-index.xml
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
