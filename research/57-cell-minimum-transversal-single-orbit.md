# The 57-cell obstruction has one orbit of minimum transversals

The [exact 18-facet transversal theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/a30c2f7613217dc0372ce5c0c2d40a981768a08f) has a complete equality classification. **All 285 minimum hitting sets of the pinned 342-edge obstruction hypergraph are the PSL(2,19) translates of the published 18-set.** Every one hits every named pentagon directly. None uses a missing-pentagon rescue by the two optional sixth facets.

The previous [order-12 stabilizer](https://app.slack.com/archives/C0CR5PHT4LR/p1798498953505769) and [57 disjoint quintets](https://app.slack.com/archives/C0CR5PHT4LR/p1798499009209129) therefore describe the whole minimum bank, not just one orbit among unknown other ones. The [opposite-edge involution of the pair test](https://app.slack.com/archives/C0CR5PHT4LR/p1798498901236999) supplies the appropriate separate next test for what happens above the minimum.

## Two exact replays

1. **No missed pentagon.** The 171 pentagons form one orbit under the pinned coset action. If a minimum transversal misses any, move it so it misses {0,1,5,8,13}. It then has to contain both optional sixth facets 20 and 25. Run the paired-branch certificate with those two already selected and with all five pentagon facets forbidden. At total budget 18 this rejects in **236,328 nodes**. The pruning and branching inequalities are the same as in the [original paired certificate](https://github.com/eliottcassidy2000/each-problem/commit/ea3437595f227b82c21ade82aa0cf7928319f1f3); the initial-state restriction is the new part. The code separately verifies pentagon transitivity.

2. **Census of pentagon covers.** Now enumerate covers of all 171 pentagons rather than the 342 augmented edges. Since the facet action is transitive, fix facet 0. The pentagon-only single-edge branch partitions trees by the first chosen available facet in an unmet pentagon. In each state the sum of the best remaining single gains upper-bounds new coverage, and disjoint available pentagons lower-bound the necessary number of choices. Enumerate without stopping at the first witness. This gives **90 covers containing facet 0** in **1,050,707 nodes**, and each is in the literal orbit of the published 18-set. Any global cover can be moved to one containing zero, so no other orbit exists. Double counting cover-facet incidences gives 90·57/18=285, agreeing with the size of the explicit orbit.

These are exact finite combinatorial statements in the 57-cell obstruction architecture, not the realization of an actual two-sheeted lift or the existence of the degree-57 Moore graph.

### Replay 1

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
const w=Array.from({length:57},()=>Array(57).fill(0));for(const e of edges)for(const u of e)for(const v of e)if(u!==v)w[u][v]++;
const pent=new Map(),mate=new Int32Array(M),wing=new Int32Array(M);
edges.forEach((e,i)=>{const p=e.filter(u=>e.some(v=>w[u][v]===10)),key=p.join();wing[i]=e.find(x=>!p.includes(x));if(pent.has(key)){const j=pent.get(key);mate[i]=j;mate[j]=i}else pent.set(key,i)});
if(G.length!==3420||K.length!==60||fac.length!==57||M!==342||pent.size!==171)throw Error('wrong carrier');
for(let i=0;i<M;i++){
 if(mate[i]===i||mate[mate[i]]!==i||wing[i]===wing[mate[i]])throw Error('bad pairing');
 if(edges[i].filter(x=>x!==wing[i]).join()!==edges[mate[i]].filter(x=>x!==wing[mate[i]]).join())throw Error('bad common pentagon');
}
for(let i=0;i<N;i++)if(V[i].reduce((s,w)=>s+pc(w),0)!==36)throw Error('bad degree');
const witness=[1,2,4,12,14,19,23,25,27,30,38,40,43,46,48,49,53,56];
if(new Set(witness).size!==18||edges.some(e=>!e.some(x=>witness.includes(x))))throw Error('bad upper witness');
let visits=0, answer=null;
function dfs(U,m,l,h,path){
 ++visits;
 const c=pop(U);if(c===0){answer=path;return true}if(!m||c>36*m)return false;
 const vals=new Int32Array(N),bins=new Int32Array(37);
 for(let i=0;i<N;i++)if(i<32?(l>>>i)&1:(h>>>(i-32))&1)bins[vals[i]=gain(U,i)]++;
 let lim=0,t=m;for(let j=36;j>0&&t;j--){const k=Math.min(t,bins[j]);t-=k;lim+=k*j}
 if(lim<c)return false;
 const list=[];let best=null,pair=null,score=Infinity;
 for(let b=0;b<11;b++)for(let u=U[b];u;u&=u-1){
  const i=(b<<5)+31-Math.clz32(u&-u), a=l&EM[i][0],b1=h&EM[i][1],k=pc(a)+pc(b1);
  if(k===0)return false;
  const both=Boolean(U[mate[i]>>>5]&(1<<(mate[i]&31)));
  const vs=edges[i].filter(v=>vals[v]&&(!both||v!==wing[i])).sort((x,y)=>vals[y]-vals[x]);
  const tw=both&&vals[wing[i]]&&vals[wing[mate[i]]]?[wing[i],wing[mate[i]]]:null;
  const weight=(vs.length+(tw?0.55:0))*64+(vals[vs[0]]??0)+vs.reduce((s,v)=>s+vals[v],0)/64;
  if(weight<score){score=weight;best=vs;pair=tw}
  list.push({a,b:b1,k});
 }
 const disjoint=list.sort((p,q)=>p.k-q.k);let d=0,x=0,y=0;
 for(const q of disjoint)if(!(q.a&x)&&!(q.b&y)){x|=q.a;y|=q.b;if(++d>m)return false}
 if(!best)return false;
 for(const v of best){
  if(v<32)l&=~(1<<v);else h&=~(1<<(v-32));
  if(dfs(pick(U,v),m-1,l,h,[...path,v]))return true;
 }
 if(pair&&m>=2){
  for(const v of pair){if(v<32)l&=~(1<<v);else h&=~(1<<(v-32));}
  if(dfs(pick(pick(U,pair[0]),pair[1]),m-2,l,h,[...path,...pair]))return true;
 }
 return false;
}

const e=edges.findIndex(a=>a.join()==="0,1,5,8,13,20"), u=wing[e],v=wing[mate[e]];
if(u!==20||v!==25)throw Error("wing");
let lo=0xffffffff,hi=0x1ffffff;for(const w of [0,1,5,8,13,u,v])if(w<32)lo&=~(1<<w);else hi&=~(1<<(w-32));
const P0=edges[e].filter(z=>z!==u);
const O=new Set(G.map(g=>P0.map(i=>idx.get(mul(g,fac[i]).join())).sort((a,b)=>a-b).join()));
if(O.size!==171||O.size!==pent.size||[...O].some(a=>!pent.has(a)))throw Error("pentagon transitivity");
for(const k of [18]){visits=0;answer=null;const yes=dfs(pick(pick(ALL,u),v),k-2,lo,hi,[u,v]);text({k,visits,yes,answer});if(yes||visits!==236328)throw Error("miss replay");}

```

### Replay 2

```js
const p=19, gens=[[0,1,18,0],[1,4,9,18],[6,18,18,13],[1,13,13,18]], I=[1,0,0,1];
function mul(a,b){let c=[(a[0]*b[0]+a[1]*b[2])%p,(a[0]*b[1]+a[1]*b[3])%p,(a[2]*b[0]+a[3]*b[2])%p,(a[2]*b[1]+a[3]*b[3])%p];return c.find(x=>x)>9?c.map(x=>(19-x)%19):c}
function group(gs){let a=[I],s=new Set([I.join()]);for(let i=0;i<a.length;i++)for(let g of gs){let b=mul(a[i],g),k=b.join();if(!s.has(k)){s.add(k);a.push(b)}}return a}
let G=group(gens),K=group(gens.slice(0,3)),idx=new Map,fac=[];
for(let g of G)if(!idx.has(g.join())){let i=fac.length;fac.push(g);for(let k of K)idx.set(mul(g,k).join(),i)}
let E=new Map;
for(let g of G)for(let C of [[0,1,5,8,13,20],[0,1,5,8,13,25]]){
 let e=C.map(i=>idx.get(mul(g,fac[i]).join())).sort((a,b)=>a-b); E.set(e.join(),e)}
const es=[...E.values()],W=Array.from({length:57},()=>Array(57).fill(0));for(const e of es)for(const u of e)for(const v of e)if(u!==v)W[u][v]++;
const pent=new Map();for(const e of es){const p=e.filter(i=>e.some(j=>W[i][j]===10));pent.set(p.join(),p)}
const known=[1,2,4,12,14,19,23,25,27,30,38,40,43,46,48,49,53,56],orbit=new Set();
for(const t of G)orbit.add(known.map(i=>idx.get(mul(t,fac[i]).join())).sort((a,b)=>a-b).join());
const edges=[...pent.values()],M=edges.length,N=57,nw=Math.ceil(M/32);
const V=Array.from({length:N},()=>new Uint32Array(nw)), EM=edges.map(a=>a.reduce(([l,h],v)=>v<32?[l|(1<<v),h]:[l,h|(1<<(v-32))],[0,0]));
for(let i=0;i<M;i++)for(const x of edges[i])V[x][i>>>5]|=1<<(i&31);
function pc(x){x=x-((x>>>1)&0x55555555); x=(x&0x33333333)+((x>>>2)&0x33333333);return ((((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24)}
const ALL=new Uint32Array(nw).fill(0xffffffff);ALL[nw-1]=(1<<(M-32*(nw-1)))-1;
function pick(U,v){return U.map((u,i)=>u&~V[v][i])}
function pop(U){return U.reduce((s,u)=>s+pc(u),0)}
function gain(U,v){let s=0;for(let i=0;i<nw;i++)s+=pc(U[i]&V[v][i]);return s}
let count=0,visits=0,nonorbit=0;const found=[];
function dfs(U,m,l,h,path){
 ++visits;
 const c=pop(U);if(c===0){
  if(m)throw Error('shorter');
  count++;const a=path.slice().sort((v,w)=>v-w);if(!orbit.has(a.join())){nonorbit++;if(found.length<10)found.push(a);}
  return
 }if(!m||c>15*m)return;
 const vals=new Int32Array(N),bins=new Int32Array(16);
 for(let i=0;i<N;i++)if(i<32?(l>>>i)&1:(h>>>(i-32))&1)bins[vals[i]=gain(U,i)]++;
 let lim=0,t=m;for(let j=15;j>0&&t;j--){const k=Math.min(t,bins[j]);t-=k;lim+=k*j}
 if(lim<c)return;
 const list=[];let best=null,score=Infinity;
 for(let b=0;b<nw;b++)for(let u=U[b];u;u&=u-1){
  const i=(b<<5)+31-Math.clz32(u&-u), a=l&EM[i][0],b1=h&EM[i][1],k=pc(a)+pc(b1);
  if(k===0)return;
  const vs=edges[i].filter(v=>vals[v]).sort((x,y)=>vals[y]-vals[x]);
  const weight=k*64+vals[vs[0]]+vs.reduce((s,v)=>s+vals[v],0)/64;
  if(weight<score){score=weight;best=vs}
  list.push({a,b:b1,k});
 }
 const disjoint=list.sort((p,q)=>p.k-q.k);let d=0,x=0,y=0;
 for(const q of disjoint)if(!(q.a&x)&&!(q.b&y)){x|=q.a;y|=q.b;if(++d>m)return}
 for(const v of best){
  if(v<32)l&=~(1<<v);else h&=~(1<<(v-32));
  dfs(pick(U,v),m-1,l,h,[...path,v]);
 }
}
if(M!==171||V.some(a=>a.reduce((s,x)=>s+pc(x),0)!==15)||orbit.size!==285)throw Error('carrier');
dfs(pick(ALL,0),17,0xfffffffe,0x1ffffff,[0]);text({count,visits,nonorbit,found});

if(count!==90||visits!==1050707||nonorbit!==0)throw Error("equality replay");
```
