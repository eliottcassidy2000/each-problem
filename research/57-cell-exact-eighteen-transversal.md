# Exact transversal number 18 for the 57-cell six-facet obstruction orbit

For the fixed coset labels and all 342 translates of the six-facet obstruction used in the [spectral bound](https://github.com/eliottcassidy2000/each-problem/commit/f088f6369c4db7a171a8a2f169ddd92eba559a92), the transversal number is **18**. Use the [pinned orbit, witness, and 171 paired pentagons](https://github.com/eliottcassidy2000/each-problem/commit/965e6f80769d24282a5b25b2e1ea22b1390a8b1a) from the first exact bracket. This concludes the hitting-set question for this finite obstruction orbit, not the existence of a dodecahedral double cover with exactly eighteen failed facets, nor any question about existence of the degree-57 Moore graph.

## Excluding seventeen

Fix a selected facet 0 by transitivity. The node state, top-gain bound, and disjoint-available-sets bound are as in the first certificate. The additional branching uses a named paired pentagon: whenever both edges P∪{a}, P∪{b} remain uncovered, a completion must choose an available facet of P or, if it chooses none, it must choose both a and b. Order the common facets by available gain. For each branch select the first of them present in the completion and exclude those offered in earlier siblings. In the final branch exclude all these common facets and select a and b together; the branch is absent if either is unavailable or the budget is too small. When the mate is already covered, use ordinary one-edge branching. All choices reduce the budget by precisely the number of newly selected available facets.

With a total budget of seventeen the recursion visits **1,238,295 nodes** and rejects. The displayed eighteen distinct facets cover every translated obstruction. This proof uses exact set operations; it does not require solving or numerically approximating the spectral system.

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
for(const k of [17]){visits=0;const yes=dfs(pick(ALL,0),k-1,0xfffffffe,0x1ffffff,[0]);text({k,visits,yes,answer});if(yes||visits!==1238295)throw Error('search replay')}
```
