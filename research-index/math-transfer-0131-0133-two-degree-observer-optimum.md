# Transfer 131–133: exact optimum of the first shape correction for two degrees

- [131, opus S46e](https://github.com/eliottcassidy2000/math/commit/472a3d41570bc6079c1cd7b13bc35f96602eec11): archive routes separate the proven mod-2 support from speculative path-homology torsion and zeta bridges. A spectral comparison is not automatically a reconstruction.
- [132, opus S46f](https://github.com/eliottcassidy2000/math/commit/21f842a3672497f6fdab2d5aa89b1da3e7f4c6b5): the odd-partition Burnside computation distinguishes a CRT width tradeoff from the number of DP states; the archive records the mismatched prime-width label.
- [133, opus S46g](https://github.com/eliottcassidy2000/math/commit/bf4d1dce180100bbb9c8c53cdc55f579f968a12e): direct enumeration replaces a large state space because the actual odd-component type, not its transition path, determines the Burnside contribution. Historical timings and record claims are archival, not current benchmarks.

## Which named edge wiring is best?

In the [third-order named observer expansion](https://github.com/eliottcassidy2000/each-problem/commit/aa84c5f312499a45e5c88a27c7e2c061b6e9d6cb), fix the degree multiset of the observed graph. Put d_v for degree, s_v for the sum of neighbor degrees and c_v=d_v(d_v−3)/2. The only displayed term that still varies with the wiring is, up to a fixed positive denominator,

    F(G) = − Σ_v [6s_v² +16 c_v s_v+8 c_v²].

The equality is exact for the shape proxy: the walk term has Σ s_v², and t_v=s_v+c_v. We do not assert the same optimizer for the exact finite variance after all higher-order terms.

Suppose there are l vertices of degree a and h vertices of degree b>a>0, with no other degrees. Then F is maximized exactly by:
     
1. Choosing the **largest feasible number** E of cross-degree edges;
2. Within each class, distributing those E cross stubs as evenly as possible (cross-degrees differ by at most one).

This does not require trying competing structural graph families. Precisely, the feasible interval and parity are
     
    max(0, l(a−l+1), h(b−h+1)) ≤ E ≤ min(la,hb,lh),
    E ≡ la ≡ hb (mod 2).

A degree-zero class forces E=0 and has no optimization. The regular case likewise has no shape variation at this order.

## Proof of the endpoint and balanced allocation

Necessity of the interval comes from edge capacities and the even internal degree sums. Conversely, for any allowed E, make a bipartite cross graph with E edges, balancing its degree sequences within both shores. Start with any E edges; whenever two vertices in a shore differ by at least two, transfer one neighbor from the higher to the lower that the latter does not already have. This preserves all degrees on the other shore, so both sides can be balanced. The remaining target degrees within each shore differ by at most one, lie within its simple-graph capacity, and have even sum by the parity test. Such a sequence is realizable: make a simple graph with the required number of edges, and transfer edges from higher to lower vertices until its degrees differ by at most one. Relabel to match the assigned vertices. These same transfers prove strict convex minimization of the s_v² sum at a fixed E, since within a degree class the sum of s_v is fixed and a single cross stub changes s_v by the same nonzero Δ=b−a. The linear term is constant at that E.

It remains to compare different E. In the balanced formal lists, increasing E by one raises one s on the low shore by Δ and lowers one s on the high shore by Δ (rounding the quotient/remainder of the stubs). Consider this also at the intervening parity-forbidden E as an integer list only. Whenever both endpoints are in the interval, the neighbor counts stay within capacity. All possible s on the low shore are ≤ab; all possible s on the high shore are ≥ab. Thus the entire high-side removed interval is above the entire low-side added interval. For f_d(s)=6s²+16c_d s+8c_d², the derivative is 12s+16c_d; c_b≥c_a because a,b are positive integers. Consequently the cost decrease on the high shore strictly exceeds the low-shore increase. Summing over two steps if necessary proves that the best score is strictly increasing with E. Equality at the largest E requires precisely the two balanced cross-degree lists.

Exhaustive check: all 4,878 labeled simple graphs of sizes three through six with exactly two distinct positive degrees were grouped by degree multiset. Their maximum shape score agrees with the explicit endpoint and balanced allocation in every case.

The same named observer score is being optimized, not an unconstrained relaxation of tournament directions. The archival lessons are to distinguish a homology response from a spectral label, to charge real state count rather than residue width, and to collapse words only once the physical component type is fixed. With three degree classes each vertex has more than one exchange direction, so this one-variable crossing proof no longer supplies the full optimizer.
