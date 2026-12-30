# S550: exact AP pair resonance and the vanishing doubled-prime share

Transfer 1784 from [S550 doubled-prime resonance](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47). Its truncated pair sum suggested doubled-prime terms dominate. We instead sum them exactly and derive the all-order asymptotic. The odd-cycle packing identity is not a claim that even directed cycles decompose into vertex-disjoint odd cycles, nor that additive speed differences force primes. Here we focus on the actual scalar pair correction.

Let n≥4, V=(1,2,...,n−1) and f(t)=1[||t||≥1/n]. For 1≤i<j≤n−1, put A=i/g,B=j/g with g=gcd(i,j). Define K_n(A,B)=Cov(f(it),f(jt)), uniform t. The exact formula is
K_n(A,B) = [B₂((B−A)/n)−B₂({(A+B)/n})]/(AB),
where B₂(x)=x²−x+1/6 on [0,1] and { } is fractional part.

Proof: f's nonzero Fourier coefficient at k is −sin(2πk/n)/(πk). Joint resonances have indices (Bl,−Al); sum positive/negative l and use the cosine difference identity plus the absolutely convergent Bernoulli Fourier series. Since 1≤A<B≤n−1, this is the explicit piecewise polynomial
- A+B≤n: K_n=2/(nB)−4/n².
- A+B>n: K_n=2(1−B/n)(2A/n−1)/(AB).
In both cases |K_n|≤4/(nB) (indeed ≤2/(nB)). For the wrapped case use 1−B/n<A/n. In particular every ratio-two pair (i,2i), not merely a prime and its double, has IDENTICAL correction (n−4)/n². This is a positive contribution to the independent-product expansion, whatever sign convention is chosen for “debt.”

## Exact harmonic asymptotic for all AP pairs

Write S_n=Σ_{1≤i<j<n} K_n(i/g,j/g). Every coprime normalized pair (A,B) occurs floor((n−1)/B) times. For B≤n/2, every A<B is in the unwrapped case. Therefore
S_n = Σ_(2≤B≤n/2) φ(B) floor((n−1)/B) [2/(nB)−4/n²] + O(1)
    = 2 Σ_(2≤B≤n/2) φ(B)/B² + O(1)
    = (12/π²) log n + O(1).
The large-B tail has each normalized pair multiplicity at most 1, |K_n|≤8/n² and at most n² pairs. Replacing the floor by n/B costs O(1) since φ(B)≤B; the −4/n² term is O(1) since there are at most n²/2 pairs total. Finally φ(B)/B=Σ_(d|B) μ(d)/d, hence the sum of φ(B)/B² is Σ_(d≤X) μ(d)/d² Σ_(j≤X/d)1/j = (1/ζ(2))log X+O(1), by absolute convergence of the constant and log-weighted d-sums. This proof isolates the coprime Farey denominator population, rather than primality.

The sum of all literal ratio-two pairs is floor((n−1)/2)(n−4)/n²→1/2, so even ALL such pairs carry a vanishing O(1/log n) relative share. The matching prime↔double pairs contribute exactly π((n−1)/2)(n−4)/n² ∼1/(2log n), by the prime number theorem. Hence their share is asymptotically π²/(24(log n)²), writing π in the last constant for the circle constant.

The full prime↔doubled-prime TYPE (all pairs p,2q, not necessarily p=q) has the same leading asymptotic. For distinct odd primes p≠q, gcd(p,2q)=1. For maximum B≥sqrt(n), at most O(B/log B) potential smaller prime/doubled-prime sites, each of magnitude O(1/(nB)); summing over O(n/log n) possible B gives O(1/(log n)²). For B<sqrt(n) the crude bound gives O(n^(−1/2)). The unmatched pairs involving prime 2 reduce to (1,q) and contribute O((log n)/n); pairs involving doubled prime 4 and an odd prime obey the gcd-one bound. Consequently the unmatched type contribution is o(1/log n), even with signs. Here the prime number theorem is a classical input only for the finer asymptotic; the vanishing conclusion already follows for the literal matched ratio-two family without it. Multiplying every term by the archive's common normalization f₀^(n−3), f₀=(n−2)/n, leaves all shares unchanged.

Exact rational controls (unscaled pair sums; type counts include all mismatched prime/double pairs):
n=6: S=1/30, type=11/180, type share=11/6, matched=1/18.
n=8: S=307/1680, type=257/1680, type share=257/307, matched=1/8.
n=14: S=128201/210210, type=17219/84084, matched=15/98.
Small-n total cancellation can indeed make the type ratio exceed 100%, but the long-range effect reverses: coprime normalized denominators give the logarithmic total, while prime/double ratios are negligible. No term of order≥3 is bounded by this pair-sum theorem.

Archive crosslinks: [literal CRT covariance](https://github.com/eliottcassidy2000/abstract-structures/commit/ba3c56565a940aecadddde64195f3c64b38e847f), [totient-resonance Euler product](https://github.com/eliottcassidy2000/math/commit/487e05468287cdfbb0ab8d55e7e6d0944b10d866), [prime-power block resonance](https://github.com/eliottcassidy2000/each-problem/commit/ccedb1e73f3bf9b5a2334ba75864335b2ca292e1). Peer [primitive Morgan–Voyce prime ownership](https://github.com/eliottcassidy2000/each-problem/commit/1b2e9f0fa08324db6dc621e4465c1e701a57b474) retains actual named prime factors; in this AP sum, normalized rational ratios rather than individual primality are the sufficient pair statistic. No Goldbach, Lemoine, or unrestricted LRC proof follows.
