# The 143-site homometric carousel first separates in a marked nineteen-run layer

Use the [143-site homometric pair](https://github.com/eliottcassidy2000/each-problem/commit/d11dd32b3f064921937e8a4961331e1f35029fb5) with positive sites S={0,1,3,9}, T={1,2,5,7}, and the same eleven-vertex founder X (positive means X^op). Weight a Hamiltonian order by z to the number of backward arcs. The [weighted run compiler](https://github.com/eliottcassidy2000/each-problem/commit/9fe03c6a80b33bfe3072fd1d48346f7df7016f50) expresses a fixed physical macro word and run lengths as a product of local weighted path-cover factors times z^E, where E only uses quotient arcs and run lengths.

## Exact unmarked agreement through eighteen runs

In a regular tournament every cut has equal numbers of arcs in each direction, since the sum of score differences across one side is zero. If a module is visited in at most two runs, independently reversing its directed runs after taking its converse preserves the weight: internal within-run weights are unchanged and the contribution between the two runs is replaced by its complementary count, equal by cut balance. Thus only modules with at least three runs can affect the product.

Fix an orbit of physical (word, lengths) data under cyclic translation of the quotient. The product evaluated on each translate depends on the translated signs only in the modules with at least three runs; the cross weight is constant under translation. At most eighteen total runs on thirteen modules permits at most two such modules. The two sign words have identical one- and two-site frequencies at all offsets, so the orbit sums agree. Summing over all such orbits gives equality of the *unmarked* weighted polynomials restricted to each run count R≤18. No cancellation assumption across words is needed for this equality.

## An origin-free marked separation at nineteen

Use the macro word
```
0,1,2,3,4,5,6,7,8,10,11,12,0,1,3,9,0,1,3
```
of the order-13 interval carousel (allowed forward increments 1 through 6). The three runs in modules 0,1,3 have lengths (2,3,6); the other modules have one run of length 11. Sum over all 13 rotations of this one schedule. This sum is invariant under changing the origin, but still marks the shape of the schedule.

Let L=P_X(11;z), P=P_X(2,3,6;z), Q=P_X(6,3,2;z). Reversing the whole internal vertex order for the converse makes its factor for (2,3,6) exactly Q. The orbit's difference between S and T is z^3144 L^10 (Q−P)^3: all terms of degree ≤2 in the translated sign bits cancel, and the three-sign count at offsets (0,1,3) is 1 versus 0. This polynomial is nonzero. For an independent numeric check at z=2 mod 1009, the separate local factors are L=655, P=968, Q=105; the orbit difference is 547. Compute each factor by subset/end DP: append vertex v with weight z^(number of outneighbors already placed), allowing every transition at a prescribed break and only a forward arc elsewhere. The quotient exponent 3144 counts each backward pair of run positions with its product of lengths.

Nineteen is therefore the first degree in run count at which a *rotation-symmetrized fixed schedule* can distinguish this pair. It does not follow that the full unmarked nineteen-run layer differs, since its other orbits could cancel this one. Equality of the entire unmarked polynomial is not asserted either.

Three archive lenses: [path-cover walk-content substitution](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-3121-path-cover-walk-content-substitution-kernel.md) gives the unweighted quotient compiler; [Hesse cyclic mixed moments](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-3321-hesse-moment-kernel-and-cyclic-quartic-support-four-exclusion.md) separate joint moments from independent ones; [Gilbreath marked-start sweep](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gilbreath_cap_three_marked_start_sweep_20261213.md) likewise keeps translated local marks separate from the unmarked aggregate.
