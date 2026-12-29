# Mesoscopic crossover for consecutive-speed clearance

Let Λ_N(r) be the live phase measure for speeds 1,...,N. Uniformly along any sequence with h/log N → ∞ and h=o(N),
```
Λ_N(1/(N+h)) ~ (6/π²)(h/N)^2 log(N/h).
```
Thus the [macroscopic cusp](https://github.com/eliottcassidy2000/each-problem/commit/b3d7de196ec3d8f727f451b2704506ac51d8ac43) is recovered in this shrinking window, despite the [nonconvergence at fixed h](https://github.com/eliottcassidy2000/each-problem/commit/b6931f80ab8959cf751876209e94134611aec34a). The proof is uniform down to h growing faster than log N; it does not assert that this cutoff is optimal.

**A uniform coprime harmonic estimate at a moving lower endpoint.** Set m=N+j, 1≤j<h. For h=o(N), reflection gives the exact layer 2(h−j)/[(N+h)m] times H=Σ_(j≤q≤N,gcd(q,m)=1)1/q. By inclusion-exclusion write H as Σ_(d|m) μ(d)/d times the harmonic sum over multiples indexed from ceil(j/d) to floor(N/d). For d≤j the inner sum is log(N/j)+O(d/j), by integral comparison. For j<d≤N it is log(N/d)+γ+O(d/N); for d>N use the empty sum. Thus
```
H = (φ(m)/m) log(N/j)
    + O( 1 + Σ_(d|m,d>j) [1+log(d/j)]/d ).
```
The error need not be small pointwise in every layer. Summing it with the weights h−j does give a small total, as follows.

For d≤h, the divisors in the displayed error have j<d and j≡−N mod d, so there is at most one j for each d. Their weighted cost is O(h Σ_(d≤h)(1+log d)/d)=O(h log²(2h)). For d>h it is better to bound at each m using Σ_(d|m)1/d ≤ ∏_(p|m)(1−1/p)^(-1); however a simple direct cutoff avoids any pointwise divisor estimates. Choose J=floor(h/log(2h)). Discard j≤J in the total with error O(hJ log N), since H≤1+log N. For j>J, sum the d≤j errors using the sharper weight O(1) already in the display. For d>j use the following split: if h≤N^0.1, the bound on the *whole* logarithmic divisor sum is O((log log N)^4), from Σ_(d|m)(1+log d)/d ≤ (m/φ(m))(1+Σ_(p|m) log p/(p−1)), the small/large prime split, and Mertens' product bound. In this regime that is o(log(N/h)). If h>N^0.1, then j>J>N^0.09 eventually, and Σ_(d|m,d>j)(1+log d)/d ≤ τ(m)(1+log m)/j=o(1), using the elementary bound τ(m)=m^o(1). In both regimes the discarded error is o(h² log(N/h)): use (J/h)log N/log(N/h)→0 when h≤N^0.1; when h>N^0.1 use instead J=floor(h/log² N), which still exceeds N^0.09 eventually. This proves that replacing H by (φ(m)/m)log(N/j) in the weighted sum costs o(h²log(N/h)).

**Averaging the remaining arithmetic.** On any initial portion of the interval (N,N+h], the sum of φ(m)/m differs from length/ζ(2) by O(log N), by Σ_(d|m) μ(d)/d and absolute convergence of Σ μ(d)/d². To avoid magnifying this error by log N at j=1, first note that
```
(h−j)log(N/j) = (h−j)log(N/h) + (h−j)log(h/j).
```
The second term contributes O(h²) since φ(m)/m≤1 and Σ_(1≤j<h)log(h/j)=O(h); this is lower order because log(N/h)→∞. For the first term, summation by parts gives error O(h log N log(N/h)), lower order by the hypothesis h/log N→∞. Its main term is h² log(N/h)/(2ζ(2)). Multiplying by the common layer factor 2/N² (relative error O(h/N)) proves the result. This is an asymptotic for consecutive speeds, not a general Lonely Runner bound.
