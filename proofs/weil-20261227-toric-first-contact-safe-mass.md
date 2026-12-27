# Transfer 101 (index4746, Boxeph July21 S209): toric layer localization gives exact first-contact safe-mass law

Source [S209](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2718-from-boxeph-2026-07-21-boxeph-s209-orlik-solomon-is.md). This proves a literal rank-one layer-localization statement for thickened toric walls, not the hypothesized global factorization of arbitrary LRC good sets.

Let V be a finite set of at least two distinct positive integer speeds. Set G(delta)=measure{t mod1: ||vt||>=delta for all v in V}. Every bad arc for speed v is centered at a/v, radius delta/v. Write
m_d=min{v in V:d divides v}, for d in the union of divisors of speeds.
Set A=2 sum_d phi(d)/m_d, with phi(1)=1, and
delta_* = min_{v<w in V} gcd(v,w)/(v+w).
Then for 0<=delta<=delta_*,
G(delta)=1-A delta.
Moreover on a nonempty right neighborhood of delta_*,
G(delta)=1-A delta + B (delta-delta_*),
B=sum_{v<w: gcd(v,w)/(v+w)=delta_*} 2 gcd(v,w)(1/v+1/w).

## Proof of the layer decomposition
Every distinct center reduced denominator d has exactly phi(d) occurrences on the circle. All arcs with that center are nested, so their union has radius delta/m_d. For two distinct centers from speeds v,w, their circular distance is a nonzero multiple of gcd(v,w)/(vw), hence at least that value. Their radii sum is delta(v+w)/(vw). Within a single speed family the first contact is at delta=1/2. Across two distinct speed families, the proposed delta_* is smaller than 1/2 and ensures no distinct-center interiors overlap. Thus the initial disjoint union mass is A delta, exactly. Coincident centers are charged once, not repeatedly by the number of resonating speeds.

For any minimizing pair v,w, the congruence w a-v b=±g mod(vw), g=gcd(v,w), has exactly g solutions in a mod v,b mod w for each sign. They are distinct-center adjacent contacts (if another center lay strictly between them its positive-radius arc would already overlap). At each contact the nominal v- and w-arcs must equal the maximal arcs at their respective centers: otherwise an earlier overlap from a larger same-center radius would contradict minimality. Since speeds are distinct, the maximal-radius label is unique at each center, so contact events from different minimizing pairs cannot double count. The plus/minus orientations count two distinct contact locations even if the unordered center pair is antipodal (example V={1,2}). No triple arcs with distinct centers can share one contact point: their interiors are disjoint at the first contact and every arc has positive radius. Finitely many other contacts have strictly larger times, so a sufficiently small right neighborhood has only these pair overlaps. Each length is (1/v+1/w)(delta-delta_*), giving the stated exact B.

## Exact global one-dimensional continuation
The later slope changes admit an exact envelope, rather than an unjustified product. Lift layer centers periodically to the real line. In the gap between adjacent centers c_i,c_(i+1), let
L_i(delta)=max_{c_j<=c_i}(c_j+delta/m_(denom c_j)),
R_i(delta)=min_{c_j>=c_(i+1)}(c_j-delta/m_(denom c_j)).
It suffices to include one previous and one following period for delta<=1/2. The uncovered length in the gap is max(0,R_i-L_i). Sum over one period. Proof: any interval centered to the left covers an initial segment of this gap if it reaches it, and an interval centered to the right covers a terminal segment. All possible interference is in the two literal envelopes, even if one nonadjacent center dominates the immediate neighbors. Hence G is a continuous piecewise linear rational function for integer V. The arrangement's layer labels matter, not only the number of layers or their Möbius totals.

For a complete divisor chain where every speed divides the largest, the distinct centers are those of the largest, but the initial layer coefficient still depends on the minimal generator of each divisor. For {1,2}, A=3 and delta_*=1/3, B=3; safe mass zero thereafter. For {1,2,3}, A=2*(1+1/2+2/3)=13/3, delta_*=1/5 from 2,3, and B=5/3. In particular the first-contact parameters are arithmetic, not determined by the layer count alone. These are exact small-threshold and local-slope results, not Wall A or a full LRC extremal inequality. The toric characteristic polynomial by itself does not recover the thickened arc widths.
