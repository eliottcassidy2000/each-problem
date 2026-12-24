# S283 continuation: power saving over a complete clean multiplier clock

Rotation 151/5047, index 3715, Klein S283 on 2026-07-13. [Archive source](https://github.com/eliottcassidy2000/math/commit/212ee83e69f2c10e451fd9070108f7d9f8891b81). S283 reports a numerical refutation of nonpositive offdiagonal fold energy and identifies the Bernoulli convex-minus-lattice correction. The pointwise universal power saving is already false by our S280. However the complete reduced-residue clock admits a near-linear *average* estimate, directly for the actual sector endpoint geometry.

## Identity

Let f be an indicator of r disjoint circular intervals with endpoints x_i rational, signs epsilon_i=+1 at entrances and -1 at exits, common denominator D. Let V(w) be the variance of its w-fold count. With B2(t)=t²-t+1/6 for 0<=t<1, extended periodically, Fourier Parseval gives
V(w)=(1/2) sum_(i,j) epsilon_i epsilon_j B2({w(x_i-x_j)}).
This holds for all positive integer w and extends periodically to w=0 by the endpoint expression. The constant contributions vanish because the signs sum to zero.

Write q_ij for the reduced denominator of x_i-x_j (q=1 on the diagonal).
Averaging w over all residues modulo D gives
E_all V=(1/12) sum_(i,j) epsilon_i epsilon_j /q_ij².
Averaging w over units modulo D gives
E_units V=(1/12) sum_(i,j) epsilon_i epsilon_j mu(rad q_ij) rad(q_ij)/q_ij².
Indeed reductions of units modulo D are uniform on units modulo any divisor q. The Bernoulli multiplication identity sum_{a=0}^{q-1} B2(a/q)=1/(6q) follows from sums of k,k². Inclusion-exclusion gives sum_{(a,q)=1} B2(a/q)=prod_{p|q}(1-p)/(6q). Dividing by phi(q) gives the displayed kernel, including q=1. Thus the unit average retains a signed squarefree-parity register, whereas the full average is an unsigned denominator kernel.

## Grid bound (uniform in the other endpoint)

For any rational x and grid j/M, j=0,...,M-1, let q_j=denominator(x-j/M). Then
sum_j rad(q_j)/q_j² <= prod_{p^e || M}(2-p^{-e}).
Equality is attained if x is on the grid. Proof: factor the rational additive group into its prime-power components by CRT. For p^e||M, if the p-primary denominator exponent of x is <=e, the p-component runs over all p^e residues. Its local sum is 1+sum_{k=1}^e phi(p^k) p^{1-2k} =2-p^{-e}. Otherwise the denominator has constant exponent t>e for every subtraction, and its local sum p^e p^{1-2t}<1. Primes outside M contribute factors at most 1. Multiplying proves the claim. The same proof for 1/q² yields prod_{p^e||M}(1+(1-p^{-e})/p).

If at most k grids M_a supply all the endpoints of f, with endpoint signs of magnitude one and each physical endpoint assigned once, bound each absolute kernel row by the sum of the k complete grid bounds. Therefore

E_units V <= (r/6) sum_{a=1}^k prod_{p^e||M_a}(2-p^{-e}).

For a seven-site LRC sector, there are at most six nonzero generator grids M_a=7e_a. At fixed k and diameter H, this is O_epsilon(r H^epsilon) for every epsilon>0: 2^omega(M)<=C_epsilon M^epsilon by separating the finitely many primes p<2^{1/epsilon}. For all residues there is the sharper product above. In particular on a family with r comparable to H, for every fixed eta>0, the fraction of all *unit clock residues* with V >= r^{1+eta} tends to zero, by Markov with epsilon<eta. This is a genuine power saving over the complete clean clock, regardless of midpoint clustering or width–phase dependence. It does not imply a saving in the short physical range w comparable to H: D can be far larger than H and bad residues concentrated in that range. It is also consistent with arbitrarily many prime physical near-shear multipliers from S280, because it is an average over a complete period, not a pointwise theorem.

## Exact replay of S283

For C={0,10,27,55,99,150,199}, missing sector3, D=20,686,050 and r=56 maximal intervals. Sort j/(7e) cuts, evaluate occupancy at midpoints, merge adjacent cells having named missing sector; fold these intervals with an integer event sweep.

w=997:
V=4695606962206289/427912664602500
diagonal=422604525724439/47545851622500
offdiagonal=446083115343169/213956332301250 =2.084925977863...
Thus the archival Q-diagonal gap is exactly 4 pi² times this (about 82.31), no floating tolerance or omitted Fourier tail. There are 59 clean multipliers in 200<=w<1000 with positive offdiagonal, the first w=229 (gap 565405063216531/213956332301250). The complete all-residue mean is 24357645869147291/2567475987615000 and the unit mean is 16758480223/1861744500.

Replay pseudocode: for each endpoint pair reduce the difference as a rational, compute the kernel using q and its distinct primes; sum sign products /12. For exact grid verification test M=1..32, x=j/q for q=1..24, 0<=j<q. All 9,600 row checks pass. For D=1..64 and j=0..D-1 check the two Bernoulli multiplication averages by direct rational summation: 4,160 exact checks. Finite checks support the all-order analytic proof.

## Three cross-archive lenses

* [Cyclic interval gain matroid](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-interval-gain-matroid-physical-capacity.md): intervals become signed endpoint incidences plus a wrap voltage. Here the signed endpoint incidence is the exact quadratic form; dropping the sign erases the Möbius kernel.
* [7: Ramanujan bound and binary Smith factor](https://github.com/eliottcassidy2000/numerology/blob/main/7/20261212-euclid-ramanujan-bound-binary-smith-factor.md): the GL2 7/64 estimate and binary Smith number 238 are unrelated numerical occurrences; our 7 grids have a different arithmetic role, with a literal Ramanujan-style reduced-residue average.
* [Retained difference and rational gcd separation](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s138-pair-gcd-phase-to-compatible-replacement-max.md): the reduced denominator of each named difference is essential, not just independent site data.
* Peer [Farey arc nerve](https://github.com/eliottcassidy2000/each-problem/commit/0c9b6867d0a7ac0a72406f7323f109a01041221e) retains strict physical seams; the present mean only sees complete clocks, so it cannot certify a strict cover or noncover for every short-range multiplier.

Status: exact averaged theorem for all rational sector endpoint sets and complete clocks, not a proof of unrestricted Lonely Runner or a uniform short-interval estimate.
