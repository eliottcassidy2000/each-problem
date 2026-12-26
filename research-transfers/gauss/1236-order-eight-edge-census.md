# Transfer 1236 — Exact order-eight metagraph edge and score census

Source: https://github.com/eliottcassidy2000/math/commit/738d456140271628e9b95e05ff0d09a6d4c65432 (Opus March22 S192). The archived estimate was 89,000 edges at order 8. The exact count is **91,161**. It has **18,973** within-score edges and **72,188** cross-score edges. The raw physical neighbor degree reaches all 28 directions on some classes. These are simple edges, not Burnside edge orbits.

The efficient enumeration avoids a sweep over 2^28 labels. Every n-site tournament is obtained by adding a vertex with its arbitrary n−1 incidence bits to some representative of size n−1. Use canonicalization sorted by outdegree, then minimize the orientation mask over permutations inside equal-score blocks. This is an isomorphism canonical form: any isomorphism necessarily carries degree blocks to the same blocks, and every candidate order is enumerated. Thus generation is complete inductively. From each representative, flip each pair and canonicalize; deduplicate neighbor classes, remove own class, then handshake. For Hamilton grading, the exact last-vertex subset DP computes each class once, and the maximum width is counted without guessing a binomial formula.

Exact rows:
```
n V E within cross raw-loop raw-parallel maxdegree maxH-fiber
2 1 0 0 0 1 0 0 1
3 2 1 0 1 2 2 1 1
4 4 5 0 5 6 8 3 2
5 12 30 3 27 16 44 7 3
6 56 290 52 238 60 200 14 6
7 456 4086 834 3252 328 1076 21 15
8 6880 91161 18973 72188 3160 7158 28 49
```

Raw-loop = number of physical flips returning to own class, summed over a chosen canonical representative of each class. Raw-parallel = excess physical nonloop flips relative to number of distinct neighbor classes. Their sum yields MV−2E. Neither is an arc-orbit count. At n=8 the loss is 10,318, whereas the marked-orbit deficit D−2E=5,966. The latter already excludes some physical repetitions. This exactly separates the two quantities in S188.

For the largest H-fibers: n7 H91 has 15, versus predicted width10; n8 H345 has 49, versus predicted20. These counts are ordinary classes, not antichain widths. See Transfer 1237 for an asymptotic impossibility.

## Exact executable replay (JavaScript, no packages, n≤8)
The mask range is ≤2^28 so 32-bit bit operations are exact. All H counts are ≤8!, exact in a double. The run finished at n8; the per-class canonical cache reduces repeated flip computations.

```js
function ctx(n){let P=[],I=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){I[i][j]=I[j][i]=P.length;P.push([i,j])}let M=P.length;function arc(x,i,j){return ((x>>>I[i][j])&1)^(i>j?1:0)}function deg(x){let d=Array(n).fill(0);for(let k=0;k<M;k++)d[P[k][(x>>>k)&1?0:1]]++;return d}let C=new Map();function canon(x){if(C.has(x))return C.get(x);let d=deg(x),q=Array.from({length:n},(_,i)=>i).sort((a,b)=>d[a]-d[b]),best=2**M;function rec(t){if(t===n){let z=0;for(let k=0;k<M;k++){let [a,b]=P[k];z|=arc(x,q[a],q[b])<<k}best=Math.min(best,z);return}for(let j=t;j<n&&d[q[j]]===d[q[t]];j++){let a=q[t];q[t]=q[j];q[j]=a;rec(t+1);a=q[t];q[t]=q[j];q[j]=a}}rec(0);C.set(x,best);return best}function H(x){let dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++){let z=dp[m*n+i];if(z)for(let j=0;j<n;j++)if(!(m>>j&1)&&arc(x,i,j))dp[(m|1<<j)*n+j]+=z}return dp.slice(((1<<n)-1)*n).reduce((a,b)=>a+b,0)}return {P,I,M,canon,H,score:x=>deg(x).sort((a,b)=>a-b).join(",")}}
let old=ctx(1),prev=[0],R=[];
for(let n=2;n<=8;n++){let c=ctx(n),A=new Set();for(let x of prev){let b=0;for(let k=0;k<old.M;k++){let [i,j]=old.P[k];b|=((x>>>k)&1)<<c.I[i][j]}for(let u=0;u<1<<(n-1);u++){let z=b;for(let i=0;i<n-1;i++)z|=((u>>>i)&1)<<c.I[i][n-1];A.add(c.canon(z))}}let r=[...A],N=0,W=0,L=0,D=0,max=0,hist=new Map(),sc=new Map(r.map(x=>[x,c.score(x)]));for(let x of r){let H=c.H(x);hist.set(H,(hist.get(H)||0)+1);let E=new Set();for(let k=0;k<c.M;k++){let y=c.canon(x^(1<<k));if(y===x)L++;else{if(E.has(y))D++;E.add(y)}}N+=E.size;max=Math.max(max,E.size);for(let y of E)if(sc.get(x)===sc.get(y))W++}let row={n,V:r.length,E:N/2,within:W/2,cross:(N-W)/2,loops:L,coll:D,maxDegree:max,top:[...hist].sort((a,b)=>b[1]-a[1]).slice(0,5)};R.push(row);console.log(JSON.stringify(row));prev=r;old=c;}
```

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3d50bdb0c90fbfa1e021ef24b379b7346dcef06f — opus-2026-07-07-S142: book cube = tiling cube; affine crossing-parity law (odd n invariant, even n on even chords, n=12 anomaly, 315 = C(14,4) mod 2); T-join repair theorem; mirror breaking n=8 (0/16 sigma-fixed, blue 20 > 18); crossing landscape descends to line metagraph; HYP-5052, reflection, log
- https://github.com/eliottcassidy2000/math/commit/58a34125640fcb80a8de6ab8e67004dcacaa6c79 — kind-pasteur-2026-03-14-S106c: what each number IS — multi-scale cycles, Mersenne bridge, Phi_3(5)=Phi_5(2)=31
- https://github.com/eliottcassidy2000/math/commit/6e133307857a88dc335528ee3c6159d9fe6a37d2 — codex-2026-06-04-S647: add triangular fixed tournament controls

The exact score-contact book and the prime-power multi-scale archive both motivate quotienting only after tracking named coordinates. The peer's neutral graph height test shows why the current within-score census is stronger than a total edge count but weaker than the whole geometry. This is a finite exhaustive enumeration, not an asymptotic extrapolation or a Hamilton extremizer claim.
