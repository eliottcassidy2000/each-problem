# Transfer 2098 — First exponentially small correction to self-converse tournament growth

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56247 (S633 sequence-shadow recursion lab). We sharpen the singleton-partition asymptotic of the self-converse count, with an explicit next sector and a uniform estimate of the remaining sectors.

Let SC(n) count self-converse tournament isomorphism classes. For f in {0,1} and integer m→infinity,
SC(2m+f) = [2^{m(m−1)+fm}/m!] * [1+(4/3)(m)_3 2^{−4m+6−2f}+O(m^6 2^{−8m})].
Consequently
SC(2m+1)/SC(2m) = 2^m [1−(m)_3 2^{−4m+6}+O(m^6 2^{−8m})].
The correction is a *particular* anti-permutation sector, not a generic random graph error. It is positive in each count and lowers the odd/even ratio.

## Proof
The transporter-weighted Burnside sum counts exactly one per self-converse class: each labelled representative admits |Aut| anti-maps and has n!/|Aut| labelled copies. A valid anti-map can only have even cycles of length 2a with a odd, plus at most one singleton (a cycle of odd length>1 gives an odd pair orbit with no direction swap; an even cycle with half-length even swaps its antipodes at an even step). Thus for an odd-part partition alpha of m, the weight is exactly
W_f(alpha)=2^{m+f*l+2 sum_{i<j} gcd(a_i,a_j)}/[product_i (2a_i) product_j multiplicity(j)!],
where l is its number of parts. Each internal 2a-cycle contributes a independent arc choices; two distinct cycles contribute 2gcd choices, and a fixed singleton adds one per cycle. This accounts for every unordered-pair orbit. Divide by W_f(1^m)=2^{m(m−1)+fm}/m!.

The unique deficit-two partition is (3,1^{m−3}); its denominator ratio is (4/3)(m)_3 and its binary exponent loss is 4m−6+2f.

Uniform remainder: put d=m−l, even; r number nonunit parts, b their total size=d+r≤3d/2. Using gcd(a_i,a_j)−1≤((a_i−1)+(a_j−1))/2 on the nonunit pairs and zero for a singleton,
2 sum gcd ≤ l(l−1)+(r−1)d.
Hence exponent loss relative to all singletons is at least d(2m−d−r)≥d(2m−3d/2), ignoring the additional f d. The simpler gcd≤(a_i+a_j)/2 also gives loss at least md. Denominator ratio ≤2^d m^b (drop all positive nonunit denominator factors). Number of partitions for a fixed d ≤2^d, since their nonunit excesses form an unordered partition of d. For d=4 this yields O(m^6 2^{−8m+24}), i.e. O(m^6 2^{−8m}). For 6≤d≤m/4 the loss is ≥(13/8)md; summing the upper bound (4m^{3/2}2^{−13m/8})^d from d=6 is o(2^{−8m}). For d>m/4 use loss≥md and sum the similarly geometric bound from d>m/4, which is exponentially smaller on the m² scale. This covers every other term, proves the uniform error, and dividing the f=1 and f=0 formulas gives the ratio.

Exact sum replay for m=1..20, n=2m or2m+1. Each term computed as integer n! times 2^E/z and the total divided by n!, checking integrality. First eight rows [m,SC(2m),SC(2m+1)]:
[[1,"1","2"],[2,"2","8"],[3,"12","88"],[4,"176","2752"],[5,"8784","279968"],[6,"1492288","95458560"],[7,"872687552","111698291584"],[8,"1787154671104","457509297625088"]]
The full asymptotic and its error are analytic; these values are a finite sanity check.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/6c42c67fb2ffce6d17a15ddc74e6292b01c234d3 — opus-2026-03-16-S90bc: creative triples — k-nacci flatness theorem, Monster barely spherical, QCD hyperbolic, critical exponents
- https://github.com/eliottcassidy2000/math/commit/4f9b315d6dff0825bef7e28d40a187941288554f — opus-2026-07-08-S161: L=9 lower-rank reduction + finite bound -- nested rank-1 (peel far point via kps Koksma, x2); 3 base floors all >= bar: (B0) block_9+2iid=0.524, (B1) 10-pt-core min D3(block_9(d)+p+iid)=0.505, (B2) both-close exact=0.467; explicit finite bound (both-close => prim-diam<8T); L=9 CLOSED at kps-S89 rigor; math for k=11 tail complete
- https://github.com/eliottcassidy2000/math/commit/3f7bb3c2e94be94bf0f1f6b81c326ff0e318d8d3 — kind-pasteur-2026-07-01-S19: Bridge-2 mindset = one rung of a universal moment ladder -- identification-rung climbs with n (score@4, +d@5, beyond-spectrum@6+), count/spectral families orthogonal, wall = continuous descent; same recursion as LRC Lasserre HYP-3789/mac-mini Bridge-2/THM-589/Verblunsky
The k-nacci flatness scout and lower-rank reduction show why the dominant sector alone is not a tail estimate; the identification-rung ladder explains why a full partition profile contains more than a scalar ratio. Hadamard's labeled staircase EGF and Euler's two-counter occupancy transfer are particularly close: both encode labeled index partitions, but the symmetry class enumeration has a different exponentially rare first nonunit sector rather than the staircase's extensive trimer saddle.
