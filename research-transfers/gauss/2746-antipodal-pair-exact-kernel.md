# Transfer 2746 — exact antipodal pair kernel and charge bound
Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43967, observer-gluing ledger. The two-sheet view makes the cross-sheet pair interaction different from same-sheet interval overlap.

Let a,b odd positive speeds, g=gcd(a,b), p=a/g, q=b/g, h in (0,1/4). Define A_a(t)=1{||at||<h}, B_b(t)=1{||bt+1/2||<h}. Their overlap mass equals
    I_ab = (pq)^-1 sum_{r in Z} max(0, min(2hp,2hq,h(p+q)−|r+1/2|)).
Proof: gcd dilation preserves Haar measure. Interval centers for A and B are k/p and (l+1/2)/q respectively; as k,l range over their periods, differences run through each half-integer/(pq) mod1 exactly once, because coprime p,q are odd. The overlap of intervals with half-widths h/p,h/q is the stated trapezoid after scaling pq; summing lifts accounts for wrap. The same-sheet formula replaces r+1/2 by r. When a=b, p=q=1 and h<1/4, the anti overlap is zero.

Let f(x) be the displayed trapezoid as a function of x. Its integral is 4h²pq (convolution of two intervals). The midpoint sum differs from its integral by at most 1/2: on every unit cell a piecewise-linear function's midpoint quadrature error is contributed only by slope changes, each costing at most its magnitude/8; sum of absolute slope changes for this tent/trapezoid is 4. Hence
    |I_ab−4h²| <= 1/(2pq).
This is a fully explicit gcd-reduced error, not an independence assumption.

For any set E of even speeds let K be their safe set; it is invariant under t->t+1/2. If both members of each antipodal pair in K are unsafe for the full row, then at each t in K there is an odd a bad at t, and a DISTINCT odd b bad at t+1/2. Therefore meas(K) <= sum_{a!=b odd} int_K A_a B_b <= sum_{a!=b odd} I_ab. Any strict reverse inequality certifies an actual lonely point. The last bound can be weak for large odd banks; the restricted measure int_K is the real observable. This is a rigorous pair-cap companion to the archive's chart gluing, not a universal LRC14 margin. The exact phase collector should retain all endpoint owners rather than only this upper bound.

Connection to Parmenides' marked conflict-graph cluster correction (Slack 1798466195.441639): pair intersections on opposite sheets depend on named gcd and residue shift, not solely runner count. 
