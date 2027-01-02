# S164: exact anisotropic threshold homotopy and mixed taut defects

The [S164 source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47311-L47335) and its [actual program](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_kernel_homotopy_boundary_defect_codex_s164.py) record time-translation support radius and isolated taut points. Here we instead vary the individual safety thresholds. These are different homotopies, and the new result gives a literal exact piecewise-linear response, including simultaneous strict intervals and isolated atoms.

Let positive distinct integer clocks be V and initial threshold h=1/14. Let each clock v have threshold h-δ_v, with signed independent perturbations δ_v (negative tightens). Define safety as the closed inequality ||vt||≥h−δ_v; length equals strict-safe length since boundaries are finite and all thresholds stay in (0,1/2).

## Event chamber and exact formula

Write all baseline endpoints e=(j+s h)/v modulo 1, with sign s=+1 for exit from danger into safety and s=−1 for entrance. After perturbation e moves by −s δ_v/v. For distinct original endpoint positions x,y let dist(x,y) be circular distance. For their labels (u,s),(v,r), the maximum relative displacement in an ℓ∞ perturbation ball of radius E is E R, where R=1/u+1/v for different clocks and R=|s−r|/u for the same clock. Discard R=0. Define

    E*=min(h,1/2-h, min_{x≠y,R>0} dist(x,y)/R).

For |δ_v|<E*, no distinct endpoint clusters can meet or exchange cyclic order. This is the sharp radius for the full marked event order (up to the restriction on valid thresholds), since the minimizing pair can move toward one another by the stated maximum. It is not necessarily the largest radius for preserving the particular safety-measure formula.

At a cluster x let L_x be all exiting clocks and R_x all entering clocks. When no inactive clock is dangerous at x, determine the local safe gap by requiring all exiting endpoints to have passed and all entering endpoints not to have passed. Its left edge is x−min_{v∈L_x} δ_v/v and right edge is x+min_{v∈R_x} δ_v/v, where only the applicable direction is used.

Let (a,b) run over baseline strict-safe components, with circle lengths b−a interpreted positively. Let t run over baseline isolated weak-safe points (taut). Exact perturbed safe mass is

    μ(δ) = Σ_(a,b) [b−a + min_{v∈L_a}δ_v/v + min_{v∈R_b}δ_v/v]
           + Σ_t max(0, min_{v∈L_t}δ_v/v + min_{v∈R_t}δ_v/v).

This includes strict intervals whose closures share endpoints: movement inside same cluster can open a new gap only if all inactive constraints are safe and both types occur; a baseline strict gap cannot have a dangerous entering endpoint at its left or a dangerous exiting endpoint at its right. Proof: every open cell between distinct clusters retains its covering status until they collide, and all changes within each cluster are governed by the literal active inequality bounds above. A cluster with an inactive dangerous clock cannot emit safety because its endpoints are in other, noncrossing clusters. A baseline positive cell stays positive. Isolated taut atoms may open or stay closed depending on the sign of the displayed maximum.

## AP, GW and mixed K33

The six unit taut points for AP and GW (12→24) have the three unordered active pairs (1,13),(3,11),(5,9) twice each, as already recorded in S164. For both systems, throughout their common event chamber,

    μ(δ)=2 Σ_{(u,v)=(1,13),(3,11),(5,9)} (δ_u/u+δ_v/v)_+.

Uniform loosening δ_v=ε>0 therefore gives exactly 23324ε/6435, with zero response for uniform tightening. No first-order response comes from even clocks or clock 7, and the complete anisotropic response is the same for AP and GW. Their full marked event radii differ:

| system | E* | collision attaining radius (clock, index, sign) |
|---|---:|---|
| AP | 1/350 | (12,0,-1) and (13,0,-1) |
| GW | 1/490 | (11,5,1) and (24,11,1) |
| K33 12→36 | 1/602 | (7,2,-1) and (36,10,-1) |

For K33 the six same taut points survive while two positive components contribute baseline 1/1260. S164's displayed taut count zero for this positive packet therefore must not be interpreted as absence of isolated weak-safe points. This corroborates the earlier [all-height one-hole taut compiler](https://github.com/eliottcassidy2000/each-problem/commit/141346db891f2be2620880834efb9b4d68ebefc8), which identifies the six isolated core points retained whenever 14 does not divide the inserted speed. In a homotopy ledger, strict support radius and boundary atoms are independent fields, not mutually exclusive routes.

## Exact replay

A fixed 100000 threshold denominator and common integer circle denominator are used. The code enumerates all baseline endpoint clusters, compares literal perturbed sweeps to the formula for 500 deterministic pseudo-random anisotropic perturbations per system, and checks the resulting mass exactly (1500 comparisons). Chosen maximum numerator perturbations 285, 204, 166 are strictly below the respective chamber radii multiplied by 100000.

```js
console.log((()=>{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const D=100000n;let state=1234567;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
function audit(V,cap,N){V=V.map(BigInt);let H=14n*D*V.reduce(lcm,1n),mod=a=>(a%H+H)%H;
function events(z){let arr=[];for(let i=0;i<V.length;i++){let v=V[i];for(let j=0n;j<v;j++){for(let s of [-1n,1n])arr.push({x:mod((14n*j*D+s*(D-14n*z[i]))*(H/(14n*D*v))),i,s})}}arr.sort((a,b)=>a.x<b.x?-1:a.x>b.x?1:0);let E=[];for(let e of arr){if(!E.length||E.at(-1).x!==e.x)E.push({x:e.x,L:[],R:[]});E.at(-1)[e.s===1n?"L":"R"].push(e.i)}
let c=V.length;for(let e of E){e.left=c;c+=e.R.length-e.L.length;e.right=c}if(c!==V.length)throw Error("cycle");return E}
let z0=V.map(v=>0n),E=events(z0);
let taut=E.filter(e=>e.left===e.L.length&&e.right===e.R.length&&e.L.length&&e.R.length);
let gaps=E.flatMap((e,i)=>e.right===0?[[e,E[(i+1)%E.length]]]:[]);
function live(z){let e=events(z);return e.reduce((a,b,i)=>a+(b.right===0?mod(e[(i+1)%e.length].x-b.x):0n),0n)}
function min(xs){return xs.reduce((a,b)=>a<b?a:b)}
function pred(z){let h=i=>z[i]*(H/(D*V[i])),t=0n;for(let [a,b] of gaps)t+=mod(b.x-a.x)+min(a.L.map(h))+min(b.R.map(h));for(let e of taut){let m=min(e.L.map(h))+min(e.R.map(h));if(m>0n)t+=m}return t}
for(let j=0;j<N;j++){let z=V.map(v=>BigInt(rng()%(2*cap+1)-cap));if(live(z)!==pred(z))throw Error("mismatch "+j)}
return{taut:taut.length,gaps:gaps.length,checks:N,baseline:String(live(z0)),H:String(H)}}
return [audit(Array.from({length:13},(_,i)=>i+1),285,500),audit([...Array.from({length:11},(_,i)=>i+1),13,24],204,500),audit([...Array.from({length:11},(_,i)=>i+1),13,36],166,500)];
})())
```

The radii above were found by minimizing the exact rational pair formula over the literal labelled event lists. No numerical approximation is needed. This local threshold theorem does not establish LRC14 for all clocks, nor does it license smoothing beyond the declared event chamber.
