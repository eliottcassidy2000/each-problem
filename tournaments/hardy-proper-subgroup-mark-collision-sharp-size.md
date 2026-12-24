# Sharp size of the complete proper-subgroup mark collision

Follow-up to [the projective mark obstruction](https://github.com/eliottcassidy2000/each-problem/commit/14f1949559805898d9098d9dbdd7e60b98c1d471) and [Weil's physical realization](https://github.com/eliottcassidy2000/each-problem/commit/b85f5a59c0d2b2cb1a1580f13a3f3b9ac213e04f). Let G=F_p^r, r>=2. Among distinct finite G-sets with identical fixed-site counts for every proper subgroup, the minimum common size is exactly

    p product_(i=1)^(r-1) (1+p^i).

The extremal pair is unique up to interchange and G-set isomorphism. The full-group fixed-site difference is p. Thus for rank three and p=3 the 120-site construction is not merely one witness; it is the smallest possible action with all unary and two-generator fixed-site marks equal but differing full-group mark. The claim is about the number of sites in the action, not total vertices of the ambient tournament realization.

Proof. Every finite G-set is a nonnegative integral sum of transitive G/H orbits, uniquely indexed by H since G is abelian. Let a_H denote the signed difference of orbit multiplicities for two G-sets. Write b_H=[G:H]a_H. The fixed marks are F(K)=sum_(H>=K)b_H. If every proper mark agrees, the difference F is supported at G with value delta. Möbius inversion forces b_H=delta mu(H,G). For codimension c, mu(H,G)=(-1)^c p^(c(c-1)/2). Thus a_H=delta (-1)^c p^(c(c-3)/2). Integrality at c=1 forces p|delta; c=2 gives the same constraint and no c>=3 introduces another denominator. If delta=0 then the sets are identical. Hence the smallest nonzero magnitude is p.

At delta=p each orbit with positive coefficient must occur at least that often in the first set and each negative one at least that often in the second. Any other multiplicity is a common additional summand, increasing size. The half-total absolute site mass at delta=p is

    p/2 sum_(c=0)^r [r choose c]_p p^(c(c-1)/2)
    = p/2 product_(i=0)^(r-1)(1+p^i)
    = p product_(i=1)^(r-1)(1+p^i),

by the finite q-binomial theorem. The sum of the signed site masses is zero by the same product with -1 substituted, so both sides attain the bound. This proves uniqueness and sharpness, without any enumeration. For r=2,3,4 and p=3 the sizes are 12,120,3360. For p=2 they are 6,30,270. The elementary abelian action calculation applies for p=2 too, but a faithful action by an even-order group on a tournament is not possible.

Archive bridges:
* [Gaussian vertical seams](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/05-knowledge/results/hadamard_q_gaussian_vertical_seam_formula_20261211.md): the same q-binomial support becomes a signed mass product.
* [Subgroup transport dictionary](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/05-knowledge/results/kaczynski_transport_seam_subgroup_dictionary_20261211.md): full named subgroup inversion works even when all small registers fail; here the omitted row has exactly one primitive integral kernel direction.
* [Hypergraph realization fiber](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/05-knowledge/results/session81_counterexample_families_20261028/README.md): multiplicity data comes from subgroup stabilizers of physical coordinates, not just from their cycle index.

For r>k+1 this does not establish the minimum collision using only k-generator marks; the omitted mark space then has higher rank. Inflation of the rank-(k+1) pair along a quotient gives a uniform upper bound but no proof that mixing several omitted rows cannot improve it.
