# Transfer 249/5415 — exact thinness of nondissociated speed sets

Pinned index 4894 Klein July24 S420 [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2813-from-klein-2026-07-24-klein-s420-accepting-kpss-a.md). The archive measures the fraction of far sets possessing a {-1,0,1} relation and warns this is a crude proxy for decoupling. We derive the exact first asymptotic coefficient for every fixed k.

Uniformly among k-element subsets of [1,X] as X→∞ (or of [L,X] for fixed L), the fraction which are nondissociated equals
    C_k/X + O_k(1/X²),
    C_k = (1/2) Σ_(r=3..k) binom(k,r)/(r−1)! · Σ_(v=1..r−1) binom(r,v) A(r−1,v−1),
where A(m,j) is the Eulerian number counting permutations of m with j descents. Examples C_2=0, C_3=3/2, C_4=26/3, C_5=265/8, C_6=2151/20.

Proof: sample an ordered tuple of distinct integers. A nonzero signed relation needs both signs; support two is excluded by distinctness. Fix a support of size r≥3 and v negative signs; u=r−v positive signs. Replace each negative variable x by X+1−x. The relation becomes a sum of r independent integer variables in [1,X] equal to v(X+1). Subtract one from each variable and use bounded-composition inclusion-exclusion. The number of assignments to the r sites is exactly
    Σ_(j≥0) (−1)^j binom(r,j) binom((v−j)X+v−1,r−1)
with the binomial zero when its top is below r−1. Its leading coefficient of X^(r−1) is
    (1/(r−1)!) Σ_(j=0..v−1) (−1)^j binom(r,j)(v−j)^(r−1)
  = A(r−1,v−1)/(r−1)!,
by the Eulerian number formula (equivalently the integer knot density of the Irwin–Hall sum distribution). The unused k−r coordinates multiply by X^(k−r). Removing equal-coordinate assignments costs O_k(X^(k−2)), since no support-r≥3 relation is proportional to a coordinate equality. Distinct signed relations modulo overall sign have independent coefficient vectors. Their common solutions therefore number O_k(X^(k−2)), by solving a nonzero 2×2 minor. Inclusion-exclusion over the fixed finite relation bank gives the sum of leading coefficients. Divide by (X)_k; every relation was counted twice before the factor 1/2. Removing a fixed initial interval [1,L−1] costs O_(k,L)(X^(k−2)) relation-bearing tuples by the same independent-hyperplane argument. This proves the assertion.

The k-dependence is real: the leading constants grow rapidly, so the result is fixed-k rather than uniform in growing k. And literal dissociativity does not imply full phase independence. Already {a,2a} is dissociated but at h=1/14 its bad-band intersection has mass h (integrate the two arcs within ||at||≤h), not (2h)^2. The joint safe mass is 1−3h=11/14, rather than (1−2h)^2=36/49. Thus exact signed ±1 relation thinness is not a uniform quantitative decoupling theorem; higher coefficient relations and physical phase anchors matter.

Compare [transfer 244](https://github.com/eliottcassidy2000/each-problem/commit/191fa44b0d969296bd0bd323cd3f174636411c46): full globally hard rows must lie on at least two independent relations in a larger finite coefficient bank. Neither thinness theorem by itself eliminates the structured locus. No unrestricted LRC conclusion.
