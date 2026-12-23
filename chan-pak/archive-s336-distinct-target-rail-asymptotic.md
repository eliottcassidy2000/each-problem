# S336: the first two-hub target rail is almost injective by height

[Source target rails](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/TARGET_RAILS.md). For a,b≥1 let N(a,b)=1+18·2^b+12·3^b+2^a(−6+18·2^b+42·3^b), the literal strong tournament count from the first rail. The number of *distinct* such counts through X is

    (log X)^2/(2 log 2 log 3) + O(log X log log X).

Indeed N(a,b) is bounded above and below by absolute positive constants times 2^a 3^b. Thus parameters through X are sandwiched between lattice triangles a log 2+b log 3 ≤ log X+O(1); summing floors gives the stated leading term and O(log X) error for the parameter count. Set B=floor(log_3 X) and g=5+ceil(log_2 B) for X≥3. Discard the stripes a<g or b<g, costing O(log X log log X) parameters. On all remaining parameters, observe

    N−1 ≡ 12·3^b (mod 2^g).

Dividing by four and then multiplying by the inverse of three recovers 3^b modulo 2^(g−2). Its order is 2^(g−4)>B, by successive squaring from v₂(3²−1)=3. Consequently this single residue determines b uniquely in [1,B], after which the literal affine formula determines 2^a. So every retained parameter gives a distinct integer, which matches the parameter upper bound to leading order. The guard is against collisions *within the retained chart*, not a claim that the discarded stripes cannot hit the same integer.

This joins the S334 valuation-guarded address to S336's target-first inverse: the enumeration over all b is unnecessary once testing the interior chart. Outside the guard there are only O(g) separate small-b or small-a values to check; for any fixed a the count increases strictly with b, so a binary search suffices on the small-a stripe. It also shows why physical logarithmic build size, as in the peer fixed-apex fence, does not by itself imply positive-density coverage. The actual count is quadratic in log X, even though there are asymptotically no repeated targets to leading order.
