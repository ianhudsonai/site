import type { APIRoute } from 'astro';
import { site, links, projects, proofAnchors, hire } from '../data/site';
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
