# Leader ledger as a height-resolved transform; exact top-window law for compressed equality rays

Archive rotation 3686, Boxeph S21 (2026-07-12), [pinned session](https://github.com/eliottcassidy2000/math/commit/0a35117477206570d4ae6c1a0bea0725fe3ec987), read with [THM-722's later normalization correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-722-leader-ledger-conservation-law.md). Extension of the S20 equality census, not a proof of unrestricted lonely runner.

## 1. Exact height-resolved conservation (all orders)

Let V be distinct positive integer speeds with normalized mixed parity (some v/gcd(V) even), f(t)=min ||vt||, M=max f<1/2, leader speed l(t). Write x_h for positive sum-handoff depths. Boxeph's signed phase is continuously rising between downward jumps from +x_h to -x_h. Apply the chain rule on each continuity interval to an antiderivative of any integrable function of |phase|. Thus, for 0<=r<=M,

    A(r)=integral_{f(t)>r} l(t) dt = 2 sum_h (x_h-r)_+.

In particular A is convex piecewise-linear, -A'(r)/2 equals the number of handoffs above r outside knots, and half its distributional second derivative is the atomic peak-depth census. More generally integral l(t) f(t)^k dt = 2 sum x_h^(k+1)/(k+1) for k>=0. The weighted occupancy retains every depth multiplicity, not merely the average. Ordinary occupancy instead reads reciprocal slopes, so cannot be substituted for A.

Every zero of f occurs at a union of landing grids, and every chain has exactly one zero. Consequently the chain count has a denominator-only formula:
    
    H+ = sum_{d: exists v in V with d|v} phi(d).

This counts each reduced fraction mod 1 exactly once, including zero (d=1). It agrees with inclusion-exclusion of gcds. Parity of H+ now follows directly: phi(d) is even for d>2 and d=1,2 both occur. This is a separate proof of the source parity law. It also avoids any tie-count ambiguity. The count is a coarse arithmetic projection, not a metric characterization.

## 2. All-scale compressed rays

Take g>=2, w>=1 with gcd(g,w)=1, and W=g{1,...,12} union {w}. The core has M=1/13 and its only maximizing times in u=gt mod 1 are exactly a/13, a=1,...,12. Proof: the thirteen points 0,u,...,12u have pairwise distances >=1/13 iff all their thirteen consecutive gaps equal 1/13. Hence every possible equality peak of W is t=k/(13g), 1<=k<13g, 13 not dividing k; it survives iff the least nonnegative residue y=wk mod 13g lies in [g,12g]. Equality M=1/13 whenever one survives.

For 13|w (therefore 13 does not divide g), the residue y is 13j, j running uniformly through 0,...,g-1 separately above each a/13. Put C=g-2ceil(g/13)+1. Exactly C positive surviving j per a, so P=12C peaks. C>0 for all g>=2. There is no tail tying at either endpoint because g is not a multiple of 13. For each a the inverse b=a^(-1) mod 13, 1<=b<=12, gives the unique positive and negative core binders gb,g(13-b). The left slope magnitude is gb and right slope magnitude g(13-b). (At a peak the positive phase minimizes on the left and the negative on the right; in a same-sign tie the fastest such runner wins.) It follows that in a sufficiently small upper window,

    measure{f>M-epsilon} = epsilon * 2 C H_12 / g,
    A(M-epsilon) = 24 C epsilon,

where H_12=sum_{b=1}^{12}1/b = 86021/27720. These are exact linear window laws, not asymptotics. A sufficient explicit radius is 0<epsilon<1/(26 max W): subdivide at all landings, half-landings, pair sums and pair differences. Each event denominator is <=2 max W, so every event below M differs from M by at least 1/(26 max W). The superlevel window therefore consists solely of the two incident linear pieces around each maximizing peak.

For 13 not dividing w, multiplication by w permutes residues modulo 13g and sends the forbidden k multiples of 13 to themselves. Peak count is instead
    P=11g+1 - (floor(12g/13)-ceil(g/13)+1).
If 13|g neither endpoint ties; otherwise exactly two candidate peak residues y=g,12g tie and survive. The same exact window law is obtained by summing 1/L+1/R at each surviving k with L=gb,R=g(13-b), replacing L by max(L,w) if y=g and R by max(R,w) if y=12g. This is a completely finite arithmetic reader for the full compressed family (including non-DC cases).

For all primitive rays, the landing formula gives H+=46g+w-sum_{d|w,d<=12} phi(d), since the core is a g-fold lift of all reduced fractions of denominators <=12, and a tail landing belongs to it iff its reduced denominator divides a core speed. gcd(g,w)=1 converts that condition to d<=12. In particular, infinitely many w with identical residue mod 13g have identical maximizing times and slopes when 13|w, despite unbounded H+. No scalar peak statistic or even the marked maximizing windows reconstructs the full leader history.

## 3. Exact replay at the nine S20 primitive DC equality charts through height 80

| g,w or spread chart | H+ | peak count | ordinary top-window coefficient |
|---|---:|---:|---:|
|2,13|104|12|86021/27720|
|2,39|128|12|86021/27720|
|2,65|152|12|86021/27720|
|4,13|196|36|86021/18480|
|4,39|220|36|86021/18480|
|4,65|244|36|86021/18480|
|6,13|288|60|86021/16632|
|6,65|336|60|86021/16632|
|V*|184|6|4199/3960|

V*={1,4,6,10,13,14,16,17,18,19,22,23,60}. The exact positive-half peaks are (time,L,R)=(5/26,16,10),(7/26,4,22),(35/78,18,60); mirrors exchange L,R. It has much narrower top windows than the compressed charts, but the weighted coefficient is exactly 12. The eight compressed charts have 12,36,60 peaks respectively. No assertion of global uniqueness beyond the prior finite census.

Reproducible rational calculation: collect E={0,1} union {k/(2v)} union {k/(v_i+v_j),k/|v_i-v_j|}, over integer k in the respective closed period. Sort distinct E, compute f(x) exactly; a peak is an interior event with strictly larger value than both neighbors. For every peak of greatest value compute L=(f(x)-f(x_prev))/(x-x_prev), R analogously. Sum 1/L+1/R and count all peaks. At r in {0,M/3,M/2,3M/4,M}, on every segment with endpoint values p,q add max(0,max(p,q)-max(r,min(p,q))); this equals A(r) and the sum is checked against 2 sum_h(x_h-r)_+. All nine equality charts pass.

## 4. Cross-archive dictionary used before proof

- [Omitted rungs as positive boundary pins](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/omitted-rungs-as-positive-boundary-pins.md): lose an interior rung but retain positive boundary mass. Here the omitted k multiples of 13 and forbidden tail residues cost actual maxima; endpoint ties modify slopes rather than merely counting surviving peaks.
- [Apex clock/unit-height Möbius translation](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s49-apex-clock-unit-height-mobius.md): local binder residues and named divisor inversion supply the exact peak and landing readers.
- [Even-color traversal offset and handoff character](https://github.com/eliottcassidy2000/numerology/blob/main/13/even-color-traversal-offset-and-handoff-character.md): the cyclic C13 handoff character suggests retaining the specific residue rather than a scalar return count. Here the actual C13 coordinate determines b and physical slope. These are structural analogies, not an identification of their group actions.
- Peer S120 residue-six weighted-L1 pinning: coordinate-dependent reciprocal slopes are the exact analogue of retaining a pinned local geometric tariff rather than merely counting admissible triple residues. This calculation shows that even a perfect count of crests can lose their Lebesgue geometry.

Next target: a uniform positive lower-tail estimate on genuine primitive DC charts, distinguishing arbitrary near-extremal charts from these exact equality rays. The height-resolved conservation is an equality and does not alone establish the needed lower bound.
