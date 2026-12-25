# Transfer 598 — partition-lattice signed multi-seam residual

Source [KPS S111c](https://github.com/eliottcassidy2000/math/commit/c5493c84fa5f2ebe4f753a511e573ee8f07944e0). The archived n=8 and n=9 errors are exact but have the direct falling-factorial explanation: sixth-shell missing numerator 4 C(g+1,3) times g!, at g=2,3 gives 8,96. No fourth-shell correction is possible at n≤9. The ratio of normalized errors is 4/3 because (96/9!)/(8/8!)=4/3, not evidence for a cyclotomic mechanism. We extend the same collision-sensitive counting principle to the [peer's actual signed merge](https://github.com/eliottcassidy2000/each-problem/commit/1f2c31828c787e6f7266212aea62f7b0bde82c8c).

## Theorem — simultaneous inverse cuts

Fix an oriented display of the merged forest of even paths, a compatible bank of r marked cut edges u_i→a_i, and its isolated set I of size M≥r. A cut is compatible when cutting them all leaves each nonterminal segment with an even number of vertices, and each terminal segment with an odd number of vertices, so appending one isolated site to each nonterminal segment restores even paths. Choose distinct isolated labels v_i without replacement uniformly; replace u_i a_i by u_i v_i. This describes the inverse of the uniform separator-removal model conditional on the final display and cuts: each assignment has the same number of label-shuffle preimages (one in the ordered display). 

For any tournament skew sign matrix A, let S_out be the product of signs along the merged paths and S_in be that of the repaired paths. Since all paths are even, either direction of their display gives the same total sign. Define B_ij=A[u_i,v_j] for all j in I, and b_i=A[u_i,a_i]. Then

`E(S_in | display,cuts)= S_out (∏ b_i) (1/(M)_r) ∑_(v_1,...,v_r distinct) ∏ A[u_i,v_i].`

In particular at two cuts the numerator is R_1 R_2−G_12, with R_i=∑_(v∈I) A[u_i,v], G_12=∑_(v∈I) A[u_1,v]A[u_2,v]. This proves the requested exact row-inner-product correction, even when both cuts are on the same final path: the marked bridge edges have distinct physical endpoints and both restored labels come from I.

More generally for each nonempty B⊆[r] write T_B=∑_(v∈I)∏_(i∈B) A[u_i,v]. The injective assignment numerator is
`∑_(π partition of [r]) ∏_(B∈π) [(-1)^(|B|−1)(|B|−1)! T_B]`.
Proof: classify unrestricted assignments by their equality partition. The lattice Möbius function from the discrete partition to π is the product displayed; it follows by the signed permutation cycle-count sum on each block, or elementary partition inversion. Thus inclusion-exclusion removes precisely assignments that reuse a physical isolated vertex. For r=3 this is R_1R_2R_3−G_12R_3−G_13R_2−G_23R_1+2T_123. Higher row products are genuine data, not functions of pair marginals in general.

## Sharp failure of one-cut factorization

If two rows are each balanced on I, the one-cut residuals vanish, but the two-cut residual has magnitude at most 1/(M−1), and this bound is attained by identical balanced rows. Choose even M≥2, orient both marked tails toward the same M/2 isolates, and away from the others. Other tournament edges can be oriented arbitrarily, so this is a realizable sharp witness for the conditioned cut chart.

For r identical balanced rows the average product is 0 for odd r, and is
`(-1)^(r/2) C(M/2,r/2)/C(M,r)`
for even r, by the coefficient of z^r in (1+z)^(M/2)(1−z)^(M/2). All row marginals vanish but even-order signed residuals persist. The bridge sign ∏ b_i multiplies these values. Scope: conditional marked cut chart only; averaging over unmarked cut positions or arbitrary support laws needs another step.

## Archive lenses
* [Lattice-straddle covariance obstruction](https://github.com/eliottcassidy2000/math/commit/212ee83e69f2c10e451fd9070108f7d9f8891b81) is another case where pairwise-looking negativity cannot be substituted for actual shared sites.
* [Pigeonhole cluster-size split](https://github.com/eliottcassidy2000/math/commit/15e185cf2ce45ffd7c5bbeec4c670882cf75610a) suggests grouping equality partitions before summing.
* [Freiman descent-burden split](https://github.com/eliottcassidy2000/math/commit/f6cfa340471fbeb2246091db4de21f6e9edd1991) separates a finite shape threshold from unbounded spread.
This gives a literal marked correction to the unsigned Delannoy chart, not a deterministic tail bound or an implication from numerical coincidences.