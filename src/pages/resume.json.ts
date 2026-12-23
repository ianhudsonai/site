import type { APIRoute } from 'astro';
import { site, links, projects, proofAnchors, verifiedBenchmarks, hire } from '../data/site';
import { kiloQa } from '../data/kilo';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: site.name,
        alternateName: site.alternateName,
        jobTitle: site.jobTitle,
        role: site.role,
        tagline: site.tagline,
        roleFraming: site.roleFraming,
        url: site.url,
        location: site.location,
        timezone: hire.timezone,
        languages: site.languages.split(', '),
        seeking: {
          availability: hire.where,
          roles: hire.roles,
        },
        education: site.education,
        summary: site.description,
        about: site.about,
        kiloQa,
        verifiedBenchmarks: verifiedBenchmarks.map((b) => ({
          id: b.id,
          title: b.title,
          headline: b.headline,
          subheadline: b.subheadline,
          summary: b.summary,
          metrics: b.rows.map((r) => ({
            label: r.label,
            value: r.value,
            ...(r.note ? { note: r.note } : {}),
          })),
          url: b.href.startsWith('http') ? b.href : site.url + b.href,
        })),
        proofAnchors,
        links: { github: links.github, linkedin: links.linkedin, x: links.x, email: links.email },
        projects: projects.map(({ name, status, summary, metrics, href }) => ({
          name,
          status,
          summary,
          metrics,
          url: href.startsWith('/') ? site.url + href : href,
        })),
        now: { updated: site.nowUpdated, lines: site.now },
      },
      null,
      2,
    ) + '\n',
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
