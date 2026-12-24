# S277: the smallest positive Burnside sector has an asymptotically sharp logarithmic staircase

Status: unconditional asymptotic using classical prime number theorem as an ingredient, elementary centralizer/orbit estimates. This improves the archive's general lower bound, not its exact full-count engine.

Source [S277 absolute recovery](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session277_absolute_recovery_20261112/SYNTHESIS.md). It proves every positive sector is >181 at n≥64 via a bound on the smallest possible sector. How close is that bound to sharp?

For an odd-part partition λ of n with r parts l_1,...,l_r and multiplicities m_a, its contribution to A000568 is
    B(λ)=2^o / z_λ,
    o=Σ_i (l_i−1)/2 + Σ_(i<j) gcd(l_i,l_j),
    z_λ=∏_i l_i · ∏_a m_a!.
Let B_min(n)=min_λ B(λ). Put L=log₂ n.

## Theorem
As n→∞,
    log₂ B_min(n)= n/2 − L²/2 + L log₂ L + O(L).
In particular the source's leading quadratic-log saving is sharp, but a positive log n·log log n correction is unavoidable. There are explicit asymptotically optimal cycle types with about log₂ n pairwise coprime odd lengths, not just a single long odd cycle. This theorem is about the smallest omitted sector, not the number or total mass of the omitted sectors.

### Lower bound
Write
    o=n/2+r²/2−r+E,
    E=Σ_(i<j)(gcd(l_i,l_j)−1)≥0.
The crude z_λ≤n^r follows from AM–GM ∏l_i≤(n/r)^r and ∏m_a!≤r!≤r^r. Hence if r≥2(L+1), log₂ B≥n/2, more than the asymptotic claim. We may assume r<2(L+1).

For equal parts a≥3, E includes (a−1) C(m_a,2). Since log₂(m_a!)≤C(m_a,2), this more than pays the factorial centralizer benefit of repetitions. Consequently
    log₂ z_λ−E ≤ Σ_i log₂ l_i + log₂(m_1!).
Let s be the number of nonunit parts; then
    log₂ z_λ−E ≤ s log₂(n/s)+(r−s)log₂ r.
Use the continuous extension at s=0. For n sufficiently large and r≤2(L+1), this right side is increasing in 0≤s≤r: derivative log₂(n/s)−1/ln2−log₂ r is positive since n/r²→∞. Its maximum is r log₂(n/r). Therefore
    log₂ B(λ) ≥ n/2 + r²/2 − r − rL + r log₂ r.
The log term is compulsory; the earlier n^r centralizer bound erased it.

To optimize without any rounding ambiguity, convexity of r log₂ r gives the global tangent at L:
    r log₂ r ≥ L log₂ L + (log₂ L+1/ln2)(r−L).
Also r²/2−rL=(r−L)²/2−L²/2. Completing the square in r−L costs at most (log₂ L+1/ln2)²/2=O(L), and r≤2(L+1). This proves the claimed lower bound uniformly over every odd partition.

### Matching upper construction
Take r an integer nearest L with r≡n mod2 (so r=L+O(1)). Choose r−1 distinct odd primes p_i in [n/(4r), n/(2r)] and one remaining odd part R=n−Σ p_i. We can choose the primes so R is coprime to all of them. Indeed the classical prime number theorem gives ≫ n/(r log n) primes in that interval, far more than r. First choose any r−2 distinct primes and set T=n−their sum. For the last prime p, avoid the earlier primes, all p with T−p divisible by an earlier prime, and all prime divisors of T. Each earlier prime imposes one residue class in an interval of length at most that prime, deleting at most two candidates; the number of prime divisors of T is at most log₂ n. Thus O(log n) forbidden primes cannot exhaust the interval. Then R=T−p is coprime to every chosen prime including p, odd by parity, >n/2, and distinct from all p_i.

This constructs a valid odd partition of n with r pairwise coprime distinct parts. Hence E=0, z_λ=∏ l_i, and
    log₂ z_λ ≥ (r−1)(L−log₂(4r))+(L−1)
              = rL−r log₂ r−O(r).
Substitution yields
    log₂ B(λ) ≤ n/2 + r²/2−r−rL+r log₂ r+O(r)
              = n/2−L²/2+L log₂ L+O(L).
Together with the lower bound this proves the theorem for every sufficiently large n. The input is classical PNT, only to ensure plentiful primes in one proportional interval; the multiplicity and coprimality argument is elementary. It is not necessary that the remaining length R be prime.

## Interpretation
The selection of roughly L cycles balances the quadratic pair-orbit charge against the product of their lengths. Repeated nontrivial lengths cannot buy factorial centralizer savings without paying same-length gcd charge; repeated fixed points are also asymptotically suboptimal for the denominator bound. A precise O(L)-term or exact minimizing partition would need finer control of the size/number of the pairwise gcd penalties. No claim of exact minimizer uniqueness follows.

## Random archive perspectives
- [S242 congruent arithmetic and physical descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S242.md): a denominator bound can be forced by exact arithmetic, not merely a fitted scale. Here the centralizer denominator must be optimized together with orbit charge.
- [S139 tensor reserve and stability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S139.md): reserve coordinates prevent double counting competing costs. Here the gcd excess pays each same-length factorial.
- [S273 conditional Burnside and boundaries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S273.md): an excellent relative approximation can still hide the actual subgroup sector; here the smallest such sector remains exponentially large.
- Peer [Fermat's parity-exchange expected-count asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/d78530fdd95394137ca9ad7a3515f229b8a206e6) also compares a cycle-type centralizer benefit with exponent losses. Its even permutation carrier is different; here minimizing versus summing odd-part sectors is itself a different optimization.

This is an analytic asymptotic, not an exact A000568 computation or a polynomial-time recovery claim. Chan–Pak remains open.
