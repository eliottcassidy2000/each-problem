# Nodal anti-gluing: a 3-adic degree/defect filter

This continues Hadamard's rank-19 norm exclusion and the all-crossing quartic exclusion (Slack 1798645533.991019 and 1798647278.555099). All results below are conditional on the same actual native A4 and 61-complement hypotheses; we do not assert a new point-count verification.

Let B be an E-defined geometrically integral plane curve of degree d, avoiding all branch crossings. Assume its only singularities are ordinary nodes away from the branch divisor, and its normalization splits geometrically on the double sextic. Let C and C' denote the closures of the two sheets. Each is defined after a quadratic extension of E. At a node the square root on the normalization has two nonzero values, whose squares agree. Exactly two kinds occur: equal gluing puts both branches in the same sheet (C has an ordinary node); opposite gluing puts one branch on each sheet (C is smooth at each lifted node). Let a count the latter nodes. This number is intrinsic and unchanged by exchanging the sheets. At smooth even contacts with the branch the sheet is a graph over the base and is smooth.

Since p_a(B)=(d−1)(d−2)/2, we have p_a(C)=p_a(B)−a and C²=d(d−3)−2a. Also C+C'=dH, C·H=d, H²=2, and

    W=C−C'=2C−dH,     W²=2d(d−6)−8a.

These formulas require no enumerated normalization. They track the sign gluing, not merely the genus of B. In the more general case of ordinary multiple points away from the branch, replace a by the sum of local intersection multiplicities of branches assigned opposite signs; this follows from the delta-invariant additivity formula for a union of branches.

## Consequences of the 61 anisotropic complement (conditional as above)

Apply the same pure-A4 class argument as in the smooth cubic case: if the sheet class is invariant under the geometric V4, has zero intersection with contracted exceptionals and is orthogonal to the three marked differences, then W is in the extra invariant sector. The quotient norm is 4W². The negative Frobenius complement in the 61 reduction is the integral 3-local anisotropic binary lattice from Hadamard's argument. For every nonzero vector there, its norm has EVEN 3-adic valuation (divide by maximal power of 3, then the primitive norm is a unit). Primitivity and tame degree4 push-pull also imply that if v₃(W²)=2k then W is divisible by 3^k in char0. If the resulting quotient has norm -2 and H-degree0 orthogonal to exceptionals, K3 RR excludes it (effective or negative-effective would be contracted, contrary to negative square and the orthogonality). In particular reject every W² of odd 3-valuation, and reject W²=−2·3^(2k).

For quartics a=0,1,2,3 (at most three nodes), W²=−16,−24,−32,−40 respectively. Thus a=1 is impossible: valuation1. The other entries are NOT proved impossible. The a=0 case has actual section descent at all nodes and residual duality, as in the preceding degree-four/five note. At a=2 or3 an honest anti-gluing obstruction remains. For quintics a=0,…,6, norms −10,−18,−26,−34,−42,−50,−58. The same argument removes a=1 (division reduces to an impossible contracted root) and a=4 (odd valuation). It does not settle a=2,3,5,6; a=0 is subject to residual duality.

This also gives a uniform restriction for larger d; Hodge index requires W²≤0. If W²=0 then W=0 numerically in the H-orthogonal negative definite space. For smooth split curves a=0 this recovers d≤6. No general singular rational point or cubic decision follows.
