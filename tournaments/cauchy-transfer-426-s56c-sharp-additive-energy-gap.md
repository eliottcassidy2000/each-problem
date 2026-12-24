# S56c transfer: sharp first energy gap and the exact interval spectral extremum

Source https://github.com/eliottcassidy2000/math/commit/7409de8dc4b66858827f709b2e33d06acdef81d0, which proposed additive-energy explanations of the Paley-to-interval crossover. The unwrapped trace alternation requires the later wrap correction (https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97). Here is a separate exact energy theorem; it does not treat closed walks as simple paths.

**Theorem.** Let p=2d+1 be prime, d≥3, and S be a skew connection set of size d. Let r(x)=|S∩(S+x)| and E(S)=Σ_x r(x)^2. The interval I={1,...,d} uniquely maximizes E up to multipliers:
    E(I)=(2d³+d)/3.
Every noninterval skew set satisfies the sharp gap
    E(I)−E(S) ≥ 4(d−2).
Equality occurs for the single endpoint flip J={1,...,d−1,d+1}. Moreover the entire autocorrelation histogram of every equality case is the interval's histogram except that the counts at r=d−1 and r=0 each fall by 2, and the counts at r=d−2 and r=1 each rise by 2 (combine changes when bins coincide).

Proof. Put F_t=Σ_x min(t,r(x)). Pollard's generalization of Cauchy–Davenport (https://doi.org/10.1112/jlms/s2-8.3.460) gives F_t≥t(2d−t). The interval attains equality for every t. The pointwise identity r²=(2d−1)r−2Σ_{t=1}^{d−1}min(t,r) yields
    E(I)−E(S)=2Σ_{t=1}^{d−1}[F_t−t(2d−t)].
By Vosper (https://doi.org/10.1112/jlms/s1-31.2.200), for t=1, equality implies S is an arithmetic progression: |S|+|-S|=p−1 and the extremal sumset size p−2 excludes the complement exception. For 2≤t≤d−2, the inverse equality theorem of Nazarewicz, O'Brien, O'Neill and Staples, Theorem 3 (https://www.impan.pl/shop/en/publication/transaction/download/product/82135), implies equality only for arithmetic progressions: the saturated, full-threshold, and size-t+1 exceptions do not apply. At t=d−1 equality always holds because r(0)=d and all other r≤d−1 in a prime cyclic group.

If S is not a progression then all d−2 indicated slacks are positive. Symmetry r(x)=r(−x) shows F_t≡t mod2, and the lower bound t(2d−t) has that parity. Thus every slack is at least 2, proving the gap. For a progression, scaling by its common difference makes it an ordinary interval of length d which avoids 0, and skewness leaves only {1,...,d} or {d+1,...,2d}; indeed any other starting point makes it contain the opposite pair d,d+1. They are multiplier-equivalent.

For J, the ordinary positive differences have r(1)=d−2 (one below I), r(d)=1 (one above I), and all other r(j), 2≤j<d, match I. Each positive difference has its negative twin. Hence E(I)−E(J)=2[(d−1)^2−(d−2)^2−1]=4(d−2). Every equality case must have F_t−F_t(I)=2 exactly for t=1..d−2 and zero otherwise. Taking discrete second differences recovers the stated histogram changes.

The exact spectrum squared moment M2 of the preceding S56b transfer equals pE−d⁴. Consequently the second spectral moment's first gap is *exactly* 4p(d−2), not merely a numerical spread estimate. At p=19 this is 532; at p=29 it is 1392.
For Paley p≡3 mod4, r(0)=d and all nonzero r=(d−1)/2, so E(Paley)=(d³+d)/2 and E(I)−E(Paley)=binom(d+1,3). This also proves the archived additive-energy comparison at all such primes.

Finite independent confirmation of the first energy gap:
p=7,11,13,17,19,23,29 → 4,12,16,24,28,36,48.
The theorem is about additive energy and fourth spectral mass, not Hamilton-path maximization. Indeed Paley defeats I at 7 and 11 while this energy always prefers I. The sharp slack decomposition suggests a meaningful quantitative parameter for testing the OCF packing crossover, without claiming it determines H.
