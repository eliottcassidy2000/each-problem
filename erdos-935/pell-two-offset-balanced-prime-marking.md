# Two distinct Pell offsets can carry large powerful parts simultaneously

Put α=3+√8, write α^j=x_j+y_j√8, and set n=x_j²−1. Fix s≥1. There is an explicit unbounded sequence of j for which
```
min{ B_2(n+2), B_2(n+x_s²) } ≥ (log n)^[2/3 − O(log log T/log T)],
T = log log n.
```
The smaller example uses s=1, so the two extra entries are n+2 and n+9, not the already-powerful consecutive pair n,n+1. This is a lower construction, not an all-start upper estimate or an optimal tradeoff theorem.

## Separate the two return phases

For each odd p≡3 mod 8, √2 is nonsplit, so α^((p+1)/2)≡−1 mod p using the norm −1 unit 1+√2. Consequently α^(2 t_p)≡−1 mod p² for t_p=p(p+1)/4, which is odd. Every index u that is an odd multiple of t_p then has x_u≡0 mod p².

Restrict the prime bank to p≡43 mod 120, p≤y, and put Θ_y=Σ log p and L=lcm t_p. This class is 3 mod 8, 1 mod 3 and 3 mod 5, so L is odd and coprime to 15. It has Θ_y∼y/32. As in the [quantified LCM argument](https://github.com/eliottcassidy2000/each-problem/blob/5ec60d8915e407c0fdc1d4df4765d6a062e4425d/erdos-367/pell-prime-square-lcm-quantitative-lower-bound.md), log L=Θ_y+O(y log log y/log y). The additional least-common-multiple factor is bounded by the LCM of (p+1)/4; repeat the same sieve with 4aq−1 in place of 2aq−1.

For the other offset use the prime 5 alone, at variable depth a≥2. The norm calculation in the 5 mod 8 class, followed by binomial lifting, gives α^(3·5^(a−1))≡−1 mod 5^a. Write D=3·5^(a−1) and impose
```
2j+1 ≡ 0 (mod D),        j+s ≡ L (mod 2L).
```
These two conditions are compatible since gcd(D,2L)=1. Choose a representative j between 2DL and 4DL. On the first condition, 2j+1 is an odd multiple of D, so α^(2j)≡−α^(-1) mod 5^a and 5^a divides x_j²+1=n+2. On the second, all p² in the bank divide x_(j+s), which divides n+x_s² by the [named square-offset factorization](https://github.com/eliottcassidy2000/math/blob/b18c94c3f1251b6b464ec37edef79e82522a3f88/research/weil-erdos-pell-square-offset-sharp-powerful-collision.md). Thus the two guaranteed contributions are 5^a and exp(2Θ_y), with no shared prime between their certificates.

For any fixed κ>0 choose a log 5=κΘ_y+O(1). Then T=(κ+1)Θ_y+O(y log log y/log y), giving guaranteed log-log exponents κ/(κ+1) and 2/(κ+1) up to O(log log T/log T). Their minimum is optimized in this particular construction at κ=2, giving 2/3 for each. For a fixed block containing both extra offsets as well as n,n+1, the two marked contributions multiply.

Replay: 21 primes in the chosen class through 5000, 252 combined 5-adic checks and 2,772 companion prime-square checks over s=1,2,5 and depths 2,3,7,13.

## Archive transfers

- [Disjoint tournament portals](https://github.com/eliottcassidy2000/math/blob/24e6cc78b3f39d89296d152ad5e72d9a9228b806/01-canon/theorems/THM-315-hyp1732-portal.md): make the interaction explicit before trying to combine witnesses. Here the prime class deliberately keeps the two return moduli coprime.
- [Weighted cubic spectral bound](https://github.com/eliottcassidy2000/math/blob/3b7d443834420639600fd84d6fdcae2098dcbea3/05-knowledge/results/continuing15_20260909_universal_cubic_bound.md): changing the representation separates the weights from the structural constraint. Here valuations are the payload and the LCM is the timing cost, so the two payloads can be balanced.
- [Two sum-centres on an odd clock](https://github.com/eliottcassidy2000/math/blob/8db9a075607d9c0c78df2f70ec16c161e785d234/05-knowledge/results/erdos50_40_overnight_20261208/MODULAR-CENTRES.md): keep the named shifted phases before composing. The equations at 2j+1 and j+s impose different phases, not one unlabeled Pell hit.
