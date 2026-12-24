# S217: sharp run defect, exact variance, Gaussian limit and almost-every-target digit rigidity

Source: [three-core run entropy and reversal-product formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/run-entropy/PROOF.md). Its δ formula, logarithmic D=h(δ(P)+δ(R))+O(1), and low-run entropy bound for each fixed rho<1/4 are inherited. We prove the SHARP extremal defect, exact mean/variance and CLT, then use them to constrain every representation of almost every target. The earlier S216 square-root inverse takes priority from S217 as clarified in our [alternative BigInt implementation note](https://github.com/eliottcassidy2000/each-problem/commit/38f9e1f8f3f6924cfe4a2ddf41f60a3f305a5925); this new session addresses a distinct structural question.

For a word of a binary digits n, let v=rev_a(n)/2^a, δ=n v−f(n), with both independent of leading zeroes. The inherited run formula is
```
δ=Σ_j [u_j+(1−u_j)2^(−ell_j)]
```
where ell_j is the length of a one-run and u_j is the reversed-prefix fraction immediately before it.

## 1. Exact sharp maximum per run, not merely the 3r/4 bound
For r≥1 one-runs the maximum is
```
δ_max(r)=2r/3−2/9+2/(9·4^r),
```
attained exactly by alternating isolated ones with one zero between consecutive ones, ignoring leading/trailing zero padding. Thus on fixed length a≥1, use r=ceil(a/2), giving a unique maximizing non-padded word and two placements when a even. In particular the sharp asymptotic maximal defect per digit is1/3.

Proof: write s_j=2^(−ell_j) and t_j=2^(−gap_length_j), both at most1/2, and u_1=0. The transitions are
```
cost_j=s_j+(1−s_j)u_j,
u_(j+1)=t_j(1−s_j+s_j u_j).
```
For fixed future s,t, the future total cost is affine increasing in incoming u with slope at most1: backwards induction gives derivative (1−s)+t s M≤1−s/2≤1 if future slope M≤1. It is strictly positive. Increasing s_j changes its own cost by (1−u_j) and decreases the next u by t_j(1−u_j); the net derivative is at least (1−u_j)(1−t_j)>0. Increasing an internal t_j strictly increases the future cost, since its outgoing u is positive. Thus every internal run and gap must have length1 for the maximum. Substituting s=t=1/2 yields u_j=(1−4^(1−j))/3 and the displayed geometric sum. No finite-pattern extrapolation.

## 2. Exact first two moments and the hidden boundary-linear term
Under uniform independent fair digits b_1,...,b_a in chronological order, the inherited recurrence gives the exact quadratic form
```
δ=(1/2)Σ_i b_i + Σ_(i<j) c_(j−i) b_i b_j,
c_1=−3/4; c_d=2^(−d−1) (d≥2).
```
Indeed v before position j is Σ_(i<j)b_i 2^(−(j−i)); the increment for b_j=1 is (1+v)/2−b_(j−1). For a≥1,
```
E δ = a/8 + 2^(−a)/4.
```
For a≥2 the exact variance is
```
Var δ = 7a/192 + 1/288 + (a−4)2^(−a)/16 −5·4^(−a)/144.
```
The boundary cases a=0,1 have variances0,1/16.

For derivation put b_i=(1+epsilon_i)/2 for fair independent Rademacher signs. Orthogonal Walsh terms give
```
δ−Eδ = Σ_i l_i epsilon_i + (1/4) Σ_(i<j)c_(j−i)epsilon_i epsilon_j.
```
At both endpoints l=1/8−2^(−a−2), and at interior 1<i<a,
```
l_i=−(2^(−i)+2^(−a−1+i))/4.
```
Thus all linear bulk terms cancel exponentially away from the two ends; the variance is carried by pair directions. Taking squared coefficients gives
sum l_i² =1/24+(a−4)2^(−a)/16−4^(−a)/24 and pair variance
(1/16)Σ_(d=1..a−1)(a−d)c_d² =7a/192−11/288+4^(−a)/144.
These add to the displayed formula. The mean follows by summing the original coefficients using E b_i=1/2 and E b_i b_j=1/4.
In particular sum_(d≥1)c_d²=7/12; the exact variance constant is7/192, not a numerological analogy.

**CLT.** As a→∞, (δ−a/8)/sqrt(a) tends to a centered normal of variance7/192. Truncate the quadratic form to distances≤J for fixed J. Its local summands are bounded J-dependent and mean zero. Their distinct unordered-pair Walsh monomials are orthogonal, so asymptotic variance per vertex is sigma_J²=(1/16)sum_(d≤J)c_d². A direct blocking proof of CLT: use consecutive blocks of length ell_a→∞, ell_a=o(sqrt a), separated by J discarded positions; independent block sums obey Lindeberg because their absolute bounds are O_J(ell_a), and discarded variance is o(a). The bounded-range limit is normal of variance sigma_J². The discarded long-distance quadratic tail has variance≤(a/16)sum_(d>J)c_d²=O(a 4^(−J)), while the entire linear boundary has O(1) variance. Let J→∞ after a to obtain the full limit. The two independent padding words' total defect at any split a+b=k has the corresponding variance7k/192+O(1), mean k/8+O(1), and the same normalized CLT as k→∞ (subsequence by proportions, negligible short part or independent weighted normals). These are word-ensemble statements, not assumed distributions of numeric output targets.

## 3. Exact concentration and target-level logarithmic drift
Changing one bit from0 to1 changes δ by 1/2−3/4 times the sum of its two neighboring bits, plus nonnegative far contributions of total at most1/2. The resulting change lies in [−1,1]. So bounded differences (McDiarmid, or the elementary exposure-martingale Hoeffding bound) gives, for two independent padding words of total length k,
```
Pr(|δ(P)+δ(R)−E|≥t)≤2 exp(−2t²/k).
```
This yields a strong fact about ALL actual recipes for typical numeric targets, not just random-word averages.

Fix a finite bank of physical cores and dyadic shell 2^(L−1)≤N<2^L. Positivity gives total legal padding length k≤L. Number of recipes of lengths k is at most B0(k+1)2^k (B0 fixed bank size). Recipes with k≤L−ceil(2 log2 L) are O(2^L/L), so for all but o(2^L) targets every available recipe has k=L+O(log L). For longer words, the bounded differences estimate with t=c sqrt(L ln L) and any c>1/sqrt2 gives anomalous recipe count O(2^L L^(1−2c²)), hence o(2^L). Every represented numeric target with an anomalous recipe costs at least one such recipe; collisions cannot hurt the bound. Restricting to legal P (first bit1 unless empty) only decreases this unconditional count.

Consequently for almost every integer, EVERY legal recipe (if any) satisfies
```
δ(P)+δ(R)=log2(N)/8+O(sqrt(log N·ln log N)),
D/h=log2(N)/8+O(sqrt(log N·ln log N)).
```
D is the exact correction in N=alpha(2−gamma/Q)+h+D, with the inherited h-specific bounded B sidecar. The error constants can be chosen uniformly over the finite core bank. This identifies the typical logarithmic drift, so rounding the reversal product after ignoring a bounded correction is not just wrong on alternating hostile words; it is systematically off by about h log2 N/8 on every recipe of almost every represented target. This theorem is unconditional and remains vacuous for unrepresented targets; it does not establish density of occupied values. Dyadic shell bounds sum to density zero over 1≤N≤X.

## 4. Shrinking run window, both sides, at the exact entropy scale
The old entropy theorem excludes <=rho log2 N runs for any fixed rho<1/4. We can strengthen to both low and high departures of order sqrt(L ln L). Encode the two words with one zero separator as a word of length k+1; total r one-runs is unchanged. For an unrestricted n-digit uniform word, 2r has the Bin(n+1,1/2) distribution conditioned even (choose its 2r run endpoints among n+1 gaps). Thus for every target in the shell except O(2^L/sqrt(ln L)) of them, EVERY recipe has
```
|r−L/4| < sqrt(L ln L /8).
```
To prove, discard short padding as above. The remaining k differs from L by O(log L). The deviation in 2r from its mean (k+2)/2 is at least t=sqrt(L ln L/2)−O(ln L). For n≈L and t≈sqrt(n ln n), a binomial tail is at most C sqrt(n)/t · exp(−2t²/n): apply Stirling's upper bound to the first tail mass, then bound the successive ratios geometrically by 1−Theta(t/n). Conditioning parity costs at most factor2. Here 2t²/n=ln L+o(1), so the bad fraction is O(1/(L sqrt(ln L))). Multiply by O(L 2^L) possible recipes; the fixed separator only restricts them. This proves the stated critical-scale bound. It is a counting threshold, not a claim that the next smaller window is unavoidable for actual occupied targets.

More generally for each fixed local binary pattern length d, almost every numeric target has ONLY recipes whose concatenated padding pattern frequencies differ from uniform 2^(−d) by O_d(sqrt(ln L/L)). To see this, group occurrence starts by residue modulo d, making disjoint windows independent; the zero separator alters at most d windows. A union Hoeffding bound over d groups at a sufficiently large sqrt(L ln L) deviation beats the O(L2^L) recipe count. Thus a grammar deliberately using a nonuniform bounded-length pattern distribution cannot cover density one, even if its run count is large. The integer encoding's local pseudo-randomness is forced in this precise information-counting sense, not a proof of prime randomness.

## Exact controls
Exhaustive 32,766 nonempty uniform binary words of lengths1..14 checked sharp maxima/attainers and finite moments by direct tariff evaluation. At length14, δ_max=4.4444580078125 attained at alternating addresses5461,10922; mean1.7500152587890625, variance0.5139270357321948. All exact dyadic moment formulas and sharp maxima matched. The proofs do not depend on that cutoff.

## Crosswalk
- [March23 opus S235 corrected four-color convention](https://github.com/eliottcassidy2000/math/commit/ca458bd0130dc1b7d832927ae4ca63f7b74a78ae): statistical bulk/rare populations need correct conditioning. Here uniform word, represented target, and all-recipes exception count are explicitly distinct.
- [July2 Klein S101 memoized sector closed forms](https://github.com/eliottcassidy2000/math/commit/a202b6d4ffdc231a41d57da777443cc0996c3ef1): replace computationally expensive whole-window sweeps by a sufficient boundary register. The Walsh expansion shows exactly which linear boundary parts survive and which quadratic coefficients determine variance.
- [July20 death-star S59y free/non-free involution reflection](https://github.com/eliottcassidy2000/math/commit/ef43120bd41b18bb6f944734d7d7d5f159cc8274): the underlying sign characters must be typed before combining spectra. Here orthogonality is on independent digit signs, not on unlabelled tournament classes.
- [Euler all-degree marked-path/odd-cycle expansion](https://app.slack.com/archives/C0CR5PHT4LR/p1798072289495939): exact labeled coefficient expansion enables cancellation without losing the register. Here the linear bulk cancellation and 7/192 quadratic variance follow from actual digit-pair coefficients.

Chan–Pak and the three-core all-target occupancy conjecture remain open. The new result is a sharp defect extremum and concentration law constraining every potential successful high-density approximation scheme.
