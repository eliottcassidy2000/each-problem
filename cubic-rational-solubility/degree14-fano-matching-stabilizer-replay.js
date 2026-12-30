const pts=[1,2,3,4,5,6,7],lines=[];for(let a=1;a<=7;a++)for(let b=a+1;b<=7;b++){let c=a^b;if(b<c)lines.push([a,b,c])}
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y]))}
const li=new Map(lines.map((l,i)=>[l.join(),i]));
const aut=perms(pts).filter(p=>lines.every(l=>li.has(l.map(x=>p[x-1]).sort((a,b)=>a-b).join())));
const match=perms(pts).filter(p=>p.every((x,i)=>lines[i].includes(x)));
const sizes=match.map(m=>aut.filter(p=>lines.every((l,i)=>m[li.get(l.map(x=>p[x-1]).sort((a,b)=>a-b).join())]===p[m[i]-1])).length);
console.log({lines,automorphisms:aut.length,matchings:match.length,stabilizerSizes:[...new Set(sizes)]});
// 168 automorphisms, 24 incident bijections, stabilizer order 7 for all.
