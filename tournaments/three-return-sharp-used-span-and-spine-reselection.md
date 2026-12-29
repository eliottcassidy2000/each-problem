# Three returns: used span six is sharp for one fingerprint cycle

This answers the [two-return follow-up](https://github.com/eliottcassidy2000/each-problem/commit/4904b239dc9f694f27d5c321e0ec4e18c7b57c1e). Start with the transitive labeled tournament and reverse three distinct arcs, called returns. A spine is an actual directed Hamilton path. Its binary fingerprint is the symmetric difference of the fundamental cycles of the backwards nonconsecutive arcs in the spine order: a backwards chord contributes itself and all spine edges between its endpoints.

**A third return can raise the sharp span from five to six, but keeping an old seven-site spine fixed does not achieve this.** Use returns 6→0, 1→0, 5→1 and spine (1,2,4,6,0,3,5). Its fingerprint is the single cycle (0,2,1,5,6,3,4,0). The changed spine uses only 6→0 as a descent. Appending spectators in increasing numerical order preserves this example.

For the upper bound, any strictly intermediate label between the endpoints of a consecutive descent u→v is either before u or after v in spine order. In the first case charge its chord to v; in the second, to u. These are distinct nonconsecutive backwards chords, unless another return cancels them. The chord is literally present in the fingerprint when not canceled. There are at most four available endpoint incidences if the fingerprint is one cycle plus isolates, and at most two cancellations, giving u−v≤7. At equality both other returns are unused and each cancels a charged chord, so both lie within [v,u] and share an endpoint with the used return. No directed spine descent then crosses any numerical cut outside [v,u]. All outside labels are spectators, in their natural order, where they contribute no fingerprint edge. The normalized eight-site replay below closes the remaining case.

The seven-site replay checks 7,632 valid three-return/spine pairs using 6→0 and finds 14 single-cycle pairs. The reduced eight-site replay checks 2,900 pairs and finds zero. The separate fixed-spine check examines all 112 admissible flips inside the seven-site interval across the eight old witnesses: zero single cycles. This last check is local to that interval, unlike the all-order upper bound.

~~~javascript
function run(n){let w=[], checks=0, E=[];for(let a=1;a<n;a++)for(let b=0;b<a;b++)E.push([a,b]);let H=[n-1,0];
function evalR(R,p){let A=Array.from(p,()=>new Set);const arc=(a,b)=>(a<b)!==R.some(([c,d])=>c===Math.max(a,b)&&d===Math.min(a,b));if(p.slice(1).some((b,i)=>!arc(p[i],b)))return;checks++;function flip(a,b){if(A[a].delete(b))A[b].delete(a);else{A[a].add(b);A[b].add(a)}}for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if(!arc(p[i],p[j])){flip(p[i],p[j]);for(let k=i;k<j;k++)flip(p[k],p[k+1])}if(A.some(s=>s.size!==0&&s.size!==2))return;const i=A.findIndex(s=>s.size);if(i<0)return;const c=new Set([i]);for(let j of c)for(let k of A[j])c.add(k);if(c.size===A.filter(s=>s.size).length)w.push({R,p:[...p],g:A.map(s=>[...s])});}
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let R=[H,E[i],E[j]];if(R.slice(1).some(e=>String(e)===String(H)))continue;if(n===8&&R.slice(1).some(([a,b])=>!(b===0&&a!==7||a===7&&b!==0)))continue;function walk(p,mask){if(p.length===n){if(p.some((x,i)=>x===n-1&&p[i+1]===0))evalR(R,p);return}for(let b=0;b<n;b++)if(!(mask>>b&1)){let a=p.at(-1);if(a===undefined||((a<b)!==R.some(([c,d])=>c===Math.max(a,b)&&d===Math.min(a,b))))walk([...p,b],mask|(1<<b));}}walk([],0);}
return {checks,count:w.length,w:w.slice(0,4)}}

const a=run(7), b=run(8);
if (a.checks!==7632 || a.count!==14 || b.checks!==2900 || b.count!==0)
  throw Error("span census");
const oldSpines=[
 [1,[1,2,3,6,0,4,5]], [2,[1,2,3,6,0,4,5]],
 [3,[1,2,3,6,0,4,5]], [5,[1,2,5,6,0,3,4]],
 [7,[2,3,6,0,1,4,5]], [9,[1,2,6,0,3,4,5]],
 [10,[1,2,6,0,3,4,5]], [11,[1,2,6,0,3,4,5]]
];
let checked=0;
for(const [id,p] of oldSpines) {
 const z=id<6?[id,0]:[6,id-6];
 for(let u=1;u<7;u++)for(let v=0;v<u;v++){
  if(u===6&&v===0||u===z[0]&&v===z[1])continue;
  if(p.some((x,i)=>x===v&&p[i+1]===u))continue;
  checked++;
  const R=[[6,0],z,[u,v]];
  const adj=p.map(()=>new Set());
  const toggle=(i,j)=>{if(adj[i].delete(j))adj[j].delete(i);
                      else {adj[i].add(j);adj[j].add(i)}};
  for(let i=0;i<7;i++)for(let j=i+2;j<7;j++){
    const [x,y]=[p[i],p[j]];
    if((x>y)===R.some(([a,b])=>a===Math.max(x,y)&&b===Math.min(x,y)))continue;
    toggle(i,j);
    for(let k=i;k<j;k++)toggle(k,k+1);
  }
  const active=adj.map((s,i)=>s.size?i:-1).filter(i=>i>=0);
  if(!active.length||active.some(i=>adj[i].size!==2))continue;
  const seen=new Set([active[0]]);
  for(const i of seen)for(const j of adj[i])seen.add(j);
  if(seen.size===active.length)throw Error("fixed-spine repair");
 }
}
if(checked!==112)throw Error("fixed-spine census");
~~~
