// Node (ESM), no dependencies: node tools/triangulate.mjs [seed.json] [limit]
import { readFile } from 'node:fs/promises';

function rankRoutes(data){const used=new Set((data.done??[]).map(a=>a.join("|")));const out=[];for(const n of data.numbers)for(const m of data.moves)for(const p of data.problems){if(n.domain===p.domain)continue;const cue=n.tags.filter(x=>m.tags.includes(x));const bridge=m.provides.filter(x=>p.needs.includes(x));const id=[n.id,m.id,p.id].join("|");if(!cue.length||!bridge.length||used.has(id))continue;out.push({id,score:4*bridge.length+2*cue.length,number:n.integer,numberDomain:n.domain,numberSource:n.source,structure:m.id,structureSource:m.source,problem:p.id,status:p.status,why:{cue,bridge},nextTest:m.test,classification:"hypothesis generator; no claimed transfer"});}return out.sort((a,b)=>(b.score-a.score)||a.id.localeCompare(b.id));}

const input = process.argv[2] ?? new URL('../data/kaczynski-triangles.json', import.meta.url);
const count = Math.max(1, Number(process.argv[3]) || 12);
const result = rankRoutes(JSON.parse(await readFile(input, 'utf8')));
for (const row of result.slice(0, count)) console.log(JSON.stringify(row));
