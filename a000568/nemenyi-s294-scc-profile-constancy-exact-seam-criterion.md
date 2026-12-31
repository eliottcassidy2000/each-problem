# S294: exact constant strict-spine profile criterion across SCC seams

[Actual S294](https://github.com/eliottcassidy2000/math/commit/dcee64b69dbd12501f8bd7f1d55e21b016a0ed85) reports classes with profile multisets constant across their Hamilton-spine tilings, and suggests a global equivariance under relabeling. A relabeling transports actual arcs but need not preserve a fixed spine; the correct criterion is on which full-board colors the Hamilton path consumes. The following theorem completely separates the SCC seams from the residual internal test.

Fix a tournament T and color every arc e by the ordinary (or merged, consistently throughout) isomorphism class of T with e reversed. More generally use any finite set of named colors, including a binary neutral marker. Let P range over Hamilton paths of T. The full color-count vector is fixed. Its non-spine profile vector equals that full vector minus the sum of unit vectors of colors along P. Thus profile constancy is exactly constancy of this consumed color vector. The use of actual Hamilton paths rather than quotient orbit names is essential.

Write SCCs C_1,…,C_l in their forced topological order. All intercomponent arcs point forward. Each Hamilton path visits the SCCs consecutively; within each SCC independently choose a Hamilton path P_i. Let S_i and E_i be sets of possible first and last vertices respectively, and let w_i(P_i) be the internal color-count vector (the coloring is still that of the whole T). For adjacent components define the rectangular seam matrix M_i(a,b)=color unit vector of a→b, for a∈E_i,b∈S_(i+1). Then the profile is constant across the full class iff:

1. For each seam, M_i depends only on a, only on b, or is constant across both. In particular a seam cannot have a genuine jointly varying pair of endpoint labels.
2. Assign each seam to an endpoint on which it depends (arbitrarily for a constant seam). For each component, its internal count w_i(P_i) plus the at most two charged adjacent seam vectors evaluated at the appropriate endpoints is constant across its own Hamilton paths.

## Proof

The consumed vector is exactly Σ_i w_i(P_i)+Σ_i M_i(end(P_i),start(P_(i+1))). Holding every other path fixed and varying two neighboring components independently, the mixed four-term rectangle difference cancels all internal terms and all other seams. If the total is constant, every such mixed difference is zero:
 M_i(a,b)+M_i(a',b')=M_i(a,b')+M_i(a',b).
All choices of a,a',b,b' are available because the components' paths are independent. Conversely rectangle equality means a matrix admits a decomposition row(a)+column(b).

A matrix of unit vectors with rectangle equality has the stronger one-sided-dependence property. If all rows equal, it depends only on b. Otherwise two rows differ at some b, so their difference is e_u−e_v with u≠v. Rectangle equality forces the same difference at every column, uniquely forcing those two rows to be constant vectors e_u and e_v. Comparing any other row with either constant row then forces it to be constant as well. This proves (1) without assuming distinct color names imply distinct endpoints. The special case of a one-row or one-column matrix is automatic.

Once (1) holds, the total is a sum of functions of independent P_i alone, with each adjacent seam assigned to one endpoint. The sum is constant on the product iff each summand is constant, proving (2). This proves both directions with no enumeration of the product of component path sets.

## Consequences and exact diagnostic

A failed seam rectangle gives four explicit full Hamilton paths certifying nonconstancy; their alternating difference is the offending color difference. A failed local component test gives two explicit full paths. A single fixed reference path in every other component is enough to construct either certificate. If each component's internal path bank is enumerated separately, the test costs the sum of their sizes plus the sizes of the seam rectangles, not their product. On a two-component seam, a single distinct color in one row against another forces every row constant; a checkerboard of two colors is an obstruction even if its global histogram is balanced.

The neutral-arc count version follows identically with two colors, so a varying loop count can appear from a cross seam even if internal neutral counts are constant. Constant full profiles need not follow from automorphism group size. For a single strongly connected component the seam localization is vacuous; determining local constancy there remains a problem.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The endpoint rectangle gives a finite exact obstruction rather than a loose symmetry analogy.
