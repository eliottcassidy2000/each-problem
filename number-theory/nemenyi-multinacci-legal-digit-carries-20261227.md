# Multinacci carries and the gap below 2

Source: [S106b](https://github.com/eliottcassidy2000/math/commit/b938cad20f475cc3992903bb49f27e1d1fa82df6). The historical text describes a Tribonacci analogue of Zeckendorf representation using nonconsecutive digits. Correct grammar: for m≥2, forbid a run of m consecutive ones, not every consecutive pair.

Set U_i=2^i for 0≤i<m and U_i=sum_{j=1}^m U_(i−j) thereafter. For every length L the binary strings avoiding 1^m, weighted by U_i, represent precisely the integers 0,...,U_L−1, each once. For L<m trivial. Otherwise group by initial run of j ones (j=0,...,m−1), followed by zero. Remaining L−j−1 sites give the contiguous interval of length U_(L−j−1) by induction. The initial-run weights are successive sums of those exact lengths, so the intervals concatenate without overlap. Their total length equals U_L. This also gives a greedy compiler. Every integer has one finite representation up to leading zeros. In particular 3=11 in the m=3 chart, so forbidding all consecutive ones would fail.

Exact enumeration m=2,...,8 and L=1,...,15: 312,856 legal words; no duplicated value, no gaps. Note the comparison is with the shifted sequence 1,2,4,7,13,...; keeping two equal initial ones would destroy uniqueness.

Let τ_m∈(1,2) be the positive root of x^m=sum_{i=0}^{m−1}x^i. Then δ=2−τ_m=τ_m^(−m), so δ(1−δ/2)^m=2^(−m). The inverse on the branch δ<2/(m+1) gives the exact convergent expansion by Lagrange inversion:
```
 δ = sum_{j≥1} (1/j) binom((m+1)j−2,j−1) 2^(−mj−j+1).
```
Indeed δ=a(1−δ/2)^(-m), a=2^-m; the inverse radius is the critical value a*=2/(m+1)·(m/(m+1))^m, strictly larger than 2^-m since δ=1 is on the descending side of this unimodal function. In particular δ=2^-m+(m/2)4^-m+O(m²8^-m) as m→∞ (bound series using the binomial coefficient or Taylor expansion around the small root). Thus the carrier's entropy approaches log 2 with a quantitatively identified gap, rather than merely a numerological resemblance.

For prime m, sum x^i=Φ_m(x); for composite m it is a product over all nontrivial divisors of m, not Φ_m. This is the precise cyclotomic scope. The peer's 3-adic powered ring distinguishes the ramified Φ3 factor from other sectors; here the word compiler sees the whole geometric sum and cannot replace it by a single primitive factor at composite m. These are digit-language results, not a Hamilton count realization theorem.