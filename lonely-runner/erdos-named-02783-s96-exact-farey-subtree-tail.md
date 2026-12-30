# Transfer 501 S96 — exact Farey-subtree Mordell–Tornheim mass and polynomial tail

Source [mac-mini:2026-07-01:S96](https://github.com/eliottcassidy2000/math/commit/f961e4c12006b00228393a610da5ac8bee12717a), logical manifest index 2783. S96 identifies primitive Mordell–Tornheim level slices with the AP collapse coefficients and suggests geometric convergence by Stern–Brocot depth. The exact subtree identity below shows why the proposed geometric rate is false for the whole named tree: its boundary arms are linear-growth, even when interior balanced paths grow Fibonacci-fast.

Let a/b<c/d be reduced adjacent Farey fractions with bc−ad=1, b,d>=1; assign its mediant event weight w(b,d)=1/[bd(b+d)]. At every subdivision, the children have denominator pairs (b,b+d) and (b+d,d). Set
  P(b,d)=1/(b²d)+1/(bd²).
Then exactly
  P(b,d)−P(b,b+d)−P(b+d,d)=1/[bd(b+d)].
Multiply by b²d²(b+d): numerator (b+d)²−(b²+bd+d²)=bd.

Every descendant pair defines an actual interval of length 1/(bd), so the frontier at depth k partitions the initial interval. The frontier total is the integral of 1/b_k(t)+1/d_k(t) over the interval. For every irrational t both successive bounding denominators tend to infinity: a fixed rational endpoint retained forever would force the nested interval to converge to that endpoint. They are nondecreasing, and the integrand is bounded by 1/b+1/d. Dominated convergence proves the frontier potential tends to zero. Thus the total event weight of the WHOLE infinite subtree equals exactly P(b,d); the remaining mass after processing all depths <k equals exactly the sum of P over its 2^k frontier pairs. In particular the window (1/(n+1),1/n) has total
  (2n+1)/(n²(n+1)²).
For n=14 it is 29/44100. At the full Farey interval [0,1], P(1,1)=2, recovering the primitive ordered Mordell–Tornheim value without a zeta calculation.

## Sharp order of the depth tail

For k>=1 the two extreme rays are distinct. Their exact remaining sums telescope to 1/[b²(d+kb)] and 1/[d²(b+kd)], respectively, since w(b,x)=b^(-2)(1/x−1/(x+b)). Thus the full remaining mass is Omega_{b,d}(1/k), not geometric.

For the upper bound, charge each frontier term as two endpoint contributions 1/(q²q'), where q is the denominator of one endpoint and q' is the opposite one. For an endpoint born at a depth <k/2 (include initial endpoints), its adjacent interval at depth k has q' >= (k/2−1)q: once that endpoint is retained, the other denominator increases by q at every level. There are at most two incidences per endpoint, and over [0,1] at most q+1 distinct rationals of denominator q, so their contributions are O(1/k) by sum (q+1)/q³<infinity. For newer endpoints, q>=min(b,d) k/2 because each mediant depth increases denominator sum at least min(b,d). Each endpoint contribution is its interval length times 1/q; the total interval length is 1/(bd), so these too cost O_{b,d}(1/k). Hence exact tail order Theta(1/k) in every fixed Farey window. This corrects the unrestricted Fibonacci-rate intuition; it does not rule out sharper rates in a restricted subset of exposed physical kinks.

## Denominator cutoff asymptotic

In the full interval each coprime ordered positive (p,q) occurs once (Euclidean subtractive reduction). The tail after processing mediant denominators p+q<=Q is
  U(Q)=sum_(gcd(p,q)=1,p+q>Q) 1/(pq(p+q)).
Without coprimality T(Q)=2 sum_(n>Q) H_(n−1)/n² = 2(log Q+γ+1)/Q+O(log Q/Q²), by H_(n−1)=log n+γ+O(1/n) and integral comparison. Möbius inversion U(Q)=sum_d μ(d)/d³ T(Q/d); d>Q contributes O(1/Q²). Summing errors for d<=Q costs O(log²(2Q)/Q²). Extend the sums in the leading terms using absolute convergence and differentiate 1/ζ(s). Therefore
  U(Q) = [2/ζ(2)·(log Q+γ+1) − 2ζ'(2)/ζ(2)²]/Q + O(log²(2Q)/Q²).
No uniform geometric decay in the denominator cutoff either. Alternatively the exact finite tail is the sum of P over consecutive Farey intervals of order Q, because precisely those intervals carry unprocessed subtrees.

Integer identity tested for all 100×100 denominator pairs; exact algebra supplies all others. Numerical illustrative frontier sums for (15,14) at k=0,1,2,4,8,12,15: .00065759637, .00049339276, .00038386583, .00025158757, .00013478395, .00008728146, .00006813035.

## Scope and source connections

The weight is on the two literal Farey parents, not on arbitrary physical speed pairs producing the same kink. It is NOT a derivation of hp0cap, hpartA, or an LRC proof. A universal bound on exposed defect would additionally need a comparison to these node weights (or a new budget for named speed pairs). The [S95 top-ladder obstruction](https://github.com/eliottcassidy2000/each-problem/commit/022339a99963f7b5229bec9f6f5478f3cec698b8) shows that a covering hypothesis alone does not eliminate linear boundary spines. Three archive lenses: [12ζ(3) absolute Tornheim kernel](https://github.com/eliottcassidy2000/math/commit/57e308ca98ff96b1623afedd76bd88ac8d4098bc), [uniform Farey cell vs tail](https://github.com/eliottcassidy2000/math/commit/03b27528f9f18fc40775af617a3c35f666202d7c), [heavy-tail Paley/Farey component histogram](https://github.com/eliottcassidy2000/math/commit/1a29a8e8fca61273e7142de21aeb8fd380f5431b). Peer [exact periodic far-peel](https://github.com/eliottcassidy2000/each-problem/commit/dcf9875f8d1576602225dac4ffc24d3d9469bd15) supplies literal window endpoint weights before averaging; a future step should test whether joint overlap correction can be charged to this exact subtree potential.
