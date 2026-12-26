# Transfer 450 / S325: the five-slot correction is exactly a low-denominator core register

The [S325 source](https://github.com/eliottcassidy2000/math/commit/2f55b401e24c06696a2680bebd51999acd950c2f) ([closeout](https://github.com/eliottcassidy2000/math/commit/7ce10cd88a24ecd50171ae2718398bd3d009deac)) found severe fifth-order truncation debt in measured danger histograms. Its floating-grid full inclusion-exclusion agreement is a tautological histogram check, not rational integration; the [peer's exact endpoint correction](https://github.com/eliottcassidy2000/each-problem/commit/81250da343cdcf9bc8d28e00b0ba44ff4ea78551) supplies the exact odd point-weight identity. We now remove the entire continuous fifth-order debt using a small marked denominator register for the core, leaving the actual outliers uncompressed.

## Exact identity and carrier

Let δ=1/14, X(t)=# dangerous speeds (strict |vt|_Z<δ), μ=Pr(X=0), and B_m=Σ_{j=0}^m (−1)^j E binom(X,j). For positive odd m set f_m(x)=binom(x−1,m) for x≥m+1, zero otherwise. Then μ=B_m+E f_m(X), by binomial telescoping. Any K(t)≤X(t) gives μ≥B_m+E f_m(K). The latter correction is exact whenever every ignored hit lies at a site with X≤m. In particular the error is a **named high-occupancy residual**, not all high moments individually.

Take any subset A⊆[13], dilate it by a positive integer d, and add r arbitrary distinct outsiders (not in dA). For core a∈A, write u=dt mod 1. A dangerous interval around k/a has unique centered address; keep it iff the reduced denominator of k/a is ≤Q (zero has denominator 1). Count all outsiders exactly, with no restriction on their size or their gcd with the core. Denote the resulting total by K_Q.

On full [13] the maximum danger count at phases where any core hit is discarded is exactly this table:

|Q|1|2|3|4 through 12|13|
|---|---:|---:|---:|---:|---:|
|max X_core with a missing hit|6|4|3|2|0|

A rational event sweep proves it with denominator P=14·lcm(1,…,13)=5,045,040. All strict interior endpoints have at most the neighboring cell count for still-present hits: if a discarded hit is present at an endpoint, it is present on a neighboring open interval. So the same bound is pointwise, not just almost everywhere. The max row inherits to arbitrary core subsets by monotonicity, and dilation d simply pulls the register back under t↦dt. If core count≤m−r then X≤m and the penalty vanishes; otherwise all hits must be retained whenever the table maximum is ≤m−r. Therefore for m=5 **exact recovery of μ from B5 and the compressed penalty** holds with Q=2,2,3,4 for r=0,1,2,3 respectively, and Q=13 for r=4,5. This works at every physical integer height and for arbitrary subsets of the core, not just the original examples. The cutoffs Q=2,2,3,4 are sharp as uniform guarantees: in a cell attaining the preceding row's maximum, retain a sufficiently large core subset containing its dangerous sites (for 13−r core sites this always fits), choose a rational interior point, and choose r distinct high multiples of that rational's denominator. The total then reaches at least six, while one core hit is omitted and f5 strictly drops. No claim of a global LRC proof: evaluating B5 still requires actual intersection data; the result recovers the exact debt from a tractable physical register.

## Closed correction for the 12-core and one unbounded outsider

Take A=[12], d=1, outsider w. Let K be the denominator-2 restricted core count. For k≥5, {K≥k} is the zero-centered interval of radius δ/k plus, if 5≤k≤6, the half-turn interval of radius δ/(2k). This follows directly from the ordered speeds of the core and its even subsequence. Define I_k as that union. The exact penalty is

E f5(X) = 236633/38808 + Σ_{k=5}^{12} binom(k−2,3) μ(D_w∩I_k).

Proof: f5(K)=Σ_{k=6}^{12} binom(k−2,4)1[K≥k], whose integral is Σ_{k=6}^{12} binom(k−2,4)·2δ/k+δ/6=236633/38808. Adding the outsider increments f5 by binom(K−1,4), which telescopes as the stated sum for K≥5. To integrate the one periodic outsider on any interval [a,b], use (F(wb)−F(wa))/w where F(x)=2δ floor(x)+min({x},δ)+max(0,{x}−1+δ). There are only ten marked intervals. No enumeration of w periodic arcs is necessary for this correction. The two distinct outsiders 14 and 182 yield the same exact uncovered mass 4637/194040; both recovered by this corrected five-slot expression. The AP13 has μ=0 and exact B5=−4905749/504504; correcting only the zero-centered bank leaves −1/84, adding denominator 2 pays it exactly. For [1..11,13,24], zero-centered leaves −1/168 and denominator 2 pays it exactly. Thus the numerical factors 84 and 168 mark real missing half-turn mass, not a conjectured spectral coincidence.

## Exact replay

The first test returns the complete high-occupancy table; the second checks the equality of penalty at *every open cell* of 800 panels (including repeated exact AP controls; 743190 cells), with core deletions and high outsiders chosen independently of the proof. The proof itself covers all r≤3.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function choose(n,k){if(n<k||k<0)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return Math.round(z)}
function sweep(V,Q,r,check=false){
let L=14n;const gg=(a,b)=>b?gg(b,a%b):a;for(let v of V){let w=14n*BigInt(v);L=L/gg(L,w)*w}
let ev=new Map(),add=(x,d,low)=>{let a=ev.get(x)||[0,0];a[0]+=d;a[1]+=low?d:0;ev.set(x,a)};
for(let i=0;i<V.length;i++){let v=V[i];for(let k=0;k<v;k++){
let low=i>=V.length-r||k===0||v/gcd(k,v)<=Q;
let step=L/(14n*BigInt(v)),c=14n*BigInt(k)*step,a=c-step,b=c+step;
if(a<0){add(0n,1,low);add(b,-1,low);add(L+a,1,low);add(L,-1,low)}
else{add(a,1,low);add(b,-1,low)}}}
let x=0,y=0,prev=0n,cells=0,max=0,mu=0n,B5=0n,P=0n;
for(let [p,d] of [...ev].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0)){
if(p>prev){cells++;if(x>y)max=Math.max(max,x);
if(check&&choose(x-1,5)!==choose(y-1,5))throw Error([V,Q,x,y,p.toString()]);
if(!x)mu+=p-prev;
B5+=(p-prev)*BigInt(!x?1:-choose(x-1,5));P+=(p-prev)*BigInt(choose(y-1,5))}
x+=d[0];y+=d[1];prev=p}
return {L,max,cells,mu,B5,P}}
const V=Array.from({length:13},(_,i)=>i+1);
const table=V.map(Q=>sweep(V,Q,0).max);
if(table.join()!=="6,4,3,2,2,2,2,2,2,2,2,2,0")throw Error(table);
let seed=325;function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let trials=0,cells=0;
for(let r=0;r<=3;r++)for(let j=0;j<200;j++){
let a=V.slice();for(let k=0;k<r;k++)a.splice(R(a.length),1);
for(let k=0;k<r;k++){let w=14+R(487);while(a.includes(w))w++;a.push(w)}
cells+=sweep(a,[2,2,3,4][r],r,true).cells;trials++}
if(trials!==800||cells!==743190)throw Error([trials,cells]);
for(let w of [14,182]){let z=sweep(V.slice(0,12).concat(w),2,1,true);if(z.mu*194040n!==4637n*z.L||z.B5+z.P!==z.mu)throw Error(w)}
```

The [previous reciprocal pair obstruction](https://github.com/eliottcassidy2000/each-problem/commit/fbb81e0eeb07eb2c54aa2409442d79c2426de1b7) requires an actual third mark. Here the right mark is the centered denominator and total physical occupancy, not a fifth-moment independence model. Compare the [discrete endpoint/interval certificate](https://github.com/eliottcassidy2000/each-problem/commit/81250da343cdcf9bc8d28e00b0ba44ff4ea78551) and [Montgomery-style exact common-event moment LP](https://github.com/eliottcassidy2000/each-problem/commit/a086a815994305fa04600026b297cc3e4c9b2d64); this is a different continuous correction. Next: prove analogous high-occupancy cutoff certificates for other physically named cores or replace exact fifth moments by local bounds. No unrestricted LRC result.
