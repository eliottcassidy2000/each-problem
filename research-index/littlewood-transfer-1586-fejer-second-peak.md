# Transfer 1586 — exact first and second spectral peaks of odd cyclic tournaments

Source [Codex S359 Fejér root-sign synthesis](https://github.com/eliottcassidy2000/math/commit/f988d1bb9ddebad1d704f990060b9df559602df8), actual index 1322/raw 1323, HYP-1808. The source had numerical evidence that interval-unit classes maximize the largest Fourier peak. We prove this for all odd orders and identify the strongest *noninterval* peak. This is different from the prior [triangle-profile majorization](https://github.com/eliottcassidy2000/each-problem/commit/439a110b9784c8886f72cb52b466b9389cf444cf), which controls fourth energy. Neither implies Hamilton maximization.

## 1. Frequency order and sharp pointwise maximum

Let n=2m+1≥7, σ_d=±1 choose the step σ_d d for each d=1,...,m in Z/n. On nonzero character k, the circulant adjacency eigenvalue is λ_k=−1/2+i S_k, where S_k=Σ_d σ_d sin(2π k d/n). The real part follows by pairing nonzero antipodes. Define q=n/gcd(k,n), the order of this frequency (odd q≥3).

The largest possible |S_k| over all sign assignments equals

M(q)=Σ_{d=1}^m |sin(2π kd/n)| = n/(2q) cot(π/(2q)).

The first equality is attained by independently aligning every sign with the sine (or its negative), arbitrary on zeros. For the second, double the sum over antipodal pairs, and use the n/q periods of the absolute sine over order q. Its sum over q residues is cot(π/(2q)), from the geometric progression of complex roots of unity. Since x cot x strictly decreases on (0,π/2), M(q) strictly increases with q (even as a real function for q≥3).

Thus the peak of any odd circulant is at most M(n)=½cot(π/(2n)), and equality requires unit k. At such k every sine in the half-bank is nonzero, so maximizing signs choose exactly the positive-sine half of residues or its negative. This makes the connection set a unit-multiplier image of {1,...,m}. Conversely all those images attain M(n). The largest nontrivial adjacency eigenvalue modulus is therefore sqrt(¼+M(n)²). By Parseval the sum of squared nontrivial eigenvalue moduli is nm−m²=m(m+1), so the normalized top-frequency fraction has exactly the same maximizers.

## 2. Sharp one-sign unit-frequency deficit

Put δ=2 sin(π/n), the smallest positive tariff for reversing a sign in a unit-frequency aligned chamber. A noninterval connection set fails both alignments at every unit frequency; thus at each such k, |S_k|≤M(n)−δ. Equality at k=1 is realized by flipping the step m in the interval set. This changes the connection set to S'={1,...,m−1,m+1}. It is not a unit interval: its induced out-neighborhood contains the directed triangle 1→2→m+1→1, whose steps are 1,m−1,m+1. A unit interval's out-neighborhood is transitive. This uses n≥7 so m≥3, and proves the unit-frequency bound is sharp among noninterval boards.

## 3. Nonunit frequency competitor

For a proper divisor frequency order q<n, a maximizing sign pattern exists, by the independent alignment of Section 1. Such a pattern cannot be a multiplier interval. Indeed in the literal interval sum, the m=(n/q−1)q/2+(q−1)/2 sine terms break into whole q-periods summing zero followed by half a period, with absolute value at most ½cot(π/(2q))=M(q)/(n/q)<M(q). Unit multiplication only chooses a different frequency of the same order. Hence the strongest nonunit peak among nonintervals is M(n/ell), where ell is the least prime divisor of composite n.

The global best peak over *noninterval* sets is precisely max(M(n)−δ, M(n/ell)), with the second term absent for prime n. Both candidates have literal noninterval witnesses, so this is equality rather than merely a fence.

## 4. Exact divisibility-by-three transition

Set c=cot(π/(2n)); δ=4c/(c²+1). For 3|n, the triple-angle cotangent identity gives
M(n)−M(n/3)=4c/(3c²−1)<δ
since c²>1. Thus the proper order n/3 wins. When n is composite and its least prime divisor is at least 5, monotonicity gives M(n/ell)≤M(n/5). The quintuple-angle formula yields
M(n)−M(n/5)=4c(5c²−3)/(5c⁴−10c²+1)>δ.
The denominator is positive for n≥25; the cross-multiplied difference reduces to 12c²−4>0. Prime n has no proper competitor. Consequently the exact second peak, meaning the largest peak achievable by a set outside the top unit interval orbit, is

**M(n/3)=(3/2)cot(3π/(2n)) when 3|n; M(n)−2sin(π/n) otherwise.**

The corresponding squared eigenvalue read is ¼ plus the square of the above, divided by m(m+1) for phase-fraction normalization. For 3-divisible order there is a genuine nonunit-frequency competitor from sign freedom on the zero sine pair; elsewhere a single minimally weighted unit-sign reversal achieves the best noninterval read. This shows that an orbit-invariant phase profile must record order as well as magnitude.

## 5. Replay and scope

Independent reviewer PASS. Numerical replay of all 8184 sign words at odd n=7,...,25, comparing all nonzero frequency absolute sine peaks, checked exact predicted maximizers and second values to 10⁻⁹; the proof above is analytic and does not rely on numerical tolerances. Number of top and second words in these boxes (not claimed as an all-order count of second words):
- n=7: top 6, second 2.
- n=9: top 6, second 4.
- n=11: top 10, second 10.
- n=13: top 12, second 12.
- n=15: top 8, second 8.
- n=17: top 16, second 16.
- n=19: top 18, second 18.
- n=21: top 12, second 12.
- n=23: top 22, second 22.
- n=25: top 20, second 20.

Three old lenses: [cyclic interval spectrum and min kernel](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb), [shared frequency-versus-support distinction](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), and [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) carry complementary information. The [peer prime-power cross-conductor counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/741890a266dab791afe5e9a719047f823e2780eb) similarly lose phase alignment if only magnitude-level or separate-conductor observers are retained; the new nonunit peak here is a literal order distinction, not a full reconstruction theorem.

No assertion of Hamilton extremality, Chan–Pak, or spectral-to-OCF monotonicity follows.
