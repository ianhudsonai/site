import type { APIRoute } from 'astro';
import { site, links, projects, proofAnchors, hire } from '../data/site';
import { kiloQa } from '../data/kilo';

export const GET: APIRoute = () => {
  const body = `# ${site.name} (${site.alternateName})

> ${site.description}

## Role & Honest Framing

- **Title:** ${site.jobTitle}
- **How I work:** ${site.roleFraming}
- **Seeking:** ${hire.where} (${hire.roles.join(', ')})
- **Location & Languages:** ${site.location} (${hire.timezone}) · Portuguese (native), English (fluent)
- **Education:** ${site.education.summary}

## Verified Public Proof Anchors (6)

${proofAnchors.map((a, i) => `${i + 1}. [${a.name}](${a.url}): ${a.summary}`).join('\n')}

## Verified Kilo QA Benchmarks (${kiloQa.verifiedOn})

- ${kiloQa.mergedPrs}
- ${kiloQa.automatedTests}
- ${kiloQa.ciGates}
- ${kiloQa.foodSearchEval}
- ${kiloQa.visualBaselines}

## Projects & Case Studies

${projects.map((p) => `- [${p.name}](${p.href.startsWith('/') ? site.url + p.href : p.href}): ${p.summary}`).join('\n')}
- [Kilo case study (EN)](${site.url}/kilo/): verification ledger, review rules, 5 CI gates, 150-query TACO IR eval (MRR@1=0.98), 999 golden 4-mode visual baselines, and real bugs caught before launch.
- [Estudo de caso Kilo (PT-BR)](${site.url}/pt/kilo/): versão em português do estudo de caso do Kilo.
- [Portfólio em português (PT-BR)](${site.url}/pt/): versão em português de ianhudson.dev.
- [Brazilian Soccer Tactical Playbook architecture guide](https://github.com/ianhudsonai/soccer-playbook/blob/main/GUIDE.md): 5-step CV and 3D geometry guide (YOLO11m + ByteTrack, PnLCalib 4-DOF Fixed Tripod, FIFA Law 11 3D VAR offside, Gaussian Pitch Control, 9/9 unit tests).
- [Relight 3D Studio architecture guide](https://github.com/ianhudsonai/relight-3d/blob/main/GUIDE.md): 4-step WebGPU/WebGL2 3D relighting guide (56,448-tri depth-displaced mesh, 3-scale bilateral tangent normals + HBAO, 32-step heightfield raymarched cast shadows, dual WGSL/GLSL parity, 7/7 unit tests).
- [Weigh a plate of Brazil](${site.url}/taco/): interactive TACO 4th ed. plate calculator backed by the same data as taco-br-mcp.
- [taco-br-mcp on npm](https://www.npmjs.com/package/taco-br-mcp)

## Now (updated ${site.nowUpdated})

${site.now.map((l) => `- ${l}`).join('\n')}

## Contact

- [GitHub (${site.alternateName})](${links.github})
- [LinkedIn (Ian Hudson Vieira)](${links.linkedin})
- [X (@ianhudsonai)](${links.x})
- Email: ${links.email}

## Machine-readable

- [Resume (JSON)](${site.url}/resume.json)
- [Resume (plain text)](${site.url}/resume.txt)
- [Whole site as one document](${site.url}/llms-full.txt)
- [Site index (JSON)](${site.url}/ai-index.json)
- [Sitemap](${site.url}/sitemap-index.xml)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
