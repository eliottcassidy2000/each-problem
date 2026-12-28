# The translated six-facet obstruction has transversal number 17 or 18

This strengthens the [spectral 11-facet lower bound](https://github.com/eliottcassidy2000/each-problem/commit/f088f6369c4db7a171a8a2f169ddd92eba559a92) for the same pinned PSL(2,19) orbit of six-facet obstructions. **Every candidate in that dodecahedral double-cover architecture must fail on at least 17 of the 57 facets.** A size-18 set hits this entire orbit. Its existence does not produce a cover or show that 18 actual failed facets suffice.

The full triple codegree census on the 57 facets has 3,420 triples of codegree one, 1,710 of codegree two, and all others zero. The 342 obstructions refine into 171 literal pentagons of the weight-10 pair graph, each with exactly two optional sixth facets, isolated from the pentagon in that graph. Thus a miss on a named pentagon must be paid for by both particular sixth facets, not just by an aggregate third moment. The exact bound below uses the complete incidence, rather than assuming that three moments determine it.

## Exact lower certificate

Generate the 57 cosets and 342 distinct six-sets using the pinned matrices in the spectral proof. The action is transitive on facets; any nonempty hitting set can be moved to one containing facet 0. Start with that facet fixed. At a node let U be uncovered six-sets, let L be the available facets, and let m be the remaining budget.

1. For each available facet count its gain in U. If even the m largest gains sum to less than |U|, prune.
2. If some member of U has no available facet, prune. A greedy family whose available-facet masks are pairwise disjoint also certifies infeasibility whenever it has size above m. It is not assumed to be a maximum disjoint family.
3. Otherwise choose an uncovered edge and branch on the first available facet chosen in it. Previous siblings' candidates are excluded, so every completion has one represented branch. A removed facet covers exactly its named six-sets.

All prunes are upper bounds on what could be hit or lower bounds on the number of distinct choices needed. A budget is accepted only when U is empty. Exact node counts at budgets 11–16: 290, 1298, 6153, 24730, 101907, 409773. All reject. The fixed coset labels of the upper witness are {1,2,4,12,14,19,23,25,27,30,38,40,43,46,48,49,53,56}; it hits 120 sets once, 150 twice, 60 three times, and 12 four times.

No conclusion follows about the existence of the degree-57 Moore graph. Even for the 57-cell obstruction system, the size-17 case has not been certified in this note.

```js
const p=19, gens=[[0,1,18,0],[1,4,9,18],[6,18,18,13],[1,13,13,18]], I=[1,0,0,1];
function mul(a,b){let c=[(a[0]*b[0]+a[1]*b[2])%p,(a[0]*b[1]+a[1]*b[3])%p,(a[2]*b[0]+a[3]*b[2])%p,(a[2]*b[1]+a[3]*b[3])%p];return c.find(x=>x)>9?c.map(x=>(19-x)%19):c}
function group(gs){let a=[I],s=new Set([I.join()]);for(let i=0;i<a.length;i++)for(let g of gs){let b=mul(a[i],g),k=b.join();if(!s.has(k)){s.add(k);a.push(b)}}return a}
let G=group(gens),K=group(gens.slice(0,3)),idx=new Map,fac=[];
for(let g of G)if(!idx.has(g.join())){let i=fac.length;fac.push(g);for(let k of K)idx.set(mul(g,k).join(),i)}
let E=new Map;
for(let g of G)for(let C of [[0,1,5,8,13,20],[0,1,5,8,13,25]]){
 let e=C.map(i=>idx.get(mul(g,fac[i]).join())).sort((a,b)=>a-b); E.set(e.join(),e)}
const edges=[...E.values()],M=edges.length,N=57;
const V=Array.from({length:N},()=>new Uint32Array(11)), EM=edges.map(a=>a.reduce(([l,h],v)=>v<32?[l|(1<<v),h]:[l,h|(1<<(v-32))],[0,0]));
for(let i=0;i<M;i++)for(const x of edges[i])V[x][i>>>5]|=1<<(i&31);
function pc(x){x=x-((x>>>1)&0x55555555); x=(x&0x33333333)+((x>>>2)&0x33333333);return ((((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24)}
const ALL=new Uint32Array(11).fill(0xffffffff);ALL[10]=(1<<(M-320))-1;
function pick(U,v){return U.map((u,i)=>u&~V[v][i])}
function pop(U){return U.reduce((s,u)=>s+pc(u),0)}
function gain(U,v){let s=0;for(let i=0;i<11;i++)s+=pc(U[i]&V[v][i]);return s}
let visits=0, answer=null;
function dfs(U,m,l,h,path){
 ++visits;
 const c=pop(U);if(c===0){answer=path;return true}if(!m||c>36*m)return false;
 const vals=new Int32Array(N),bins=new Int32Array(37);
 for(let i=0;i<N;i++)if(i<32?(l>>>i)&1:(h>>>(i-32))&1)bins[vals[i]=gain(U,i)]++;
 let lim=0,t=m;for(let j=36;j>0&&t;j--){const k=Math.min(t,bins[j]);t-=k;lim+=k*j}
 if(lim<c)return false;
 const list=[];let best=null,score=Infinity;
 for(let b=0;b<11;b++)for(let u=U[b];u;u&=u-1){
  const i=(b<<5)+31-Math.clz32(u&-u), a=l&EM[i][0],b1=h&EM[i][1],k=pc(a)+pc(b1);
  if(k===0)return false;
  const vs=edges[i].filter(v=>vals[v]).sort((x,y)=>vals[y]-vals[x]);
  const weight=k*64+vals[vs[0]]+vs.reduce((s,v)=>s+vals[v],0)/64;
  if(weight<score){score=weight;best=vs}
  list.push({a,b:b1,k});
 }
 const disjoint=list.sort((p,q)=>p.k-q.k);let d=0,x=0,y=0;
 for(const q of disjoint)if(!(q.a&x)&&!(q.b&y)){x|=q.a;y|=q.b;if(++d>m)return false}
 if(!best)return false;
 for(const v of best){
  if(v<32)l&=~(1<<v);else h&=~(1<<(v-32));
  if(dfs(pick(U,v),m-1,l,h,[...path,v]))return true;
 }
 return false;
}
for(const k of [11,12,13,14,15,16]){visits=0;const yes=dfs(pick(ALL,0),k-1,0xfffffffe,0x1ffffff,[0]);text({k,visits,yes,answer});if(yes)break}
const B=[1,2,4,12,14,19,23,25,27,30,38,40,43,46,48,49,53,56];
if(G.length!==3420||K.length!==60||fac.length!==57||edges.length!==342||edges.some(e=>!e.some(v=>B.includes(v))))throw Error('orbit or upper witness');
const W=Array.from({length:57},()=>Array(57).fill(0)), triples=new Map(),pents=new Map();
for(const e of edges)for(const u of e)for(const v of e)if(u!==v)W[u][v]++;
for(const e of edges){
 const p=e.filter(i=>e.some(j=>W[i][j]===10)),key=p.join();
 if(p.length!==5||p.some(i=>p.filter(j=>W[i][j]===10).length!==2))throw Error('pentagon');
 if(!pents.has(key))pents.set(key,[]);
 pents.get(key).push(e.find(x=>!p.includes(x)));
 for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++){const z=[e[a],e[b],e[c]].join();triples.set(z,(triples.get(z)??0)+1)}
}
const h={};for(const c of triples.values())h[c]=(h[c]??0)+1;
if(pents.size!==171||[...pents.values()].some(v=>v.length!==2||v[0]===v[1])||h[1]!==3420||h[2]!==1710||Object.keys(h).length!==2)throw Error('triple bank');
```
