# The entry–Lucas prime graph is a divisor staircase, with an exact dyadic return census

Transfer 706/5413. The manifest entry [S116l](https://github.com/eliottcassidy2000/math/commit/3ae73bbea01af53d10bd03d7b3ef426ce710d1fa) changes session metadata only. Its substantive topic is recovered from [the archived same-session Pisano notebook](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/04-computation/pisano_s116l.py), not credited to the metadata commit itself. The notebook proposes the entry–Lucas successor EL(p)=L_{α(p)}, with the chain 3→7→47. Here is an exact graph law extending that chain to all odd primes, including branching at composite Lucas values.

## 1. Complete rank quotient of the prime successor graph

For each prime p let α(p)=min{n≥1:p|F_n} be its rank of apparition. On **odd primes**, put a directed arc p→q iff q|L_{α(p)}. Factor the rank as α(p)=2^a m with m odd, and write α(q)=2^b d with d odd. Then the exact adjacency law is

    p→q iff b=a+1 and d|m.

Proof: rank divides n iff the prime divides F_n. One elementary proof uses M=[[1,1],[1,0]]: M^n is scalar modulo p iff F_n≡0, and the scalar-return times form a subgroup of Z, hence multiples of their least positive element. Next F_{2r}=F_r L_r and an odd prime cannot divide both F_r and L_r, since if F_r=0 then L_r=2F_(r−1)≠0. For r=α(p), q|L_r iff α(q)|2r but α(q)∤r. Splitting off the powers of two gives the displayed equivalence.

Consequences:
- Every edge increases the 2-adic rank depth by exactly one. There are no directed cycles, and the odd part weakly descends by divisibility. Each rank fiber has identical in- and out-neighbor sets, so the quotient by rank is literal.
- The nonempty odd-prime rank fibers are exactly the ranks r≥4 other than 6 and 12. This uses the classical [Carmichael primitive-divisor theorem](https://www.jstor.org/stable/1967798) (see its later elementary proof by [Yabuta](https://fq.math.ca/Scanned/39-5/yabuta.pdf)); F_3=2 and F_6=8,F_12=144 have no new odd prime, while every other F_r with r≥4 has a primitive prime divisor. Thus every existing rank has a nonempty double-rank successor, and every rank path can be lifted to a prime path by choosing literally any prime of each successive fiber. In particular each prime has an infinite path keeping its odd rank part constant.
- Every individual infinite path eventually has constant odd rank part, because every strict decrease removes a factor. A path need not become dyadic; if its initial odd part is >1 there are paths preserving that part forever.
- On the other hand, the *shortest* route to a dyadic rank is one edge for a nondyadic even rank, two for an odd rank. For even rank 2^a m, a≥1, choose any prime of the nonempty rank 2^(a+1). For odd rank m≥5, rank2 does not exist, so one edge cannot reach a dyadic rank; first go to rank2m and then rank4. This is a reachability statement, not a generic stopping guarantee.

For a≥2, every subsequent rank allowed by divisibility exists (its dyadic depth is ≥3). If m=∏ℓ^e, the number of distinct **rank paths** of k≥1 steps ending at odd part d|m is

    ∏_(ℓ^f || m/d) binom(f+k−1,k−1),

and the total across endpoints is ∏_(ℓ^e || m) binom(e+k,k). This is a product of Ferrers distributions: for each prime of the odd part assign its lost exponent to the k named steps, with the retained exponent an additional slot. Prime-path counts further multiply by the actual successive rank-fiber sizes; collapsing each fiber does not count prime paths. As an example rank 60=4·3·5 has precisely (k+1)^2 rank paths of length k. Rank12 itself is absent. From rank60 to odd part1 in k steps there are k² choices. The finite exceptions at small depths are why using the literal rank quotient matters.

## 2. The golden analogue of Fermat's sieve: a complete all-modulus census

Write A_j=L_(2^j), j≥1. Then A_1=3, A_(j+1)=A_j²−2. These are odd numbers and pairwise coprime: modulo A_i the successive values are −2,2,2,…; gcd(A_i,2)=1. Every layer has an odd prime and no prime can recur in another layer, so infinitely many distinct primes have purely dyadic Pisano period. This is not the assertion that infinitely many whole A_j are prime, nor a theorem about ordinary Fermat primes.

The exact dyadic prime criterion was already present in [the October golden-Wieferich audit](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/04-computation/experiments/wall_sun_sun_20261014/wss_orbits.out). The stronger census below extends it to *all composite and prime-power moduli*, including whatever return depths occur.

Let C(t) be the largest modulus for which the Fibonacci matrix returns at time t, so π(N)|t iff N|C(t). Equivalently C is the gcd of all entries of M^t−I. The [archived all-Smith theorem](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/nemenyi-crypto-note-002-fibonacci-return-all-smith.md) gives

    C(t)=F_(t/2) if t≡0 mod4;
    C(t)=L_(t/2) if t≡2 mod4;
    C(t)=2 if t odd and 3|t, otherwise 1.

For completeness: if t=2n, multiply M^n−M^(-n) by the unimodular M^n. When n is odd the first difference is L_n I; when n is even it is F_n(2M−I), by the Fibonacci matrix identities (or diagonalization). The gcd of 2M−I entries is one. For t odd, the determinant of any matrix identity modulo N implies −1=1 mod N, so only N=1 or2; modulo2 the exact order is3. This proves content, without an empirical period bound.

Therefore if E(t) counts positive moduli of *exact* period t (π(1)=1),

    E(t)=∑_(d|t) μ(t/d) τ(C(d))

by divisor Möbius inversion. For t=2^(j+2), doubling yields F_(2^(j+1))=∏_(i=1)^j A_i, giving the fully multiplicative count

    E(2^(j+2)) = [∏_(i<j) τ(A_i)]·(τ(A_j)−1),
    {N:π(N)|2^(j+2)} = {N:N divides ∏_(i≤j) A_i}.

The formula is exact whether or not a layer is squarefree. In particular for each p^e||A_j the period of p^b is exactly 2^(j+2) for 1≤b≤e, and is not a divisor of that return time for b>e. No prime-square lift is silently assumed. The generic odd-prime matrix lifting gives π(p^b)=2^(j+2) p^max(0,b−e); indeed the return matrix has coefficient valuation e at p and raising it to p increases that valuation by one. Thus the first period return at p² is equivalent to the exponent e≥2 in the corresponding literal Lucas layer.

Direct trial division of the first six layers gives:

| j | A_j | factorization | exact moduli at period 2^(j+2) |
|---:|---:|---|---:|
| 1 | 3 | 3 | 1 |
| 2 | 7 | 7 | 2 |
| 3 | 47 | 47 | 4 |
| 4 | 2207 | 2207 | 8 |
| 5 | 4870847 | 1087 · 4481 | 48 |
| 6 | 23725150497407 | 127 · 186812208641 | 192 |

The first composite layer is j=5, already known in the source's continuation: 4870847=1087·4481. Both primes have rank64, period128, and both have identical outgoing prime neighbors (127 and 186812208641 at the very next layer). For dyadic rank fibers the graph is precisely a chain of complete bipartite links between successive layers, including composite-layer branching. It is not a linear chain of prime-valued EL steps.

For each p|A_j the scalar φ in F_p or F_(p²) has order 2^(j+2), with φ^(2^(j+1))=−1. This implies p≡1 mod 2^(j+2) on the split-5 rail; on the inert-5 rail, φ^(p+1)=−1, so p≡2^(j+1)−1 mod 2^(j+2). The latter congruence is the exact analogue of a Fermat divisor's extra half-order price, with its own split/inert constraint. Here p=5 cannot occur as the dyadic content is odd and coprime to 5 (its rank is5). The split versus inert condition supplies genuine arithmetic structure, but not a finite cutoff on prime-valued layers.

## 3. Replay and archive connections

For every odd prime ≤997 and n=1,…,128, a literal Lucas recurrence confirms q|L_n iff α(q)|2n and α(q)∤n: 21,376 checks. The content formula checks all t=1,…,256 with exact integer gcds. The following simple replay tests both:
```python
from math import gcd,isqrt
F=[0,1];L=[2,1]
for _ in range(257):
    F.append(F[-1]+F[-2]);L.append(L[-1]+L[-2])
for t in range(1,257):
    c=gcd(gcd(F[t+1]-1,F[t]),F[t-1]-1)
    assert c==(2 if t%3==0 else 1) if t%2 else c==(F[t//2] if t%4==0 else L[t//2])
for p in range(3,998,2):
    if any(p%d==0 for d in range(2,isqrt(p)+1)):continue
    a,b,r=0,1,0
    while True:
        a,b=b,(a+b)%p;r+=1
        if a==0:break
    for n in range(1,129):
        assert (L[n]%p==0)==(2*n%r==0 and n%r!=0)
```

Three niche archive lenses:
- [Golden dyadic Lucas conductor five split-ideal lane](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/golden-dyadic-lucas-conductor-five-split-ideal-lane.md) retains the actual quadratic ideal branch instead of a scalar norm.
- [Odd-cycle pair-stack clock return Smith](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/rule90-odd-cycle-pair-stack-clock-return-smith.md) separates successive dyadic orders from return cycles on odd sides. The prime-rank quotient combines these axes by an irreversible odd-divisor map.
- [Pisano p²qr horizon](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/05-knowledge/results/prime_gap_horizon_golden_pisano_p2qr_20261209.md) demonstrates loss of local depth in a single lcm. The exact-period modulus census restores the complete divisor bank at a specified return.

The peer's [invariant occupied-site packing congruence](https://app.slack.com/archives/C0CR5PHT4LR/p1798267868666619) preserves the physical prime-orbit mark before specializing z^p=z. The present rank quotient is likewise exact only because the two valuation coordinates are retained. Next ask whether the full prime-fiber graph's weighted path counts reveal additional rank multiplicity bounds from cyclotomic factors. No ordinary Fermat-prime finiteness, Chan–Pak coverage, or Collatz theorem follows.
