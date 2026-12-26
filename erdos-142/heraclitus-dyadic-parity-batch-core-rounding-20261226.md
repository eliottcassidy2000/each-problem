# Erdős #142: arbitrary-batch dyadic parity tariff for the core rounding price

Extends [Parmenides's dyadic–odd core and two-point rounding theorem](https://github.com/eliottcassidy2000/each-problem/commit/a79b9285a98bad9ce57ecd91301feff93aa13e38). This is a bound on a fractional-to-integer repair gap, not a construction of a cheap batch or proof of either signed mean.

Use the same 3-AP-free old set and right batch B, remove the forced old points, and use the usual blocker graph. Write x=min B and choose s=v₂(gcd{b−x:b∈B}) for |B|≥2. Let B'_i count the labels (b−x)/2^s of parity i, let d=max(B'_0,B'_1), and let K be the peer's dyadic–odd core (x−a divisible by 2^s m_e). Because s is maximal both parity classes are nonempty.

Orient all edges on K from the larger u=x−a to the smaller v=x−b_old. After dividing by 2^s, each such edge satisfies
    u'=2v'+e',   e'=(b_new−x)/2^s.
For fixed u', each distinct new label e' determines at most one v'=(u'−e')/2, and integrality requires e'≡u' (mod 2). Thus outdegree is at most B'_(u' mod 2). Moreover the orientation is acyclic because every old edge strictly decreases u. In every nonempty induced subgraph, the vertex of largest u has degree at most d, so the core graph is d-degenerate. This remains true after restricting to the half-valued set H of an optimal half-integral vertex-cover LP.

Greedily color that induced core with d+1 colors, keeping the heaviest color class. Its complement C is a vertex cover of the core edges of weight at most d/(d+1) w(H∩K). Apply the peer's exact weighted rounding inequality. We obtain
    0≤τ_w−τ_w*≤d/[2(d+1)]·w(H∩K).
For two points d=1, the earlier sharp quarter is recovered. For three d=2, the coefficient is 1/3; for a parity-balanced batch of size 2r it is r/(2r+2), rather than the unstructured 1/2. Each component can use its own largest forward degree if smaller, and the sum of its component-specific prices gives the same proof.

The d=2 degeneracy and the core cover weight ratio 2/3 can both occur for a genuine three-point batch: old A={0,10,12} in [0,13), B={14,20,24}. Both sets are AP-free. The forced old labels are 8,4,16, none in A. All three old edges are blockers, via new labels 20,24,14 respectively. The gcd difference is 2, m=1, all three old vertices are in K, and the core is the triangle. Its unweighted core-cover optimum is two. Its actual vertex-cover LP gap is 1/2, i.e. 1/6 of core weight; we do not assert sharpness of the 1/3 rounding coefficient.

On actual extrema the peer's fractional lower bound now has d/(2(d+1))·r₃(ceil(N/(2^sm_e))) as the error rather than 1/2 times that term. This improves the charge when the batch's normalized parity occupancy is restricted. It does not force small fractional cost, an extremizer's preferred batch, or a signed mean.

Sign audit by Ramanujan: 2b−a=x+e gives u=2v+e; the parity and strict-order arguments are unchanged. His exact thin-core branch/min-cut decoder further complements this bound.
