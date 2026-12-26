# Erdős #151 literal nine-matching chart: seven and eight expensive pairs eliminated

Retain physical pairwise edge-disjointness and distinct named balanced cuts for nine three-edge matchings on twelve sites. A pair is expensive if it has at least three common failed cuts; the [singleton classification](https://github.com/eliottcassidy2000/each-problem/commit/679e8886075e12c14e9b035f1c81cb11d6b1f544) proves no two-cut overlap. Under at most 36 physical repeat units, the [cheap-five exclusion](https://github.com/eliottcassidy2000/math/commit/ae4f07a1edeffd695099a6b37b7ce1ab37228009) gives alpha at most four in the expensive-pair graph. The [exact-six closure](https://github.com/eliottcassidy2000/each-problem/commit/38ba8bad5bfbc80a049cfdf90da93970e016dab7) and its [independent replay](https://github.com/eliottcassidy2000/each-problem/commit/15cc9a91f6ac633f60d66d81741602604857f596) give the starting lower bound seven.

**New bound: nine expensive pairs.** Every abstract seven- or eight-edge expensive graph with independence number at most four fails the literal 36-repeat test. Seven edges have exactly four abstract graphs:
- two triangles, a pair, and an isolate;
- a five-cycle and two pairs;
- a triangle with a length-two tail and two pairs;
- a triangle, a four-path, and a pair.

Eight edges give 20 abstract graphs. These abstract graphs are counted by generating connected components from a singleton, either adding a leaf or adding a missing internal edge. Every connected graph is reachable by first building a spanning tree. Exact adjacency canonicalization uses stable color groups to order the permutation search. Disjoint union in nondecreasing component order enumerates disconnected graphs once. Independence number is computed exactly by subset checks on each component, then summed.

## Physical compilation and counts

Pin a cheap pair (two prescribed nonadjacent roles in the expensive graph) to one of three labeled forms: alternating P7, or alternating P6+P2 with either role saturating P6. These exhaust the relabeling types for the ordered pinned roles because a color-preserving isomorphism of the union takes each role to its own color. The failed-cut masks are on all 462 unordered balanced cuts (take the shore containing vertex zero). Legal-pair classification uses literal mask intersection and exact edge masks, including checking the two cuts are distinct after folding.

At a partial stage with union F and paid repeat count d, any future role contributes at least min_M |F intersect F_M| over its current options; charge each role once when inserted, even if more masks later overlap it. Sum those minima across unassigned roles for a valid lower bound, and when inserting M actually add |F intersect F_M| and replace F by its union with F_M. Use the role with fewest surviving options. This is the [rolewise debt idea of the independent equality replay](https://github.com/eliottcassidy2000/each-problem/commit/15cc9a91f6ac633f60d66d81741602604857f596) on fully enumerated expensive graph types; no folded near-degree, harmonic price or exterior tree constraints are used.

```
expensive edges      2     3      4     5    6   7  8  9 assigned menus
7 (12 pins)         12  1360  18655   698    0   0  0  0
8 (60 pins)         60  6804  96988  6412  140   0  0  0
```

The budget is on actual repeated occurrences, not on pair counts reinterpreted as distinct occurrences. The two extra expensive-pair strata are closed, not the entire nine-matching chart or unrestricted Erdős #151.

~~~js
function smallGraphs(N=9,max=7){
function canon(A){const n=A.length;let c=A.map(x=>x.toString(2).replace(/0/g,'').length);
for(let i=0;i<n;i++){const labels=A.map((m,j)=>String(c[j])+':'+c.filter((_,k)=>m>>k&1).sort((a,b)=>a-b).join(','));const ls=[...new Set(labels)].sort();const nc=labels.map(x=>ls.indexOf(x));if(new Set(c).size===ls.length){c=nc;break;}c=nc}
let o=Array.from({length:n},(_,i)=>i).sort((i,j)=>c[i]-c[j]);let best=Infinity;function rec(k,t){if(k===n){best=Math.min(best,t);return}for(let j=k;j<n&&c[o[j]]===c[o[k]];j++){[o[j],o[k]]=[o[k],o[j]];let v=t;for(let i=0;i<k;i++)if(A[o[i]]>>o[k]&1)v+=2**(k*(k-1)/2+i);rec(k+1,v);[o[j],o[k]]=[o[k],o[j]];}}rec(0,0);return n+':'+best;}
function alpha(A){let best=0;for(let b=0;b<1<<A.length;b++){let k=0,g=true;for(let x=b;x;x&=x-1){let i=31-Math.clz32(x&-x);k++;if(A[i]&b){g=false;break}}if(g)best=Math.max(best,k)}return best}
const levels=[new Map([['1:0',[0]]])];
for(let e=1;e<=max;e++){let next=new Map();function put(A){let k=canon(A);if(!next.has(k))next.set(k,A)}for(let A of levels[e-1].values()){let n=A.length;if(n<N)for(let i=0;i<n;i++){let B=A.concat(1<<i);B[i]|=1<<n;put(B)}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!(A[i]>>j&1)){let B=A.slice();B[i]|=1<<j;B[j]|=1<<i;put(B)}}levels.push(next);}
const items=levels.flatMap((L,e)=>[...L].map(([id,A])=>({id,A,e,a:alpha(A)}))),out=[];
function rec(k,left,edges,a,L){if(left===0){if(edges===0)out.push(L.slice());return;}for(let i=k;i<items.length;i++){let C=items[i];if(C.A.length<=left&&C.e<=edges&&a+C.a<=4){L.push(C);rec(i,left-C.A.length,edges-C.e,a+C.a,L);L.pop()}}}
rec(0,N,max,0,[]);return {levels:levels.map(x=>x.size),out};}
function lift7(graphs){
let cuts=[],hit=Array.from({length:12},()=>Array(12).fill(0n));
function pc(x){let n=0;for(;x;x&=x-1)n++;return n}
for(let z=1;z<4096;z+=2)if(pc(z)===6){let b=1n<<BigInt(cuts.length);cuts.push(z);for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)if(((z>>i^z>>j)&1)===0)hit[i][j]|=b}
const B=[],st=[], index=new Map();
function make(){let S=0,E=0n,F=(1n<<462n)-1n;for(const [i,j] of st){S|=1<<i|1<<j;E|=1n<<BigInt(i*12+j);F&=hit[i][j]}let o={S,E,F,e:st.map(x=>x.slice())};index.set(E,B.length);B.push(o)}
function gen(L){if(st.length===3){make();return}if(L.length<2*(3-st.length))return;let [a,...V]=L;gen(V);for(let k=0;k<V.length;k++){st.push([a,V[k]]);gen(V.filter((_,j)=>k!==j));st.pop()}}
gen(Array.from({length:12},(_,i)=>i));
function get(E){return index.get(E.reduce((v,[i,j])=>v|1n<<BigInt(i*12+j),0n))}
const root=get([[0,1],[2,3],[4,5]]),pins=[get([[1,2],[3,4],[5,6]]),get([[1,2],[3,4],[6,7]]),get([[0,6],[1,2],[3,7]])];
function kind(a,b){if(a.E&b.E||a.S===b.S||a.S===(4095^b.S))return -1;let v=a.F&b.F;if(!v)return 0;if(!(v&(v-1n)))return 1;return 2}
function pop(x){let n=0;for(;x;x&=x-1n)n++;return n}
const out=[];
for(const D of graphs)for(const id of pins){
const r=B[root],p=B[id],roles=Array.from({length:9},(_,i)=>i).filter(i=>i!==0&&i!==8);
if(D[0]>>8&1)throw Error("choose intercomponent pins");
const cand=roles.map(i=>B.filter(x=>{let a=kind(x,r),b=kind(x,p);return a>=0&&b>=0&&(a===2)===(!!(D[i]&1))&&(b===2)===(!!(D[i]>>8&1))}));
let ct=Array(10).fill(0), witness=null;
function rec(P,slot,F,d,history){
 ct[9-slot.length]++;if(!slot.length){witness=history.map(o=>o.e);return}
 let L=[],lower=0;for(let arr of P){let mn=100,R=[];for(let o of arr){let c=pop(F&o.F);if(c+d<=36){R.push([o,c]);if(c<mn)mn=c;}}if(!R.length)return;lower+=mn;L.push([R,mn]);}if(d+lower>36)return;
 let k=0;for(let i=1;i<L.length;i++)if(L[i][0].length<L[k][0].length)k=i;let u=slot[k],V=slot.filter((_,i)=>i!==k);
 for(const [a,c]of L[k][0]){if(d+lower-L[k][1]+c>36)continue;let Q=[];let ok=true;
 for(let j=0;j<L.length;j++)if(j!==k){const heavy=!!(D[u]>>slot[j]&1),R=L[j][0].filter(([b])=>{let t=kind(a,b);return t>=0&&(t===2)===heavy;}).map(([b])=>b);if(!R.length){ok=false;break}Q.push(R);}
 if(ok)rec(Q,V,F|a.F,d+c,history.concat(a));if(witness)return;
 }}
 rec(cand,roles,r.F|p.F,pop(r.F&p.F),[r,p]);out.push({D,pin:B[id].e,initial:cand.map(a=>a.length),ct,witness});}
return out;}
for(let m=7;m<=8;m++){
 const G=smallGraphs(9,m).out.map(L=>{let a=[],k=0;for(const C of L){a.push(...C.A.map(x=>x<<k));k+=C.A.length;} return a;});
 const z=lift7(G);
 console.log(m,G.length,z.reduce((s,v)=>s.map((n,i)=>n+v.ct[i]),Array(10).fill(0)),z.filter(v=>v.witness));
}
~~~
