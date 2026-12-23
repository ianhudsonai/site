import type { APIRoute } from 'astro';
import { site, links, projects, proofAnchors, verifiedBenchmarks } from '../data/site';
import { site as sitePt } from '../data/site.pt';
import { kiloQa } from '../data/kilo';
import { ui } from '../i18n';

// A small map of the site for agents: what exists, where, and in which format.
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: site.name,
        alternateName: site.alternateName,
        jobTitle: site.jobTitle,
        roleFraming: site.roleFraming,
        education: site.education,
        url: site.url,
        description: site.description,
        updated: kiloQa.verifiedOn,
        kiloQa,
        verifiedBenchmarks: verifiedBenchmarks.map((b) => ({
          id: b.id,
          title: b.title,
          headline: b.headline,
          subheadline: b.subheadline,
          rows: b.rows,
          url: b.href.startsWith('http') ? b.href : site.url + b.href,
        })),
        proofAnchors,
        pages: [
          { path: '/', lang: 'en', title: site.seoTitle, summary: site.description },
          { path: '/pt/', lang: 'pt-BR', title: sitePt.seoTitle, summary: sitePt.description },
          { path: '/kilo/', lang: 'en', title: ui.en.kilo.seoTitle, summary: ui.en.kilo.description },
          { path: '/pt/kilo/', lang: 'pt-BR', title: ui.pt.kilo.seoTitle, summary: ui.pt.kilo.description },
          {
            path: '/taco/',
            lang: 'en',
            title: `Weigh a Plate of Brazil — taco-br-mcp Demo | ${site.name}`,
            summary: 'Interactive Brazilian TACO 4th ed. plate calculator backed by the same nutrition data as taco-br-mcp.',
          },
        ],
        machineReadable: {
          resumeJson: `${site.url}/resume.json`,
          resumeText: `${site.url}/resume.txt`,
          llmsTxt: `${site.url}/llms.txt`,
          llmsFullTxt: `${site.url}/llms-full.txt`,
          aiIndexJson: `${site.url}/ai-index.json`,
          sitemap: `${site.url}/sitemap-index.xml`,
        },
        projects: projects.map((p) => ({
          name: p.name,
          status: p.status,
          metrics: p.metrics,
          url: p.href.startsWith('/') ? site.url + p.href : p.href,
        })),
        contact: { email: links.email, github: links.github, linkedin: links.linkedin, x: links.x },
        note: 'Run `curl ianhudson.dev` for a plain-text resume.',
      },
      null,
      2,
    ) + '\n',
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
