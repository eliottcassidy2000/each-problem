# Erdős #142: near-extremizers saturate the residue-only carry matching

The [Gibbs bank](https://github.com/eliottcassidy2000/each-problem/commit/6c5347be7a313aba4441b262e1b5df15606c08bc) and its [high-digit thickening](https://github.com/eliottcassidy2000/each-problem/commit/928a2dfa6eefd5649137627e9d9930b60ffc60fc) have a binary ternary bottom alphabet. Here we test the proposal to obtain the same bottom-alphabet obstruction by deleting a vanishing fraction from actual near-extremizers. On the good dyadic shells of the [partition stability theorem](https://github.com/eliottcassidy2000/each-problem/commit/79da22e28aff8d69513162c87d147251a088d2b2) this cannot work. More strongly, on the **relaxation to the full congruence alone**, a single physical near-extremizer admits essentially the maximum possible integral matching, uniformly for all unit target shifts.

## Exact modular tile

For odd q divisible by 3 and a unit t mod q, the congruence x+z−2y=t mod q has a perfect disjoint packing of oriented triples in Z/q iff 9 divides q. A perfect packing uses q/3 triples. Sum their differences modulo 3: the left side equals the sum of all residues modulo 3, namely 0; the right side is (q/3)t modulo 3. Thus 9 divides q. For sufficiency, use the following partition of the nine consecutive sites, written endpoint–center–endpoint:

    (0,1,3), (2,4,7), (5,6,8).

Every triple has integer difference exactly +1. Translate through adjacent nine-site blocks, then multiply by t mod q. This gives a genuine full matching, not just uniform fractional marginals. In the thickened ternary setup the target −1−6j is always a unit modulo 3^l; the tile works for every such target simultaneously as a family of packings.

## Lift to a near-extremizer, dropping integer carry magnitude

For any A contained in [N] with M elements, put p_a=|A∩(a mod q)|/M and let epsilon=TV(p,uniform). Put b=floor(M/q). Each residue triple can use the minimum of the three occupancy counts, capped at b, by taking distinct actual elements in its three residual classes. Relative to b per triple, total loss is at most sum_a (b−|A_a|)_+ ≤ M epsilon. No site can be reused because the residue triples partition the classes. Hence the integral packing number for the modular relation alone is between

    max(0,(M−q)/3−M epsilon)   and   M/3.

This allows the same point-set for both roles, imposing a single capacity per actual point. It does **not** force any chosen triple to satisfy the literal integer equality.

Take the common good shells in the partition theorem, h tending to infinity with h=o(sqrt(J)), and for instance eta=(h/sqrt(J))^(1/2). For all near-extremizers with vanishing relative deficit and all 9|q≤2^(h/2), the residue cells are a partition into q arithmetic progressions; epsilon=o(1) simultaneously. Behrend's bound makes q=o(M), so the packing is (1/3−o(1))M uniformly for every unit t. Removing o(M) points changes both this packing size and residue total variation by o(M) and o(1), respectively. In particular any affinely relabeled binary ternary alphabet modulo 3^l captures at most ((2/3)^l+o(1))M, not a 1−o(1) subparent when l≥2. For a matching of m triples, the endpoint and center marginals against the original uniform law on A have combined divergence 2log(M/m)−log 2. The modular matching keeps this bounded even when l grows. Thus no positive charge per block follows in this relaxation, even after arbitrary vanishing deletion. Literal high-digit carries and lane restrictions remain open; this does not prove either signed mean.

A related two-pool version: if separate endpoint and center sets each have occupancy nearly uniform, pair the endpoint residue cycle into adjacent pairs (a,a+1). Assign each pair its unique center residue (2a+1−t)/2 modulo the odd q. These center labels are distinct. If the center pool is at least as large as the endpoint pool, the same minimum-capacity argument gives essentially half the endpoint pool size in disjoint modular triples, also without a literal integer claim.

Archive contrasts: [ternary blockers for cycle tiles](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c) use a local ternary block to control composition; [forgotten reflection marks](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce) distinguish common physical coordinates from projection; [common-sign matroid bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) price an exact packing register rather than just a dimension. None is needed for the nine-site identity.
