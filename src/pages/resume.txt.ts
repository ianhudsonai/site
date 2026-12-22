import type { APIRoute } from 'astro';
import { site, links, projects, proofAnchors, hire } from '../data/site';
import { kiloQa } from '../data/kilo';

// Served at /resume.txt, and at / for curl/wget (see vercel.json).
export const GET: APIRoute = () => {
  const wrap = (s: string) => s.replace(/(.{1,72})(\s|$)/g, '    $1\n').trimEnd();
  const body = `${site.name} (${site.alternateName})
${site.jobTitle}
${site.tagline}
${site.location} (${hire.timezone}). ${site.languages}.

ROLE & HONESTY FRAMING
${wrap(site.roleFraming)}

SEEKING
${wrap(`${hire.where} — ${hire.roles.join(', ')}.`)}

EDUCATION
${wrap(site.education.summary)}

ABOUT
${site.about.map(wrap).join('\n\n')}

VERIFIED KILO QA METRICS (verified ${kiloQa.verifiedOn})
${wrap(`- ${kiloQa.mergedPrs}`)}
${wrap(`- ${kiloQa.automatedTests}`)}
${wrap(`- ${kiloQa.ciGates}`)}
${wrap(`- ${kiloQa.foodSearchEval}`)}
${wrap(`- ${kiloQa.visualBaselines}`)}

PROJECTS
${projects.map((p) => `  ${p.name} [${p.status}]\n${wrap(p.summary)}\n${p.links.map((l) => `    ${l.href.startsWith('/') ? site.url + l.href : l.href}`).join('\n')}`).join('\n\n')}

PUBLIC PROOF ANCHORS (6)
${proofAnchors.map((a, i) => `  ${i + 1}. ${a.name}\n    ${a.url}${a.secondaryUrls ? '\n' + a.secondaryUrls.map((u) => `    ${u}`).join('\n') : ''}`).join('\n')}

NOW (updated ${site.nowUpdated})
${site.now.map((l) => wrap(`- ${l}`)).join('\n')}

CONTACT
  GitHub    ${links.github}
  LinkedIn  ${links.linkedin}
  X         ${links.x}
  Email     ${links.email}

Web:      ${site.url}
JSON:     ${site.url}/resume.json
LLMs:     ${site.url}/llms.txt
Full:     ${site.url}/llms-full.txt
AI Index: ${site.url}/ai-index.json
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
