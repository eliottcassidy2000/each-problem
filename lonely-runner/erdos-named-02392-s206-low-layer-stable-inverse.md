# S206 — One low layer makes the whole runner lens injective (and stable)

[Source S206 comprehensive lens map](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46140) demands an explicit retained predicate and sidecar. [S205](https://github.com/eliottcassidy2000/each-problem/commit/d3b7d1a2bbadaf1c022c20c5a8e449aed550579d) showed that the whole strict body and roof at 1/14 can be identical for different named rows. Here a single ADAPTIVE-TO-HEIGHT lower threshold repairs every such collision, with explicit measurement tolerance.

## Global roof inverse

For a nonempty finite set V⊂positive integers, f_V(t)=min_{v∈V}||vt||. At reduced rational a/q, f_V(a/q)=0 iff there is a multiple of q in V. If so, in a sufficiently small neighborhood only those multiple speeds can attain the minimum: all other speeds have strictly positive distances at the center. Thus its one-sided cusp slope magnitude is min{v∈V:q|v}. The denominator q is an actual speed iff the cusp slope equals q. Every speed q supplies such a center at 1/q, with q=1 using the circle origin. This proves injectivity of the entire global roof including its zero germs. The strict-body roof of S205 omitted precisely these germs.

## One physical threshold is enough

Suppose V⊂{1,…,W}, W≥2. Observe the bad set Bρ={t in R/Z:f_V(t)≤ρ}. For any 0<ρ<1/(2W−1), arcs centered at DISTINCT reduced rationals from any speeds u,v≤W are disjoint. Indeed spacing of centers j/u,k/v is at least 1/(uv) (also on the circle); radii are ρ/u and ρ/v. For distinct speeds, ρ(u+v)<1 since u+v≤2W−1. For the same speed, consecutive centers have separation 1/u>2ρ/u. Arcs at a common center are nested, their union radius R=ρ/min{v:q|v}. Thus the exact components of Bρ are individual centered arcs. Reduce their midpoint to a/q; q belongs to V precisely when the component radius equals ρ/q. All V recovered from one threshold layer, without knowing a priori the count of speeds or their magnitudes below W. This is orthogonal to the high-threshold existence test: it is not an assertion that any finite fixed positive-margin bank over unbounded W suffices.

## Quantitative endpoint-noise recovery

Use the single layer ρ=1/(4W). Distinct centers with denominators≤W are separated by at least 1/W². The gap between two distinct components is at least
[1−ρ(u+v)]/(uv)≥1/(2W²).
For co-speed adjacent arcs the gap is (1−2ρ)/u≥1/(2W²). Each component length is at least 2ρ/W=1/(2W²). Suppose the measured cyclic start/end of each component is in error <δ=1/(16W²). Hence ordering, existence of gaps and component noncollapse are preserved; even components straddling 0 may be unwrapped locally. The estimated center and radius each have absolute error <δ. Nearest rational with denominator≤W identifies the center uniquely, since 2δ<1/W². To determine membership of its reduced denominator q, do NOT need full radius precision: if q∈V then R=ρ/q; otherwise min multiple≥2q gives R≤ρ/(2q). Threshold 3ρ/(4q) separates these with distance at least ρ/(4q)≥1/(16W²)>error. Return all observed denominators exceeding this radius threshold. The Θ(W^-2) endpoint tolerance is a constructive robust decoding scale, not claimed globally best.

The stronger task of recovering the minimum multiple itself by the radius requires finer distinction between consecutive possible speeds, roughly ρ/W²; denominator membership avoids this unnecessary precision. This is the same resource separation as the S202 ten-vs-seven physical read budget and Shannon S190 raw versus virtual Smith depth.

## S205 collision repair and finite control

B=AP13 minus{8,12} plus{16,24}, B'=B−24+12. They agree on all strict bars, owners and full roof at 1/14. At t=1/24, B has f=0, while B' has all speeds <24 and therefore f≥1/24. Already the layer 1/96 (W=24) separates them. At t=1/12 both have zero but cusp slopes 24 and 12 respectively. The missing sidecar is a zero-germ, not another high-threshold moment.

```js
let count=0;for(let W=2;W<=12;W++)for(let mask=1;mask<1<<W;mask++){
 let V=Array.from({length:W},(_,i)=>i+1).filter((v,i)=>mask>>i&1),mp=new Map;
 let gcd=(x,y)=>y?gcd(y,x%y):x;
 for(let v of V)for(let a=0;a<v;a++){let g=gcd(a,v),q=v/g,j=a/g,key=j+'/'+q;mp.set(key,Math.min(v,mp.get(key)||Infinity))}
 let D=[...new Set([...mp.entries()].filter(([k,v])=>+k.split('/')[1]===v).map(x=>x[1]))].sort((a,b)=>a-b);
 if(JSON.stringify(D)!==JSON.stringify(V))throw Error('inverse');count++
}console.log(count);
```
8177 raw subset controls; analytic component separation and noise estimates hold all W.

## Lens map transfer

[S198 private Farey arcs](https://github.com/eliottcassidy2000/each-problem/commit/9ccd67604c3c9d21e7aef7d6e80288ec270a0927), [S196 folded-distance observer](https://github.com/eliottcassidy2000/each-problem/commit/320db8a39edf28b3a56d2006d1404a2039254f4e), S57 timed observer-score divisor inversion: the lower layer stores rational center plus radius, not just arc counts. Riemann S257's fixed positive-margin no-finite-bank theorem is complementary: our layer and spatial tolerance both depend on W. Lagrange's commensurable/incommensurable inverse distinction similarly prices support-width gaps; ours is an explicit rational separation. The zero-germ lens is sufficient for identity, but proving strict high-threshold existence for arbitrary rows is still the conjectural task.
