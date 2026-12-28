# The fixed-deficit shell has a uniform second asymptotic coefficient

Extends [our leading-shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/81e04ce21ab4c0e8cbf0dcf6fa10bbe210848936) using [Weil's deficit-two census](https://github.com/eliottcassidy2000/each-problem/commit/f8e2d4dc422f64bb018a5cdf5dc32ad6551a9c6c). Independently checked the most expensive census rung (order 10) below; the remaining low-order weights are from Weil's complete split argument, not an independent replay of all seven weights.

Let H=3^a5^b, r=a+b, x=a/r, y=b/r (x+y=1). Let R_d denote the ratio of normalized non-singleton labelled shell at reduced order 3a+4b−d to that at 3a+4b. Set
    Q=18x²+6xy+y²,
    T=(8/5)xy+2y²+81x³+45x²y+9xy²+y³.
For each fixed d≥2, uniformly over x∈[0,1],

    R_d = r^d Q^d/d! + r^(d−1) B_d(x,y) + O_d(r^(d−2)),
    B_d = [binom(d,2) Q^d − (x/2) ∂_x² Q^d − (y/2) ∂_y² Q^d]/d!
          + Q^(d−2) T/(d−2)!.

Derivatives are taken treating x,y as independent before setting y=1−x. For d=1 the derivative expression alone gives B_1=−18x−y (and the identity is exact).

## Proof
Use the exact SCC pattern formula: a pattern with q exceptional strong components consuming I 3-atoms and J 5-atoms has normalized weight
    (r−I−J+q)!/r! · (a)_I (b)_J · 3^I ∏w_t^{m_t}/m_t!.
At fixed total deficit d only finitely many exceptional types are possible by the Busch lower bound (previous proof), so a pattern with q exceptional components is uniformly O_d(r^q). Each exceptional component costs at least one deficit, and q≤d. Therefore all terms with q≤d−2 have order O_d(r^(d−2)).

For q=d there are exactly d independent pair-merger components of deficit one. Their weighted polynomial is Q^d/d!, homogeneous degree 2d. The exact factor is (r−d)!/r! = r^(−d)[1+binom(d,2)/r+O_d(r^−2)]. Replace every raw monomial a^I b^J by its falling factorial. Uniformly,
    (a)_I(b)_J = r^(I+J)[x^I y^J − r^−1(C(I,2)x^(I−1)y^J+C(J,2)x^I y^(J−1))+O_d(r^−2)].
Terms with I or J<2 contribute zero to the respective derivative. This expansion is polynomial, so no division by x or y or loss of uniformity at the boundary. Summing gives the first part of B_d.

For q=d−1 exactly one component has deficit two, and all other d−2 components have deficit one. Weil's weights after multiplying by 3^i are exactly the monomial coefficients of T: no (2,0) term, (1,1),(0,2) weights 8/5,2, and (3,0),(2,1),(1,2),(0,3) weights 81,45,9,1. These terms have heterogeneous total atom count, but all have the same leading r^q; each leading monomial coefficient therefore contributes Q^(d−2)T/(d−2)! with no extra falling-factorial correction needed at this order. This proves the expansion. At d=2 it reproduces the leading and next terms of Weil's exact rational shell.

A useful consequence: no new census beyond the deficit-two bank is needed for the second asymptotic coefficient at *any fixed deficit*. Each further asymptotic coefficient needs only bounded new deficit types, not a census of order growing with r. This is not a uniform-in-d estimate, and does not determine an unrestricted Hamilton-count range.

## Independent order-ten census check
I implemented a different filter from Weil's pair-of-shuffles forbidden cube unions. I generated every path in the unique minimum four-core, and reconstructed the minimum seven-core by all 8192 named 4+4 overlap placements, using capped exact Hamilton DFS; exactly two placements give H=25, one class. The actual representatives used were outgoing masks [6,12,8,1] and [118,124,120,49,96,64,8]. For the order-ten 4+7 overlaps, each corresponding pre-common-vertex or post-common-vertex segment pair has a set of legal interleaving words. Enumerate each word, assign its cross-contact mask constraints, and increment a byte counter (saturating at two) at every compatible cross mask. Reject a mask as soon as this counter reaches two for *any* segment pair. The segment pair bank was deduplicated. This uses a direct multiplicity count, not pairwise union enumeration; both test the same necessary condition. Finally recursively count actual Hamilton paths for every nonrejected full board.

Results: 7,340,032 named arrangements, 326 survivors, exactly two arrangements with H=125, one canonical isomorphism class, automorphism order 1. My representative [1014,1020,1016,945,992,960,392,768,512,64] is obtained independently. Canonicalization uses stable outdegree/neighborhood-color refinement followed by all permutations inside each color class. This independently confirms the largest deficit-two weight 1 and the bottleneck rejection count.

Pseudocode:
    for each overlap u,v of the 4- and 7-core:
      bad = zero mask bank of length 2^18
      for distinct segment pair U,V of all 5×25 path pairs:
        cnt=zero bytes of length 2^18
        for each order-preserving shuffle of U,V:
          derive (requiredOne,requiredZero) on the 18 cross edges
          for every compatible mask m not already bad:
            if cnt[m]==1: bad[m]=true
            else: cnt[m]=1
      for every m not bad:
        count actual Hamilton paths with saturation at 126
        if exactly 125: canonicalize and count Aut.

For future deficit-three and near-minimal strong cores, the same multiplicity bank can charge slack, rather than rejecting all multiple shuffles: for each pair of full paths let U,V be counts of legal merges before/after the shared vertex. Then Σ(UV−1) ≤H(full)−H(left)H(right) exactly because merge paths from distinct original pairs are disjoint. This gives a stricter additive-budget filter than testing one excessive path pair, without assuming that every full path projects to two Hamilton paths.

Archive analogies: [the finite-score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) motivate keeping the next homogeneous part; [capped degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) distinguishes a fixed-degree expansion from summation over growing depth; [cut transport and physical named components](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) warns that matching aggregate data does not verify individual inclusion. Peer [fixed-H shell census](https://github.com/eliottcassidy2000/each-problem/commit/f8e2d4dc422f64bb018a5cdf5dc32ad6551a9c6c) supplies the exact new weight bank, with the order-ten entry independently checked here. No unrestricted Chan–Pak claim.
