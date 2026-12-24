# Math transfer 2–4: exact apex-conditioned cancellation for the March A−D statistic

- [2 / S3: A−B−D audit](https://github.com/eliottcassidy2000/math/commit/4b62fc72f435f9e4e38183cd54c60920932bb363). The historical 1,050-pair n=7 experiment found near-zero mean but wide variation. It correctly ruled out pointwise A=D.
- [3 / S4: archival checkout repair](https://github.com/eliottcassidy2000/math/commit/7aa5c2bace0ea7db569663098fa2d4a13a3d95a3). Records how the source tree and main-branch updates were reconciled at the time; not an instruction to rerun that procedure.
- [4 / S5: A-clique arc-flip decomposition](https://github.com/eliottcassidy2000/math/commit/9a8253c4c69664f5a3069920d8b1d234442d3b70). Keep the actual altered cycle and its complement weight, rather than averaging away the named interface. Also corrects the old Paley(11) 7-cycle count from 1,320 to 3,960.

## The near-cancellation really is an exact expectation

Fix all arcs incident to the named apex v, with k outgoing and l incoming (k+l=n−1). Independently orient every other edge with probability one half. Let A count Type-II appearances along Hamilton paths off v, and D be the sum over odd directed cycles C through v of the 2-weighted disjoint odd-cycle packing polynomial on the complement. Then for all n≥3,

    E[A | apex] = E[D | apex] = k l (n−2)! / 2^(n−2).

This is conditional on the actual labeled shore, not merely on degree. It does not assert a pointwise identity, and does not use an identity of Hamilton paths with cycle packings for individual tournaments.

For A, choose the adjacent ordered pair a,b on the path with v→a and b→v: k l choices. This oriented pair must appear as the contiguous block a,b in the order on n−1 points. There are (n−2)! such orders, and each uses n−2 fair edges. For D, the expected packing polynomial Z_m on m fair vertices has exponential generating function

    sum E[Z_m] z^m / m! = exp(z + 2 sum_{j≥3 odd} (z/2)^j/j)
                          = (1+z/2)/(1−z/2).

Indeed unused vertices are singletons, and an oriented odd cycle on a labeled j-set has (j−1)! possible directed orders, probability 2^(−j) for each order, and weight 2. Disjoint components use independent edges. Thus E[Z_0]=1 and E[Z_m]=m!/2^(m−1) for m≥1.

Root an odd h-cycle at v. Its first and last vertices have k l possible ordered pairs, its interior ordered list has (n−3)!/(n−h)! choices, and its h−2 edges off v occur with probability 2^(−h+2). These edges are independent of the complementary packing. Therefore each odd length 3≤h<n contributes equally, exactly k l (n−3)!/2^(n−3); the last length h=n when n is odd contributes half as much. The number of full-weight length slots plus the possible half slot is (n−2)/2, proving the equation. Independent enumeration with one canonical fixed shore for each degree, every internal orientation at n=3,…,6: 6,502 labeled boards, every conditional sum agreed, and 3,600 boards disagree pointwise.

The equal length contribution is a sharper explanation for the March observation than undifferentiated random cancellation. [Peer S177](https://github.com/eliottcassidy2000/each-problem/commit/afa4258f79387572d94a9cd74bc672e2e24d94e0) also keeps a named local assignment (there: primitive-order recipient, not tournament shore) before summing. Here it suggests the next check: condition on part of the interior, not just the apex, and locate the first named edge patterns that break the expectation.
