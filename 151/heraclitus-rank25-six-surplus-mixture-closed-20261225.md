# Rank25: six-surplus (5,3,4) mixture excluded, including both no-repeat triple cores

25 Dec 2026. This completes the **specified six-surplus mixture** from [the necessary unicyclic lower bounds](https://github.com/eliottcassidy2000/each-problem/commit/0e6738c666d01bb36cf8d0df923f2a137df39b70), the conditional connected 12-site graph with 36 edges split into twelve disjoint three-edge forest menus, of support sizes six (5 menus), five (3), four (4). It does not close all other mixtures of rank25 or unrestricted Erdős #151.

## Reduction
The only outstanding profiles were (3,3,3) and (3,3,2,2) with no pair repeating across nonsingleton balanced cuts. All other profiles were excluded in the [five-three chart](https://github.com/eliottcassidy2000/each-problem/blob/main/151/heraclitus-budget25-six-surplus-5-3-cut-chart-20261225.md), [five-two-two chart](https://github.com/eliottcassidy2000/each-problem/blob/main/151/heraclitus-budget25-six-surplus-5-2-2-cut-chart-20261225.md), [four-four](https://github.com/eliottcassidy2000/each-problem/commit/39d6faaf4c7a4e5d4598750faf4aaf791c9d3f0d), [four-core no-repeat cases](https://github.com/eliottcassidy2000/each-problem/commit/7acd0326cfc19d5bddbe84b522dcb2c9791b2b72) with [qualification](https://github.com/eliottcassidy2000/each-problem/commit/042d275f16e2da01f7221ccfaee5ee3f96caba19), [four-core repeat cases](https://github.com/eliottcassidy2000/each-problem/commit/03edc3fb1e15f3fd78603f98d72090b9100cf939), [dispersed](https://github.com/eliottcassidy2000/each-problem/blob/main/151/heraclitus-budget25-six-surplus-seven-exception-grid-exclusion-20261225.md), and [triple-core repeat cases](https://github.com/eliottcassidy2000/each-problem/commit/4a8d69a8398163b342412cfc6fd5818890b66afa).

Here every exceptional pair F1 has support union6 (unicyclic) or 8 (forest); every ordinary pair F0 has union7. At least four F1 pairs must be unicyclic for (3,3,3), and at least five for (3,3,2,2). Inside any failed triple U, the numbers of menu edges on the left are x_i=0,1,2,3 and every pair sum belongs to {0,1,5,6}. Thus up to swapping shores all three menus have x_i≥2 and at most one x_i=2. A mixed triple has at most one unicyclic pair, between its two pure L menus: a mixed/pure pair spans both shores and cannot be the connected six-site unicyclic union. Three mixed triples allow at most three unicyclic pairs; two mixed triples and two doubles allow at most four. Therefore in both profiles an entirely pure triple U exists. Its three edge triples are disjoint and every pair forms a connected unicyclic spanning subgraph of the six-site shore L.

Among the nine outsiders retain a mutually clean family of at least five, ordinary against all of U. Indeed each secondary cut uses m menus, intersects U in at most one, and can be cleared by discarding at most m−1 outsiders. The secondary cuts cost in total four deletions in either profile (2+2 or 2+1+1).

## Finite certificate
1. Root the first pure L menu in one of the four 3-edge forest isomorphism shapes; enumerate two further disjoint L forests whose pair unions are each connected on all six L sites. Rooted counts 6280,4258,2568,2508. Deduplicate by the three sorted support masks and unused L edge mask. There are 13,605 signatures; quotient the six L labels to 461 representatives. Sorting the core menu names is sound because every secondary membership pattern is retained with labeled core positions.
2. For every representative enumerate supports of size4..6 with ordinary union7 against all core supports, and every unused edge triple touching exactly that support. A necessary clean family of size5 must have pairwise union7, edge-disjoint triples, and residual support quotas. Exactly 9 representatives can fit five; the cap histogram (2,3,4,≥5) is (5,93,354,9).
3. Enumerate the entire secondary-cut hypergraph: fixed U={0,1,2}, edge sizes (3,3,3) or (3,3,2,2), any two cut sets intersect in ≤1. Code each menu by its named cut-membership bitmask; sort only the nine outside labels to quotient relabelings. This gives 29 and 333 patterns. For each of the nine core survivors and each pattern, choose outside support masks with residual size quotas, each pair union7 if ordinary and 6 or8 if exceptional. This is deliberately a relaxation: no demand on exact unicyclic count or physical realization of the secondary balanced cuts. Choose a variable with minimum remaining support domain and intersect all other domains on assignment. For R-label symmetry, as vertices are first introduced choose the new R names as the next consecutive unused names: every permutation of unused R vertices fixes the previous choices and the free L mask, so this retains a representative of every solution. At the terminal support assignment enumerate all covering edge triples and demand pairwise disjointness.

Results:
|Profile|nonempty initial core/pattern domain pairs|search nodes|full support assignments|edge-disjoint allocations|
|---|---:|---:|---:|---:|
|(3,3,3)|53|4466151|0|0|
|(3,3,2,2)|403|18326685|54720|0|

The first profile already fails at support level; in the second the two all-full-L-support core types each leave 27,360 assignments, none with disjoint edges. Hence both no-repeat cases are impossible. With the earlier profiles this finishes (5,3,4), six-surplus on this carrier only.

## Exact standalone JavaScript replay
```js
const notify=()=>{};
function cfg3(){let L=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)L.push([i,j]);let pc=x=>{let r=0;while(x){x&=x-1;r++}return r};let support=m=>L.reduce((s,[a,b],i)=>m>>i&1?s|1<<a|1<<b:s,0);function connected(m){let s=1;for(let t=0;t<6;t++)for(let i=0;i<15;i++)if(m>>i&1){let[u,v]=L[i];if(s>>u&1||s>>v&1)s|=1<<u|1<<v}return s===63}
let trees=[];for(let m=0;m<1<<15;m++)if(pc(m)===3&&pc(support(m))>=4)trees.push({m,s:support(m)});
let shapes=[[[0,1],[2,3],[4,5]],[[0,1],[1,2],[3,4]],[[0,1],[1,2],[2,3]],[[0,1],[0,2],[0,3]]],cfg=new Map(),counts=[];
for(let shape of shapes){let f=shape.reduce((m,e)=>m|1<<L.findIndex(x=>x.join()===e.join()),0),t=trees.filter(x=>!(x.m&f)&&connected(x.m|f)),ct=0;for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++)if(!(t[i].m&t[j].m)&&connected(t[i].m|t[j].m)){let s=[support(f),t[i].s,t[j].s].sort((a,b)=>a-b),free=32767^(f|t[i].m|t[j].m);cfg.set([free,...s].join(),{s,free});ct++}counts.push(ct)}
let perms=[];function perm(a,r){if(!r.length){perms.push(a);return}for(let i=0;i<r.length;i++)perm([...a,r[i]],r.filter((_,j)=>i!==j))}perm([],[0,1,2,3,4,5]);let maps=perms.map(p=>({p,edge:L.map(([a,b])=>{let u=Math.min(p[a],p[b]),v=Math.max(p[a],p[b]);return L.findIndex(e=>e[0]===u&&e[1]===v)})})),types=[],total=cfg.size;while(cfg.size){let c=cfg.values().next().value;types.push(c);for(let {p,edge} of maps){let free=0;for(let k=0;k<15;k++)if(c.free>>k&1)free|=1<<edge[k];let ss=c.s.map(s=>{let u=0;for(let k=0;k<6;k++)if(s>>k&1)u|=1<<p[k];return u}).sort((a,b)=>a-b);cfg.delete([free,...ss].join(","))}}
return{counts,total,types}}
function fiveClean(cases){let bits=Array.from({length:4096},(_,i)=>{let n=0;while(i){i&=i-1;n++}return n}),all=Array.from({length:4096},(_,i)=>i).filter(i=>bits[i]>=4&&bits[i]<=6);
let L=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)L.push([i,j]);let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),l:i<6&&j<6?L.findIndex(e=>e[0]===i&&e[1]===j):-1});
let bank=new Map();for(let s of all){let eg=E.filter(x=>(x.s&s)===x.s),a=[];for(let i=0;i<eg.length;i++)for(let j=i+1;j<eg.length;j++)for(let k=j+1;k<eg.length;k++)if((eg[i].s|eg[j].s|eg[k].s)===s){let t=[eg[i],eg[j],eg[k]],l=t.reduce((a,e)=>e.l<0?a:a|1<<e.l,0);a.push({m:eg[i].m|eg[j].m|eg[k].m,l})}bank.set(s,a)}
let surv=[],hist={};for(let c of cases){let quota=[4,3,5];for(let s of c.s)quota[bits[s]-4]--;let ss=all.filter(x=>c.s.every(a=>bits[x|a]===7)&&quota[bits[x]-4]>0).map(s=>({s,v:bank.get(s).filter(e=>(e.l&c.free)===e.l)})).filter(x=>x.v.length);
function compatible(S){let lists=S.map(x=>x.v).sort((a,b)=>a.length-b.length);function f(i,m){if(i===lists.length)return true;for(let e of lists[i])if(!(m&e.m)&&f(i+1,m|e.m))return true;return false}return f(0,0n)}
function dfs(S,rest,k){if(S.length===k)return compatible(S);if(S.length+rest.length<k)return false;while(rest.length){let x=rest.shift(),z=bits[x.s]-4;if(quota[z]>0){quota[z]--;let ok=dfs([...S,x],rest.filter(y=>bits[x.s|y.s]===7),k);quota[z]++;if(ok)return true}if(S.length+rest.length<k)break}return false}
let k=5;while(k>0&&!dfs([],ss.slice(),k))k--;hist[k]=(hist[k]??0)+1;if(k===5)surv.push(c)}
return{hist,surv}}
function patterns(sizes){let C=Array.from({length:4096},(_,i)=>i).filter(x=>{let r=0,y=x;while(y){y&=y-1;r++}return r===2||r===3}),pc=x=>{let n=0;while(x){x&=x-1;n++}return n},by=new Map();function rec(a){if(a.length===sizes.length){let labels=Array.from({length:12},(_,i)=>a.reduce((s,m,j)=>s|((m>>i&1)<<j),0)),key=[...labels.slice(0,3),...labels.slice(3).sort((a,b)=>a-b)].join();if(!by.has(key))by.set(key,key.split(",").map(Number));return}for(let m of C)if(pc(m)===sizes[a.length]&&a.every(n=>pc(n&m)<=1))rec([...a,m])}rec([7]);return [...by.values()]}
function solve(cases,patterns){const bits=Array.from({length:4096},(_,i)=>{let n=0;while(i){i&=i-1;n++}return n}),all=Array.from({length:4096},(_,i)=>i).filter(i=>bits[i]>=4&&bits[i]<=6);let E=[],L=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let l=i<6&&j<6?L.length:-1;if(l>=0)L.push([i,j]);E.push({s:1<<i|1<<j,l,m:1n<<BigInt(E.length)})}
let bank=new Map();for(let s of all){let eg=E.filter(e=>(e.s&s)===e.s),arr=[];for(let i=0;i<eg.length;i++)for(let j=i+1;j<eg.length;j++)for(let k=j+1;k<eg.length;k++)if((eg[i].s|eg[j].s|eg[k].s)===s){let t=[eg[i],eg[j],eg[k]],l=t.reduce((a,e)=>e.l<0?a:a|1<<e.l,0);arr.push({m:t[0].m|t[1].m|t[2].m,l})}bank.set(s,arr)}
let stat=[];for(let c of cases){let count=0,nodes=0,full=0,hits=[],quota=[4,3,5];for(let a of c.s)quota[bits[a]-4]--;let avail=all.filter(s=>quota[bits[s]-4]>0&&bank.get(s).some(e=>(e.l&c.free)===e.l)),bv=new Map(avail.map(s=>[s,bank.get(s).filter(e=>(e.l&c.free)===e.l).map(e=>e.m)])); let cache=new Map();
for(let p of patterns){let dom=[];for(let i=3;i<12;i++){let flags=p.slice(0,3).map(x=>+(!!(x&p[i]))).join("");if(!cache.has(flags))cache.set(flags,avail.filter(s=>c.s.every((a,j)=>flags[j]==="1"?[6,8].includes(bits[s|a]):bits[s|a]===7)));dom.push(cache.get(flags))}
if(dom.some(x=>!x.length))continue;count++;
const assign=Array(9).fill(0),q=quota.slice();function rec(D,remaining,used=0){nodes++;if(!remaining){full++;let lists=assign.map(s=>bv.get(s)).sort((a,b)=>a.length-b.length);function f(i,m){if(i===lists.length)return true;for(let e of lists[i])if(!(e&m)&&f(i+1,e|m))return true;return false}if(f(0,0n)){hits.push({p,assign:assign.slice()});return true}return false}
let idx=-1,cur;for(let i=0;i<9;i++)if(!assign[i]){let d=D[i].filter(s=>{let nr=(s>>6)&~used;return q[bits[s]-4]>0&&nr===(((1<<bits[nr])-1)<<bits[used])});if(!d.length)return false;if(idx===-1||d.length<cur.length){idx=i;cur=d}}
for(let s of cur){assign[idx]=s;q[bits[s]-4]--;let next=D.slice(),ok=true;for(let j=0;j<9;j++)if(!assign[j]){let t=!!(p[idx+3]&p[j+3]);next[j]=D[j].filter(u=>q[bits[u]-4]>0&&(t?[6,8].includes(bits[s|u]):bits[s|u]===7));if(!next[j].length){ok=false;break}}if(ok&&rec(next,remaining-1,used|(s>>6)))return true;q[bits[s]-4]++;assign[idx]=0}return false}
if(rec(dom,9))break;
}stat.push({c,count,nodes,full,hits});notify({count,nodes,full,hits:hits.length});if(hits.length)break;}return stat}
let cores=cfg3(); if(cores.total!==13605||cores.types.length!==461||cores.counts.join()!=="6280,4258,2568,2508")throw Error("core");
let clean=fiveClean(cores.types); if(clean.surv.length!==9||JSON.stringify(clean.hist)!=='{"2":5,"3":93,"4":354,"5":9}')throw Error("clean");
let P=patterns([3,3,3]),Q=patterns([3,3,2,2]);if(P.length!==29||Q.length!==333)throw Error("patterns");
let a=solve(clean.surv,P),b=solve(clean.surv,Q);
function total(r){return [r.reduce((s,x)=>s+x.count,0),r.reduce((s,x)=>s+x.nodes,0),r.reduce((s,x)=>s+x.full,0),r.reduce((s,x)=>s+x.hits.length,0)]}
if(total(a).join()!=="53,4466151,0,0"||total(b).join()!=="403,18326685,54720,0")throw Error("csp");
console.log(total(a),total(b));
```

The actual relaxation retains literal edge capacity rather than imposing only an abstract Gram spectrum. No claim is made for the remaining rank25 mixtures.
