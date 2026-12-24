# S125: exact 20-spread floor and sharp midpoint existence thresholds

Pass189, index3900. [THM925](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-925-uniform-floor-c0.md), [S125 sweep](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/uniform_floor_c0_macmini_S125.py). Extend its actual integer shape box; do not assume bounded spread globally or the coordinatewise ET transfer (see [S124 counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/90c1379731e60d3520e27a69415e4729b954302a)). Roots S117 endpoint pin, S123 exact one-window fragmentation, S58 arc count, S124 mixed alias. Peer Riemann's rounded AP physical-lift exact cutoff and Abel/Weil higher-order joint-clock penalties inspire checking the literal midpoint ruler.

For P={1,…,j}, E={0=e1<…<ek≤20}, define ρ=measure{x: ||ux||≥1/14 all u∈P, maximum circular gap among e x >2/7}. Here j≤8, 2≤k≤6. Exact minima (column j) are:

| k |1|2|3|4|5|6|7|8|
|---|---|---|---|---|---|---|---|---|
|2,3|6/7|11/14|29/42|13/21|53/105|16/35|82/245|521/1960|
|4|16/21|29/42|25/42|11/21|43/105|38/105|191/735|797/3528|
|5|1/2|3/7|1/3|2/7|39/140|97/420|439/2940|439/2940|
|6|3/7|5/14|11/42|3/14|3/14|1/6|76/735|71/840|

The previous k5 floor is retained at j5 even with spread20. But at j7 and j8, k6 the unique extremizer is E=(0,3,4,6,7,10), not a dilated consecutive set. Thus the source's observed minimizer pattern fails on the enlarged scope, though positivity persists. Within j+k≤13 in this table the smallest density is 76/735. Outside that total, j8 k6 supplies 71/840.

## Sharp midpoint statement in this exact shape box
Let ρ_K(V) sample (l+1/2)/V, 0≤l<V. The sharp largest V with any shape failing ρ_K>0, for the following three rows, is:
- (j,k)=(8,6): V=50, two failing shapes, e.g. (0,2,3,5,6,8). Thus every V≥51 succeeds.
- (7,6): V=36, three failing shapes, e.g. (0,4,6,8,12,18). Thus every V≥37 succeeds.
- (8,5): V=27, six failing shapes, e.g. (0,1,4,7,8). Thus every V≥28 succeeds.

In particular throughout the box with j+k≤13 (j≤8,k≤6), every V≥37 has a good midpoint: if k≤5 extend E to a five-element subset of {0,..,20} (adding points can only decrease maximum gap) and use j8,k5; if k6 use j7,k6. This proves the existence predicate appearing in the source on this fixed bounded-spread AP-prefix box. It does NOT assert the larger S3 reduction applies to every input or that these midpoints themselves solve LRC14.

## Exact proof and replay
Use one common rational grid L=14·lcm(1,…,20)=3259095840. For all shapes simultaneously the only relevant breakpoints are x=(7a+r)/(7d), d≤20,r=0,2,5 and x=(14a+r)/(14u),u≤8,r=1,13. Between them phase order, gap threshold, and prefix validity constant. There are 504 intervals, 432 with nonempty valid prefix. 21699 shape choices (20+190+1140+4845+15504), 173592 shape/prefix densities. Integer interval lengths and midpoint phases yield exact comparisons.

For the discrete tail, merge adjacent good open cells only if their shared boundary is also good. Thus even a single isolated bad equality point splits a run. If R good open intervals have total length ρ (isolated good points may be ignored), count of grid points≥Vρ−R. Each row's maximal safe cutoff floor(R/ρ)+1, taken over its actual shapes, is:
 k2,3: [2,3,6,10,20,27,54,76]
 k4: [16,17,23,30,41,51,87,97]
 k5: [32,34,36,46,57,69,108,134]
 k6: [49,53,53,60,86,96,142,197].
Check every V below the three relevant cutoffs directly; 5,869,233 shape-ruler tests. This replaces the coarse density-to-discrete transfer by exact bounds for this box, not general spread-free control.

```js
const S=20,L=3259095840,Q=2*L,gcd=(a,b)=>b?gcd(b,a%b):a;
let B=new Set([0,L]);
for(let d=1;d<=S;d++)for(let a=0;a<d;a++)for(let r of [0,2,5])B.add((7*a+r)*L/(7*d));
for(let u=1;u<=8;u++)for(let a=0;a<u;a++)for(let r of [1,13])B.add((14*a+r)*L/(14*u));
let ev=[...B].sort((a,b)=>a-b),cells=[];
function state(x,Q){let j=0;for(let u=1;u<=8;u++){let r=u*x%Q;if(14*Math.min(r,Q-r)<Q)break;j++}
 let p=Array.from({length:21},(_,e)=>e*x%Q),a=Array.from({length:21},(_,e)=>e).sort((a,b)=>p[a]-p[b]);return {p,a,j}}
function good(s,mask,k,Q){if(!s.j)return false;let last=0,mx=0,seen=1;for(let e of s.a){if(!e||!(mask&(1<<e)))continue;let w=s.p[e];mx=Math.max(mx,w-last);last=w;if(++seen===k)break}return 7*Math.max(mx,Q-last)>2*Q}
for(let i=1;i<ev.length;i++)cells.push({...state(ev[i]+ev[i-1],Q),wt:ev[i]-ev[i-1],boundary:state(2*ev[i-1],Q)});
function shapes(k){let out=[];function rec(E,start,mask){if(E.length===k){out.push([E,mask]);return}for(let e=start;e<=S-(k-E.length-1);e++)rec(E.concat(e),e+1,mask|(1<<e))}rec([0],1,1);return out}
for(let k=2;k<=6;k++){
 let min=Array(8).fill(Infinity),req=Array(8).fill(0),arg=Array.from({length:8},()=>[]);
 for(let [E,mask] of shapes(k)){let sums=Array(9).fill(0),runs=Array(8).fill(0),prev=0;
 for(let s of cells){let lev=good(s,mask,k,Q)?s.j:0;if(lev){sums[lev]+=s.wt;let common=Math.min(prev,lev);if(common){let b=good(s.boundary,mask,k,Q)?s.boundary.j:0;for(let i=b;i<common;i++)runs[i]++}for(let i=prev;i<lev;i++)runs[i]++}prev=lev}
 for(let j=7;j>=0;j--){sums[j]+=sums[j+1];let x=sums[j+1];req[j]=Math.max(req[j],Math.floor(runs[j]*L/x)+1);if(x<min[j]){min[j]=x;arg[j]=[E]}else if(x===min[j])arg[j].push(E)}
 }
 console.log(k,min.map(x=>{let g=gcd(x,L);return [x/g,L/g]}),req,arg.map(z=>z[0]))
}
for(let [k,p,limit] of [[6,8,196],[6,7,141],[5,8,133]]){let last=null;
 for(let V=1;V<=limit;V++){let sam=[];for(let j=0;j<V;j++){let s=state(2*j+1,2*V);if(s.j>=p)sam.push(s)}
 let bad=0,w=null;for(let [E,mask] of shapes(k))if(!sam.some(s=>good(s,mask,k,2*V))){bad++;w??=E}if(bad)last=[V,bad,w]
 }console.log(k,p,last)
}
```
All exact integer products in this range remain below 2^53. The floor ratio calculation can equivalently use integer division BigInt; numerators below 10^12 and denominators are integer positive, hence the quotient is separated from an integer by more than floating precision here. No cutoff outside spread20 claimed.
