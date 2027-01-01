# S86f: all-cardinality equal-gap boundary and sharp near-regular slope

Sources: [S86f log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50430-L50464), actual [LRCMaxGapPigeonhole.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCMaxGapPigeonhole.lean). The archived report imported the kernel for k<=6; the current pinned module also contains the seven-gap equality and strict-or-boundary split. We give a concrete paper event theorem and a sharp slope; no new Lean compilation or global LRC14.

Let E be q>=2 distinct integer offsets. Translate so 0 belongs to E, write E=gF for g=gcd(E)>0 and F primitive, width W=max F. Let M_E(x) be the largest cyclic spacing of their fractional phases.

## Exact equal-spacing set
Averaging gives M_E>=1/q at all x, with equality only when there are q distinct equally spaced phases. Since 0 is one phase this means q e x∈Z for all e and the phases realize every residue modulo q. By Bézout qg x∈Z. Write x=a/(qg) modulo 1. Equality occurs iff F is a complete residue set mod q and gcd(a,q)=1. Consequently the equality set is empty otherwise, and has exactly g phi(q) points per period when F is complete. In particular the concrete strict max-gap event has unit measure for |E|<=7 at threshold 1/7, with even pointwise strictness for |E|<7. This closes the stated small-cluster *measure observation*, not the remaining LRC hypotheses.

## Sharp local mass
Let D_E(t)=Leb{M_E(x)<=t}; scaling by g preserves measure, so work with F. By the [previous exact breakpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/48742d6b21828e6868a22ec1c4cf633661108ecf), all breakpoint heights have denominator <=2W. Thus at t=1/q the upper CDF is affine for 0<=epsilon<1/(2qW), and is zero throughout that collar if F is incomplete modulo q. If F is complete, for each a mod q with gcd(a,q)=1 put r=a^{-1} mod q, 1<=r<q. Order F cyclically by their residues after multiplication by a, and let d_j be the cyclic differences of offsets (wrap included). Near x=a/q, phases are distinct, all gaps =1/q+d_j h for small displacement h; put P_a=max d_j>0 and N_a=−min d_j>0. The positive and negative time components have lengths epsilon/P_a and epsilon/N_a. Therefore in the whole collar
D_E(1/q+epsilon)=epsilon S(F), S(F)=sum_{a unit mod q}(1/P_a+1/N_a).
One may extend from a sufficiently small epsilon by the breakpoint theorem. Both d_j and time direction are marked. Each d_j≡r mod q, hence P_a>=r and N_a>=q−r; thus the **sharp all-width slope**
S(F)<=sum_{r unit}(1/r+1/(q−r))=2 sum_{r unit}1/r.
Equality iff F is consecutive (up to translation), because the term r=1 forces every positive difference +1 and every negative difference 1−q, with exactly one negative by telescoping. Conversely consecutive offsets satisfy equality termwise. In particular q=7 maximum slope=2 H_6=49/10 independent of width. This rules out a stronger rate from arbitrary primitive shapes, and gives a precise uniform near-spacing budget for the boundary event. The nonprimitive equality case is an arithmetic progression of common difference g, not necessarily consecutive in literal E.

A joint concrete GP readout: if all other speeds are multiples g p with integer p, and GP requires distance of each p phase to Z >=1/(2q), then at equality x=a/(qg) every p is either exactly zero mod1 when q|p, or at distance>=1/q when q∤p. For sufficiently small epsilon (e.g. <= min(1/(2qW),1/(4q max |p|)) for nonempty P with positive max), the equality neighborhoods remain wholly outside GP if any q|p, and wholly inside GP otherwise. This follows because their time radii (in normalized slow coordinate) are at most epsilon. If P empty use full measure; if P contains speed0, safe event empty. Thus joint dense mass in the collar is precisely 0 or epsilon S(F) under these explicit hypotheses, not an independent-product estimate. This is a useful strict witness and equality event compiler for S86f's gap-to-measure step.

## Exact finite check
All 6,331 primitive anchored shapes contained in [0,14], q=2..7. Predicted slopes agree with direct cyclic-gap sublevel integration at epsilon=1/(4q*14), using 405,184 collision cells.
|q| shapes | complete | min nonzero slope | max |
|---|---:|---:|---|---|
|2|1|1|2|2|
|3|63|17|27/91|3|
|4|325|47|48/143|8/3|
|5|965|76|3875/6006|25/6|
|6|1981|72|48/143|12/5|
|7|2996|63|30233/25740|49/10|
At q7 minimum positive occurs at F={0,1,2,3,4,5,13}. All other 2933 primitive seven-site width14 shapes have no exact equality, nor positive dense mass in the collar. Not an unrestricted minimizer theorem.

~~~js
const W=14,gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,L=Array.from({length:W},(_,i)=>i+1).reduce(lcm,1),cuts=[...new Set(Array.from({length:W},(_,i)=>i+1).flatMap(d=>Array.from({length:d+1},(_,j)=>j*L/d)))].sort((a,b)=>a-b);let stats={},cases=0,cells=0;
function predicted(E,q){if(new Set(E.map(e=>e%q)).size!==q)return 0;let s=0;for(let a=1;a<q;a++)if(gcd(a,q)===1){let order=E.slice().sort((x,y)=>a*x%q-a*y%q),ds=order.map((e,i)=>order[(i+1)%q]-e);s+=L/Math.max(...ds)+L/(-Math.min(...ds))}return s}
function direct(E,q){let Q=4*q*W,T=Q/q+1,sum=0;for(let j=0;j<cuts.length-1;j++){let a=cuts[j],b=cuts[j+1],x=a+b,ph=E.map(e=>[e,Math.floor(e*x/(2*L)),e*x%(2*L)]).sort((a,b)=>a[2]-b[2]);let g=ph.slice(1).map((v,i)=>[v[0]-ph[i][0],ph[i][1]-v[1]]);g.push([ph[0][0]-ph.at(-1)[0],1+ph.at(-1)[1]-ph[0][1]]);let lo=a*Q,hi=b*Q;for(let [d,c] of g){let f=(T-c*Q)*L/d;if(d>0)hi=Math.min(hi,f);else lo=Math.max(lo,f)}sum+=Math.max(0,hi-lo);cells++}return sum}
for(let mask=1;mask<1<<W;mask++){let E=[0];for(let j=0;j<W;j++)if(mask>>j&1)E.push(j+1);let q=E.length;if(q>7||E.reduce(gcd,0)!==1)continue;let p=predicted(E,q),d=direct(E,q);if(p!==d)throw Error("mismatch");let s=stats[q]??={n:0,complete:0,min:Infinity,max:0,mins:[],maxs:[]};s.n++;if(p){s.complete++;if(p<s.min){s.min=p;s.mins=E};if(p>s.max){s.max=p;s.maxs=E}}cases++}
let frac=x=>{let g=gcd(x,L);return x/g+"/"+L/g};
for(let [q,s] of Object.entries(stats))console.log({q,n:s.n,complete:s.complete,min:frac(s.min),max:frac(s.max),mins:s.mins,maxs:s.maxs});console.log({cases,cells,L});
~~~
Three related archive ideas: [three-gap affine cell](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-565-lrc-apex-ruler-three-gap-lemma-rigorous.md), [J7 slope dichotomy](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/07-reflections/the-j7-uescape-closes-by-slope-dichotomy-deathstar-S15.md), [collision and breakpoint distinction](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/07-reflections/the-lemniscate-node-is-the-collision-and-the-arc-count-pigeonhole-opus-S169.md). As in the HN regular-wheel geometric corrections, equality requires the actual angular spacing, not merely a repeated color order. This proof uses finite arithmetic, not a new universal LRC result.
