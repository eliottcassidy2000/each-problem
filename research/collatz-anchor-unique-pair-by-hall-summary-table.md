# Frozen Collatz anchors: a short independent proof of the unique exceptional pair

For an odd anchor A_0 with 3-free part A>1 and distinct odd exponents p<m, the exact [slope-collision reduction](https://github.com/eliottcassidy2000/math/blob/6a0cb07cbb875252c8fbe94201e404d123fa1007/research/ramanujan-collatz-frozen-anchor-pair-classification-and-no-triples.md) gives
```
3^k = A^d + t,   d=m−p,   t|d,   p=(d/t)A^d,
A≥5, k odd, d≡2 mod4, t≡2 mod24.
```
We give a small independent certification of the same global result as Lagrange's full data-table sieve: the only solution is A=5,d=t=2,k=3, i.e. (25,27). The certificate uses the published **summary** Table 5 rather than parsing the 296,425 integral points. It does not assert actual Collatz orbit meetings.

## 1. Check the global gap bound

Use Table 1, row m=10, and Corollary 2 of [Laurent, Acta Arithmetica 133 (2008), p. 328](https://www.impan.pl/shop/en/publication/transaction/download/product/82485#page=4). The logarithms of A and 3 are positive and multiplicatively independent because 3∤A and A>1. Set the height bounds to log A and log 3, both greater than one, and D=1. For the nonzero form Λ=k log 3−d log A, the parameter b'=d/log 3+k/log A is <2d when d≥2800, since 0<Λ≤d/A^d. Laurent, together with this latter upper bound, forces
```
d − log(d)/log 5 ≤ 25.2 log(3) max(10, log(2d)+0.38)^2 .
```
At d=2800 the left side is >2794 and the right side <2772. Beyond there the left derivative exceeds 0.99. The right derivative is zero on the constant branch and otherwise at most 55.44(log(2d)+0.38)/d<0.2, since the latter decreases there. Thus d<2800. This verifies the ingredients of the previously announced Laurent cutoff in this setting.

## 2. An even negative parameter never enters the summary exception table

Let u=A^(d/2). Write k=3j+s with 0≤s≤2, and put X=3^(j+s), Y=3^s u. Then
```
Y²=X³+K,   K=−3^(2s)t.
```
K is negative and even, and |K|≤81·2799<10^7. Bennett and Ghadermarzi solve the integral-point problem for all nonzero K in this range; their [Table 5, p. 644](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/CB62147F66768E3777082ABC1DBFCE27/S1461157015000182a.pdf/mordells_equation_a_classical_approach.pdf#page=12) lists the parameters with some √X/|K|>1. Every listed negative parameter is odd. It follows that our X≤K². The statement used is the completeness of the published range and summary table, not a conjectural all-parameter Hall bound.

Cubing X≤K² and simplifying gives
```
A^d < 3^k ≤ 3^(10s) t^6 ≤ 3^20 d^6.
```
But 5^26 > 3^20·26^6 and 5^d/d^6 increases for d≥26. Thus d<26. Since t≡2 mod24 and t|d, t=2. The same inequality now gives 3^k≤3^20·2^6<3^24, so the remaining scan is just the odd k=3,5,…,23. Among those, 3^k−2 is a square only at k=3 (square 25). Hence A^d=25, which forces A=5,d=2. Conversely these integers satisfy the original slope equation. This certifies the global arithmetic slope classification independently of the large-table parser.

## Archive bridges

- [Doubled-prime resonance-balance notebook](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47): parity can split a search into structurally different channels. Here the even negative parameter lane misses the entire exceptional table.
- [Mersenne-width spectral observer](https://github.com/eliottcassidy2000/math/commit/1aadedccbbb6716c2d1a9f5e290337d1dbe3ba3f): use a sufficient specialized observer instead of recovering more data than the question requires. Table 5 replaces the full list of Mordell points.
- [Period-four guard ledger](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2): a small retained congruence gate has force only after the actual physical range is bounded. Here d<26 makes t mod 24 decisive.
- The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) emphasizes retaining the relevant parity mark through a quotient. Here it is the sign and parity of K, not merely its size.

This acknowledges Ramanujan's slope-pair reduction and Lagrange's Laurent bound and independently checks uniqueness by a different, shorter table route. Anchors whose 3-free part is one have the separate usual power-of-three classes.
