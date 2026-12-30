# Complete zero-pattern extension of the quintic universal tangency gate

Companion to [quintic tangent-quartic triangle balance](./quintic-tangent-quartic-triangle-balance.md), commit dd2df876448fc3cf61d51ef562489c7bddb36716. Keep its assumptions: a degree-five field E/k in characteristic zero, full-span marked E-point p on a cubic, A_ij=T(p_i,p_i,p_j), diagonal zero, and M_ij=A_ij/(x_i−x_j). Universal means det M is identically zero as a rational function in independent x_i, equivalently every primitive α∈E passes the bounded native tangent-quartic converter. Nothing here asserts that the supplied E-point must be universally good.

## Theorem

In a Galois normal closure the action on the five conjugate points is transitive, so its order is divisible by five. By Cauchy's theorem some element acts as a five-cycle; label the points by Z/5 using that cycle. The nonzero polar support is a circulant directed graph: there is S⊂{1,2,3,4} with A_ij≠0 exactly when j−i∈S. Then universal tangency holds precisely in the following cases.

* S=∅.
* S={d,−d}, with the single cycle-balance identity ∏_i A_(i,i+d)=∏_i A_(i,i−d).
* S={1,2,3,4}, with every triangle-balance identity from the companion theorem.

In particular, support sizes 1 and 3, or a size-two set without opposite steps, can never be universally good. Specific primitive α may nevertheless pass.

## Proof

For S=∅, M=0.

With one step d, the determinant has exactly the nonzero term of the permutation i→i+d.

With two opposite steps ±d, the undirected support is a five-cycle. A nonzero determinant term is a derangement made of supported directed cycles. Since the only partitions of five into allowed lengths ≥2 are 5 and 2+3, and the support has no triangle, only the two full orientations of the five-cycle occur. Both have permutation sign +1; their denominator products have opposite signs, since reversing five differences multiplies by (−1)^5. Thus the determinant is one common nonzero rational factor times the difference of the two displayed polar products. This gives the claimed exact criterion.

With two nonopposite steps a,b, no reciprocal pair exists. Only full directed five-cycles can contribute. In any such cycle the sum of its five steps is 0 mod 5. If exactly r of them are b, this sum is 5a+r(b−a), so r=0 or 5. The only contributing permutations are therefore i→i+a and i→i+b. Their denominator factors correspond to disjoint sets of unordered label pairs, because a≠±b. At an equality diagonal belonging to either denominator, the corresponding term has a simple pole and the other has no pole. Its numerator is a nonzero constant. Hence the terms cannot cancel identically.

For |S|=3, relabel by a unit mod 5 so S={1,−1,2}. Along x_3=x_4 there is a potential double pole from the reciprocal transposition (34). Its leading coefficient is, up to a nonzero scalar A_34 A_43, the complementary three-by-three determinant on {0,1,2}. The directed triangle 0→2→1→0 exists, and its reverse does not, so this determinant has one nonzero term. The double pole is genuine.

For |S|=4, every off-diagonal polar is nonzero and the companion triangle-balance proof applies.

These cases exhaust all sixteen step subsets. The classification is independent of labeling, and its product identities are invariant under independent rescaling of conjugate homogeneous representatives. In the opposite-step case each product gets the same factor (∏_i s_i)^3.

## Consequence

The universal-sufficiency test can be read from a finite five-site directed support and at most ten rank-one balance comparisons. It is an exact result, not a probability argument. It requires no examination of unbounded primitive parameters. For a concrete E-point it is usually simpler to compute the native 5×5 determinant at a supplied primitive parameter; the universal classification explains when that test succeeds at every parameter. No assertion is made about the actual physical fifteen-node chart forcing such a support or balance.
