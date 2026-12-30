# Intersecting the 3-adic chart with the Babai-Cameron involution obstruction

Prompted by [Euclid's full switching census](https://github.com/eliottcassidy2000/each-problem/commit/9739c977ec351e362ef8752063d2ca43522834b2) and our [two forbidden types](https://github.com/eliottcassidy2000/each-problem/commit/b78d0026b85027f804d50cb4bea9a80424eac824). For a normalized root-source tournament on n labeled positions, use bits of negative upper-triangular signs on 1..n-1. Chart eligibility is exactly absence of a prime five-card in these residual n-1 vertices, by the one-root theorem. The peer proved that every even-order switching stabilizer contains a fixed-point-free involution, so enumerating every perfect matching involution suffices for the failure flag.

For a permutation P, normalized output edge ij is the product of old signs P0,Pi ; Pi,Pj ; P0,Pj. Thus the action on rooted bits is affine over F2. Compute the fixed set for a specified involution by ordinary exact binary elimination, flag union over all perfect matchings. Adjacent transpositions generate the full S_n action; BFS gives literal switching classes. The fixed-point test and chart flag commute with relabeling. This avoids checking every permutation of each chart.

Results (complete through eight):
| n | chart rooted states | chart switching classes | failing chart states | failing chart classes | chart states fixed by any specified involution | all failing states |
|--:|--:|--:|--:|--:|--:|--:|
|2|1|1|1|1|1|1|
|4|8|2|8|2|4|8|
|6|760|4|520|3|40|640|
|8|205520|14|53200|6|656|355840|

At n=8 the six failing chart classes have orbit sizes 5040,20160,2240,20160,3360,2240, as measured by the literal affine action. The eight other chart classes have no fixing involution. The failing classes split three with one and three with three involutions per normalized board. The full n=8 chart orbit table with least integer representative, orbit size, involution count is:
[[0,5040,1],[2,13440,0],[4,40320,0],[8,20160,1],[12,40320,0],[136,13440,0],[144,13440,0],[151,4480,0],[152,13440,0],[167,13440,0],[175,2240,3],[272,20160,1],[792,3360,3],[4640,2240,3]].
This isolates SIX of the 27 full failing classes, versus 14 of 79 total classes. On rooted states failure is 53200/205520 in the chart versus 355840/2097152 overall. Chart membership is not the same as failure, nor does this finite comparison imply an asymptotic monotonicity.

## Standalone exact replay (JavaScript)
```javascript
console.log((function(){
const parity=x=>{x^=x>>>16;x^=x>>>8;x^=x>>>4;return 0x6996>>>(x&15)&1};
function pairs(n){let p=[];for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)p.push([i,j]);return p}
function affine(n,P){let ps=pairs(n),map=new Map(ps.map(([i,j],k)=>[i*n+j,k]));function edge(i,j){return [(Math.min(i,j)===0?0:1<<map.get(Math.min(i,j)*n+Math.max(i,j))),i>j?1:0]}return ps.map(([i,j])=>{let a=edge(P[0],P[i]),b=edge(P[i],P[j]),c=edge(P[0],P[j]);return [a[0]^b[0]^c[0],a[1]^b[1]^c[1]]})}
function apply(R,s){let out=0;for(let i=0;i<R.length;i++)out|=(parity(R[i][0]&s)^R[i][1])<<i;return out}
function invol(n){let p=Array(n);let sol=[];function f(left){if(!left.length){sol.push(p.slice());return}let i=left[0];for(let j of left.slice(1)){p[i]=j;p[j]=i;f(left.filter(x=>x!==i&&x!==j))}}f(Array.from({length:n},(_,i)=>i));return sol}
function fixed(R){let n=R.length,rows=R.map(([a,b],i)=>[(a^(1<<i)),b]);let piv=[];for(let [a,b] of rows){while(a){let j=31-Math.clz32(a);if(!piv[j]){piv[j]=[a,b];break}a^=piv[j][0];b^=piv[j][1]}if(!a&&b)return []}let free=Array.from({length:n},(_,i)=>i).filter(i=>!piv[i]);let z=[];for(let s=0;s<(1<<free.length);s++){let x=0;for(let i=0;i<free.length;i++)x|=((s>>i)&1)<<free[i];for(let i=0;i<n;i++)if(piv[i]){let [a,b]=piv[i];x|=(parity(a&x)^b)<<i}z.push(x)}return z}
function prime5(m){let B=Array.from({length:5},()=>Array(5).fill(0));let k=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){B[i][j]=(m>>k++&1)?-1:1;B[j][i]=-B[i][j]}for(let s=1;s<31;s++){let a=[];for(let i=0;i<5;i++)if(s>>i&1)a.push(i);if(a.length<2)continue;let ok=true;for(let j=0;j<5&&ok;j++)if(!(s>>j&1))for(let k=1;k<a.length;k++)if(B[j][a[k]]!==B[j][a[0]]){ok=false;break}if(ok)return false}return true}
let bad=Array.from({length:1024},(_,m)=>prime5(m));function choose(a,k){if(k===0)return [[]];if(a.length<k)return [];return [...choose(a.slice(1),k),...choose(a.slice(1),k-1).map(x=>[a[0],...x])]}let out=[];
for(let n of [2,4,6,8]){let ps=pairs(n),m=ps.length,cs=choose(Array.from({length:n-1},(_,i)=>i+1),5).map(a=>{let z=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)z.push(ps.findIndex(([x,y])=>x===a[i]&&y===a[j]));return z});function valid(s){for(let a of cs){let z=0;for(let i=0;i<10;i++)z|=(s>>a[i]&1)<<i;if(bad[z])return false}return true}let mask=(1<<m),marked=new Uint8Array(mask),fixedN=[],allF=new Uint8Array(mask);
for(let p of invol(n)){let xs=fixed(affine(n,p));let good=0;for(let s of xs){allF[s]=1;if(valid(s)){marked[s]++;good++}}fixedN.push(good)}
let generators=Array.from({length:n-1},(_,i)=>{let p=Array.from({length:n},(_,j)=>j);[p[i],p[i+1]]=[p[i+1],p[i]];return affine(n,p)}),seen=new Uint8Array(mask);let chart=0,cl=0,bcl=0,bt=0,allFail=0,orbits=[];for(let s=0;s<mask;s++){allFail+=allF[s];bt+=marked[s]>0?1:0;if(!valid(s))continue;chart++;if(seen[s])continue;cl++;if(marked[s])bcl++;let q=[s];seen[s]=1;for(let i=0;i<q.length;i++)for(let R of generators){let x=apply(R,q[i]);if(!seen[x]){if(!valid(x)||marked[x]!==marked[s])throw "bad orbit";seen[x]=1;q.push(x)}}orbits.push([s,q.length,marked[s]])}out.push({n,chart,classes:cl,failLabeled:bt,failClasses:bcl,fixedChart:[...new Set(fixedN)],allFail,allStates:mask,orbits})}
return out;
})());
```

The main classification comes from the prior forbidden-card theorem; this finite replay only addresses its intersection with the peer's stabilizer property. Transfer 702 retains the separate canonical prime-root grammar and padding gate. No general A000568, Chan-Pak or Babai-Cameron failure asymptotic is claimed for the chart alone.
