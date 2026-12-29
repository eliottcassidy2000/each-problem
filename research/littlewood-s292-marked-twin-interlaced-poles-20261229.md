# S292: marked arc-orbit minus twin correction has interlaced geometric poles

Archive [S292 cycle-type sequence breakdown](https://github.com/eliottcassidy2000/math/commit/8f1dd304f7c8920f0d10551d9f9af4d0db988c3f) gives a Mersenne factor in the marked-orbit count. Extend the full meromorphic Burnside analysis of [S291](https://github.com/eliottcassidy2000/proven-conjectures/commit/025ec791bc3a09878c3ebe51c9b13297a9c3e27f) to this pair-mark difference.

Let T_n count simultaneous S_n-orbits on (labeled tournament, marked unordered pair), and let D_n^(twin) be the subcount with the two marked endpoints exterior twins (contacts to all other vertices equal). Such a pair is a neutral arc by transposition, but non-twin neutral flips and multi-edge coincidences are not counted here. Define normalized difference a_n=(T_n−D_n^(twin))n!/2^M, M=binom(n,2). The distinction from the simple metagraph edge count is essential: no exact claim for that edge count is made.

For moved odd cycle multiset λ with s=Σ l, k=#cycles, d=s−k even, cycle denominator z_λ=∏ l^{r_l} r_l!, and
`B_λ=binom(s,2)−Σ(l−1)/2−Σ_{i<j}gcd(l_i,l_j),`
write t=n−s for fixed vertices. Include the empty λ with s=k=d=B=0,z=1. Burnside gives the normalized per-type marked contribution
`(s+t)_s/z_λ · binom(t,2) · 2^{−B_λ−dt}.`
For twin marks this is multiplied by 2^{2−k−t}; hence the difference multiplies it by 1−2^{2−k−t}. This is exactly the archive's Mersenne factor after pulling out 2^{2−k−t}.

Proof: ordinary tournament-compatible permutations have only odd vertex cycles. Any unordered pair fixed setwise must be two individual fixed points (no transposition cycle). Thus there are binom(t,2) marked pairs to choose. For each other vertex cycle, a fixed tournament has independent common orientation bits from each of those two fixed endpoints toward that cycle (each is a distinct unordered-pair orbit). Requiring the two marked vertices to be exterior twins equates the two bits once for each other cycle. There are k+t−2 such cycles; all equalities involve disjoint original orbit variables and reduce the free-bit count by exactly k+t−2. This proves the normalized formulas.

## Exact generating function and poles

For F(x)=Σ_{n≥0} a_n x^n,
`F(x)=Σ_λ [(s+2)!/(2 z_λ)] 2^{−B_λ} x^{s+2} · [ 2^{−2d}/(1−x/2^d)^{s+3} − 2^{2−k−2(d+1)}/(1−x/2^{d+1})^{s+3} ].`
Derive by summing t(t−1)(s+t)!/(2t!) times each exponential term: reindex t=u+2 and use Σ(s+u+2)!/u! y^u=(s+2)!/(1−y)^{s+3}. The twin term has extra factor 2^{2−k} and replaces 2^{-dt} by 2^{−(d+1)t}. This yields the displayed formula coefficientwise. The empty λ terms are x²/(1−x)^3−x²/(1−x/2)^3.

The function extends meromorphically to the whole complex plane. Its exact poles are x=2^j for every nonnegative integer j, interlacing the mark poles and the twin poles. For h≥0 both x=2^{2h} and x=2^{2h+1} have order 3h+3. Define
`A_h=(3h+2)!/(2·3^h h!)·2^{3h²+h}.`
The normalized leading coefficients are
`lim_{x→2^{2h}} (1−x/2^{2h})^{3h+3}F(x)=A_h,`
`lim_{x→2^{2h+1}} (1−x/2^{2h+1})^{3h+3}F(x)=−2^{2+2h} A_h.`

Proof of convergence: for nonempty λ, d≥2s/3 and B≥s(s−1)/3 from the ordinary odd-cycle internal orbit bound in S291. On a compact disk, the inverses of both denominators to powers s+3 remain uniformly bounded for large s. The sum over types is bounded by a constant times Σ 2^s (s+2)! R^{s+2} 2^{-s(s−1)/3} (the extra powers of two in the twin term are at most a constant), which converges. Hence normal convergence away from locally finite poles and holomorphic tails after removal of finitely many exceptional terms.

For the pole x=2^{2h}, only d=2h mark terms contribute; no twin denominator has even exponent. For x=2^{2h+1}, only d=2h twin terms contribute. In each group the largest possible s is 3h, uniquely from h disjoint 3-cycles, including the empty partition when h=0. Then k=h, s=3h, z=3^h h!, B=3h²−h. Evaluating the numerator at the respective pole gives A_h and the negative coefficient, whose ratio in absolute value is 2^{2−k+s}=2^{2+d}=2^{2+2h}. No other term in the relevant finite group has enough support to cancel the leading order. Thus poles and orders are exact.

For example h0: at x=1 order3 coefficient1, at x=2 order3 coefficient−4. h1: at x=4 order6 coefficient320, at x=8 order6 coefficient−5120. This gives a literal even/odd geometric ramification pairing. It is not a functional equation for the Riemann zeta function or a statement about Mersenne prime infinitude.

Three prior lenses: [full ordinary Burnside poles](https://github.com/eliottcassidy2000/proven-conjectures/commit/025ec791bc3a09878c3ebe51c9b13297a9c3e27f), [ordinary true-neutral versus twin and four-cycle correction](https://github.com/eliottcassidy2000/proven-conjectures/commit/54e44d7dfbad9bd295b64bbbaee0ffe04ed808eb), and [physical/chart double cosets](https://github.com/eliottcassidy2000/proven-conjectures/commit/fbaf21444640c9e31c29e29910b2f844a41d18db). Note that this partition-computable mark-minus-twin observable still overcounts off-diagonal simple class edges: residual non-twin loops and multiple edge orbits remain. The all-order rarity and local cube results control typical cases, but the pole result here is exact only for this explicit marked observable.
