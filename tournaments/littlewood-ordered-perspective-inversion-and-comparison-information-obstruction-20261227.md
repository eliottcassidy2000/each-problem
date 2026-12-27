# Transfer 934 — Ordered perspective inversion and the actual comparison-information obstruction

Source [Opus S92z, devil's advocate](https://github.com/eliottcassidy2000/math/commit/563cabad1036b31817cf76c34ebfbf357576e918). Its skepticism of the universal conductor and scalar perspective approximation is warranted, but it retains a claimed ranking accuracy and stopping guarantee from a class-counting tax. That implication is false even for noiseless total orders.

## 1. All ordered roots compress to a fixed-point spectrum

For each tournament class C with automorphism group G, let f(g) be the number of fixed vertices. Let P_k(n) count classes with k ordered distinct root vertices (P_0=T, P_1=P). Define the rational weighted histogram
```
B_f=Σ_C #{g∈G:f(g)=f}/|G|.
```
Burnside on injective ordered tuples gives P_k=Σ_f (f)_k B_f. Equivalently
```
Σ_(k=0)^n P_k/k! · z^k = Σ_f B_f(1+z)^f,
B_f = Σ_(k=f)^n (−1)^(k−f) binom(k,f) P_k/k!.
```
This is an exact binomial inversion, not just the first two moments. B_n=2^binom(n,2)/n! is the identity term. For n≥4, B_(n−1)=B_(n−2)=B_(n−4)=0, since no moved support 1,2,4 is a sum of odd permutation cycles ≥3. Every other support size is realized by an odd profile with positive fixed count (3, every odd size≥5, and every even size≥6 by 3 plus an odd size).

Hence the histogram has exactly n−2 potentially nonzero coordinates. Since its identity value is already known, the n−3 measurements P_0,...,P_(n−4) determine the entire ordered-root deck. Proof: subtract the known identity, and the remaining evaluations of falling factorial polynomials of degrees 0,...,n−4 on n−3 distinct allowed f are an invertible Vandermonde system. No smaller generic bank of linear measurements determines an arbitrary histogram on this support; special tournament counts may have additional relations. For an individual class the entire marked deck likewise determines the histogram normalized by |G|, and even determines |G| via its f=n mass, but not an asserted reconstruction of the full group action.

Replay through n=30: 2,030 odd partitions (n=4,...,30), weighted by n! so all arithmetic is integral; 486 inverse coordinates checked, 81 zero coordinates, exactly the three forbidden supports at each order. P_k/k! is rational in general; in the replay we accumulate n!P_k/k! by Σ binom(f,k)n!B_f.

## 2. A quantitative refinement of the peer's ordered-root interpolation

Continuing the [root-forgetting variation](https://github.com/eliottcassidy2000/each-problem/commit/60d9ac4612a3abc23269e3cf9483c24220593662) and [Hadamard's all-r interpolation](https://app.slack.com/archives/C0CR5PHT4LR/p1798344607509379), put Q uniform on unrooted classes, R_k the class of a uniform k-rooted object, and L the class of a uniform labeled tournament.

Set w_k(C)=Σ_g(f(g))_k/(|G|(n)_k), τ_k=1−E_Q w_k. Every symmetric class has w_k≤1−δ_k, where
```
δ_k=(2/3)[1−(n−3)_k/(n)_k].
```
Indeed take a prime-order subgroup of G. Its prime p≥3 and nonidentity elements move at least three labels; the orbit count on tuples for G is no larger than that for this subgroup. Equality occurs for a localized C3 module. As in the peer proof, all symmetric classes lie below the mean w_k. Independent verification: for n≥7, Q(sym)≤D/(2T)<2/n≤δ_k, using the integer Burnside bank through 51 and the analytic bound thereafter. For n=3,...,6, k≥2 has δ_k>1/2 except δ_2(6)=8/15>1/2, while Q(sym)≤D/(2T)≤1/2; k=1 was settled by pass 933. Thus
```
TV(R_k,Q)=Q(rigid) τ_k/(1−τ_k).
```
Since w_k decreases in k, the variation is nondecreasing, strictly increasing until k=n−2 (the localized triangle class supplies strict decrease), then constant. At k≥n−2, every marked tuple has trivial stabilizer, so R_k=L exactly.

The earlier profile-tail proof bounds all higher-defect permutation witnesses by O(n^6 16^−n). Under Q, the mass of symmetric classes not having exactly a localized C3 is also O(n^6 16^−n): outside such a class, either no single-3 witness exists or there is a higher-defect witness. There cannot be arbitrarily many single-3 witnesses uncharged to higher ones: distinct supports are disjoint modules; products of two independent rotations give four higher-defect witnesses per pair. With only one module its two witnesses are charged to any already present higher one. Thus the labeled expectation of |G| on these exceptional classes is O(n^6 16^−n), and Q weights labeled samples by |G|/U, U=T/I.

For μ=16 binom(n,3)4^−n, this gives uniformly in 1≤k≤n,
```
τ_k = 3μ δ_k + O(n^6 16^−n),
TV(R_k,Q)/TV(L,Q) = [1−(n−k)_3/(n)_3]·[1+O(n^4 4^−n)].
```
The error is uniform since δ_k≥2/n. In particular k fixed gives ratio ∼3k/n, while k/n→ρ gives 1−(1−ρ)^3. These are observer biases, not comparison success probabilities.

## 3. No class tax can guarantee ranking accuracy

The archive claims >98.5% ranking reliability and a stopping rule of M/4 random comparisons for M=binom(n,2), from the orbit tax and a spectral gap. Here is a concrete impossibility even with perfectly truthful comparisons.

Let a uniformly random total order be the hidden target, and sample m unordered pairs independently and uniformly with replacement. Noiseless answers are oriented by the target. Give the estimator additional information: the ordered sequence of blocks of two consecutive ranks, with internal order hidden (last singleton if odd). There are b=floor(n/2) blocks. Every comparison between blocks is determined by this information; the b within-block orientations are independently fair bits until the corresponding pair is sampled. Let X count within-block pairs not sampled. Even the genie-aided optimal full-order success probability is exactly E 2^(−X), so the original success is at most this. The exact law is
```
E 2^(−X) = Σ_(j=0)^b binom(b,j)(−1/2)^j (1−j/M)^m.
```
This follows by expanding ∏_(blocks)(1−I_miss/2). All indicators have mean p=(1−1/M)^m and pair covariance ≤0 since (1−2/M)^m≤(1−1/M)^(2m). Thus E X=bp and Var X≤bp. For m=floor(M/4), p→exp(−1/4)>0. Chebyshev gives
```
Pr(full correct order) ≤ 4/(bp)+2^(−bp/2) → 0.
```
Even all transitive tournaments are rigid: their automorphism tax is zero. Hence this is a direct counterexample to interpreting a class-average root deficit as a comparison-information or ranking-accuracy guarantee.

More generally if m≤M(log n−ω(1)), then bp→∞ and the same upper bound tends to zero. If m≥M(log n+ω(1)), the union bound shows all n−1 true adjacent-rank pairs have been sampled with probability tending to one, and those comparisons determine the order uniquely. The exact random nonadaptive comparison threshold is therefore M log n with a diverging-window correction on scale M, not M/4. This is not the adaptive sorting complexity: adaptive algorithms can use far fewer directed queries. The conclusion is specific to this stated noiseless, random-pair model; it does not assess any implementation's empirical accuracy.

## 4. Source guardrails

The [two clocks](https://github.com/eliottcassidy2000/each-problem/commit/810d163ab1a799b622bcd71625e0e88f527acb65) resolve S92z's confusion of real decay and depth. For the formal law F=(x+y)/(1+xy), [2](x)=2x/(1+x²) does vanish in characteristic 2, but that fact alone does not prove Hamilton-count parity. Cayley identification uses division by 2 and does not supply a perfectoid tilt. The polynomial over odd primes gives Frobenius via binomial divisibility, not a conductor proof. The actual odd denominators of binom(n,2) are unbounded; 42 cannot be their universal finite lcm.

Archive links: [Riesel shear winding rational moment inversion](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/euclid-riesel-shear-winding-shell-rational-moment-inversion.md), [covering-depth factorial moments](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/01-canon/theorems/THM-406-covering-depth-master-object-factorial-moments-and-spectral-identity.md), and [binary reader fixed misses](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/riemann_binary_reader_fixed_misses_poisson_20261211.md). Hadamard's finite mark clock is a directly relevant peer extension; the new inversion extracts the entire fixed-point distribution and the comparison obstruction distinguishes missing physical information from symmetry.
