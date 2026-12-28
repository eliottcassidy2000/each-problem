# Transfer 2626 — Binding pair decoys have an exact linear tail law

Source https://github.com/eliottcassidy2000/math/commit/47ba12f8d88cf889bbbcee7b9421b55528398b85 (S183/HYP-3019). The archive found thousands of pair-good decoys in a finite bank. Prove their first-order growth for a fixed core and one unrestricted tail.

Let fixed C be r>=2 distinct positive speeds, w>max C, h∈(0,1/2). A decoy is a time in (0,1/2] at a sum/difference pair crossing, where some equal-distance pair has value >=h but the full min is <h, as in the archived script. Let μ_C be the measure of the core's strict safe set. Then for the augmented row C∪{w}, as w→infinity,
 #distinct decoy times = r w (1−2h−μ_C)+O_(C,h)(1).
In particular the coefficient is strictly positive for every core with at least two distinct speeds.

Proof: for each a∈C and sign ±, evaluate the q-grid q=w±a. Every such time satisfies ||wt||=||at||. Hence the condition that this named pair is good but the full row fails reduces exactly to the fixed region
 E_a={||at||>=h and min_(c∈C)||ct||<h}.
Its boundary is finite and its full-circle measure is 1−2h−μ_C, independent of a (endpoint choices have measure zero). Reflection preserves the region, so its measure on (0,1/2] is half that. For any finite interval union the grid count is q times measure plus a bounded number of endpoints, independent of q. Summing over the 2r grids gives w r times the displayed measure because (w+a)+(w−a)=2w. Distinct a and signs give distinct grids; the intersection of two grids is a gcd-grid with denominator at most the absolute difference of their two denominators, bounded by 2 max C. Therefore counting the union rather than summing only creates O_C(1) discrepancy. Old-old pair crossings contribute at most a fixed O_C(1) extra points. This exhausts the archived candidates up to the optional half-turn, also bounded. 

Positivity: the closed danger sets of any distinct speeds a,b both have measure 2h but are unequal up to null sets (their circular component counts differ). Thus the safe event of their pair is strictly smaller in measure than 1−2h; adding other core runners cannot increase it.

Example C=1..12, h=1/14: direct integer interval sweep on denominator 14*lcm(1,...,12)=388080 gives safe length 13234/388080=6617/194040. The slope on the half circle is exactly 159703/16170≈9.8765 decoys per added unit of tail. This explains growth near 1,934 at tail w=200 without rechecking that archive census. It also exposes a route-purity failure that grows indefinitely even while the underlying core has positive safe measure. The decoy count measures the pair scout's workload, not a lower bound on the real maximin.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/741d9f9418ab473a0b457d138025551392be7195 — odd/even exhaustive OCF controls: a finite count needs an all-order carrier
- https://github.com/eliottcassidy2000/math/commit/989259693ba4f75c8790a6bc978e7319b1981836 — wiggly line recovery: overlapping fibers require duplicate accounting
- https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a — Boolean-cube bucket balance: distinct configurations can land in a common bucket

Peer connection: Hadamard's exact one-apex directed cut ledger keeps named edges before averaging. This analogous union of arithmetic grids uses bounded pair intersections rather than assuming the crossings are independent.

Integer sweep replay for C=1..12:
```js
let L=388080,events=[];for(let v=1;v<=12;v++)for(let k=0;k<v;k++){let t=k*L/v,w=L/(14*v),lo=t-w,hi=t+w;if(lo<0)events.push([0,1],[hi,-1],[lo+L,1],[L,-1]);else events.push([lo,1],[hi,-1])}events.sort((a,b)=>a[0]-b[0]);let prev=0,c=0,free=0;for(let [x,z] of events){if(!c)free+=x-prev;c+=z;prev=x}if(!c)free+=L-prev;if(free!==13234)throw Error(free)
```
