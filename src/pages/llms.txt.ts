import type { APIRoute } from 'astro';
import { site, links, projects } from '../data/site';

export const GET: APIRoute = () => {
  const body = `# ${site.name}

> ${site.description}

## Projects

${projects.map((p) => `- [${p.name}](${p.href.startsWith('/') ? site.url + p.href : p.href}): ${p.summary}`).join('\n')}
- [Kilo: how I ship with AI agents](${site.url}/kilo): case study with the review rules, the checks, two real bugs and the numbers.
- [Brazilian Soccer Tactical Playbook architecture guide](https://github.com/ianhudsonai/soccer-playbook/blob/main/GUIDE.md): 5-step CV and 3D geometry guide (YOLO11m + ByteTrack, PnLCalib 4-DOF Fixed Tripod, FIFA Law 11 3D VAR offside, Gaussian Pitch Control, 9/9 local unit tests).
- [Relight 3D Studio architecture guide](https://github.com/ianhudsonai/relight-3d/blob/main/GUIDE.md): 4-step WebGPU/WebGL2 3D relighting guide (56,448-tri depth-displaced mesh, 3-scale bilateral tangent normals + HBAO, 32-step heightfield raymarched cast shadows, dual WGSL/GLSL parity, 7/7 unit tests).
- [Weigh a plate of Brazil](${site.url}/taco): a small demo that adds up a plate from the TACO table, the same data taco-br-mcp serves.
- [taco-br-mcp on npm](https://www.npmjs.com/package/taco-br-mcp)

## Now (updated ${site.nowUpdated})

${site.now.map((l) => `- ${l}`).join('\n')}

## Contact

- [GitHub](${links.github})
- [LinkedIn](${links.linkedin})
- [X](${links.x})
- Email: ${links.email}

## Machine-readable

- [Resume (JSON)](${site.url}/resume.json)
- [Resume (plain text)](${site.url}/resume.txt)
- [Whole site as one document](${site.url}/llms-full.txt)
- [Site index (JSON)](${site.url}/ai-index.json)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
