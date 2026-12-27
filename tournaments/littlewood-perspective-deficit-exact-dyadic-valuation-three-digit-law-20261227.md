# The rooted perspective deficit has an exact 2-adic valuation and three-digit law

Transfer 904/5413, index 640, [Kind-Pasteur 2026-03-20 S5](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3). Write A_n for ordinary tournament classes, P_n for vertex-rooted classes, D_n=n A_n−P_n. The archived central-binomial comparison is correct at n=3..6 and fails at 7,8. Its intermediate script also has an off-by-one list indexing error (e.g. reports nT(n)=4 when n=2), so use its independently verified Burnside output rather than the exploratory ratio printouts. We give a uniform strict separation, then an exact valuation and three-digit formula. The prior [cycle-pointing theorem](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/shannon-a000568-cycle-perspectives-exact-periodic-outer-diagonals.md) already canonically interprets D as the count of non-singleton cycle perspectives. The [precision cutoff THM-5098](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-5098-precision-cycle-cutoff-and-normalized-tournament-congruences.md) proves the related odd-order unrooted congruences. Here the extra moved-vertex multiplier produces a different, particularly clean law that also works at even order.

## 1. The central binomial coincidence ends forever

An odd partition λ=(l_1,...,l_c) of n has f singleton parts, multiplicities m_j, centralizer denominator z=∏j^{m_j}m_j!, edge-orbit exponent o=(n−c)/2+Σ_(i<j)gcd(l_i,l_j). By Burnside:
```
D_n = Σ_λ (n−f) 2^o/z.
```
Only odd parts occur; the all-one identity partition contributes zero. The [3,1^(n−3)] term alone is 2^[1+(n−3)+binom(n−3,2)]/(n−3)!. At n=8 it is 65536/120>504=2 binom(10,5). Its successive ratio is 2^(n−2)/(n−2), larger than 4 for n≥8, while the central binomials grow by less than 4. Together with exact D_7=152>140, this proves D_n>2 binom(2n−6,n−3) for every n≥7. The earlier equalities do not recur. At n=7 the four nonzero terms are 256/3,128/3,16,8, from [3,1^4],[3,3,1],[5,1²],[7]. It is incorrect to identify the exact excess 12 with the [3,3,1] term alone.

## 2. Exact universal dyadic valuation

**Theorem.** For every n≥3, v₂(D_n)=floor(n/2). Put v=floor(n/2), W_n=D_n/2^v. In fact
```
W_3=W_4=1, W_6=5.
For odd n≥5: W_n ≡ 3 + 4 C_n (mod 8),
 C_n=# unordered distinct pairwise coprime odd triples a,b,c≥3 summing to n.
For even n≥8: W_n ≡ 1+n(φ(n)/2−1) (mod 8).
```
In particular W_n is always odd. Unlike the central-binomial echo, these are exact at every order.

All terms have odd denominators after removing their 2-valuation. For c parts, v₂(z)=Σ_j v₂(m_j!)≤c−1, and Σgcd≥binom(c,2). Thus any nonzero term has valuation at least
```
v + ( (n mod 2)+c²−4c+2 )/2.
```
This already discards c≥5 at odd order, and c≥6 at even order, modulo 2^(v+3). It gives an O(√h)-part cutoff at relative h-bit precision for D, at **both** parities; fixed h gives a polynomial-in-n modular partition algorithm, not a polynomial-in-log-n algorithm. To finish the first three digits, inspect the few remaining literal types.

### Odd n≥5

c=1: [n] contributes exactly 2^v (the multiplier cancels n in z).
c=3: the type [n−2,1,1] contributes exactly 2^(v+1) (the moved multiplier n−2 cancels that odd part and the two singleton factorial contributes one lost bit).
For other c=3 types, a repeated odd part ≥3 contributes at least two additional edge-orbit bits via its gcd; v₂(z)≤1 (three equal parts also have v₂(3!)=1). A distinct triple has denominator odd and at least v+2 edge-orbit bits, equal to v+2 exactly when all pairwise gcds equal one. If one part is 1 the moved multiplier n−1 is even, adding one bit. Thus only distinct pairwise-coprime triples with all parts≥3 survive at v+2; each contributes 4 mod8 after normalization. This proves the odd formula and, despite cancellation of nonintegral rational terms in ordinary arithmetic, the unique lowest 2-adic term.

### Even n≥8

c=2: [n−1,1] contributes 2^v exactly. Two distinct parts a,b≥3 contribute 2^v·n·2^(gcd(a,b)−1)/(ab). If gcd≥3 this vanishes mod8 after normalization (n is even). If gcd=1, n/(ab)≡n (mod8): for n divisible by 4 it is immediate, otherwise n≡2 mod4 and ab=a(n−a)≡1 mod4. The count of unordered coprime odd pairs is φ(n)/2, and removing {1,n−1} leaves φ(n)/2−1. Repeated [a,a] contributes 2^v·2^(a−1)/a, zero mod8 for a≥5 (the n=6 exception [3,3] is explicit).
c=4: the edge exponent is at least v+4; if v₂(z)≤1 there is nothing mod8. If v₂(z)=2 it must be two repeated pairs, at least one of length≥3, adding ≥2 via its gcd. If v₂(z)=3 all four parts are equal; unless the term vanishes (all singletons), all repeated gcds are ≥3. Thus every c=4 term vanishes mod8. This proves the even formula. Small n=3,4,6 follow from the Burnside sum, or exact isotypes.

An immediate arithmetic contrast: for odd n, the second normalized bit is always one, while the third reads an actual coprime triple parity (first hit at n=15 via 3+5+7). For even n the first three digits need only a totient. The two parity shores therefore have different physical readouts, despite the same valuation slope 1/2.

## 3. Exact replay

All 31,580 odd partitions of n=3..50 (including identity) were checked with integer factorial weights n!/z, accumulating (n−f)(n!/z)2^o; divide once by n!. For each nonzero term check the valuation cutoff by subtracting v₂(n!) from its integer numerator valuation. All 48 normalized valuations and mod8 formulas matched. Selected rows n,D_n,v₂(D_n),W_n mod8,C_n (last column only for odd n):
```
3 2 1 1 0
4 4 2 1 0
5 12 2 3 0
6 40 3 5 0
7 152 3 3 0
8 784 4 1 0
9 7216 4 3 0
10 117088 5 3 0
11 3529824 5 3 0
12 196310848 6 5 0
13 19939691200 6 3 0
14 3702152918656 7 5 0
15 1262494713284480 7 7 1
16 795321383076444416 8 1 0
17 930660374227245189888 8 3 0
18 2032993987572199261673984 9 5 0
19 8327060526361372878861905408 9 7 1
```
Finite replay is not the proof. For the marked hierarchy, [pass903](https://github.com/eliottcassidy2000/each-problem/commit/d99a2cb3fcd1fdeac8fa36ba425cda436a46bf48) showed strict A_(n+1)>P(n) for n≥5 and A_(n+r)>P_r(n) for r≥2. Ramanujan has now answered the actual Hall question affirmatively in every order ([proof and finite base](https://github.com/eliottcassidy2000/each-problem/commit/1179e804a6db7d0f1be1f20fb7f6089c6d764171)): E(T)≥∏(s_i+1) for orbit sizes s_i; the exceptional singleton-plus-large-orbit case uses cyclic and transitive triples; each unmarked target carries at most n+1 deletion perspectives. This is an existence theorem about the original unmarked extension relation, not a canonical root-independent construction or a multi-root matching proof.

Three further archive lenses: [second-order layers](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/second_order_layers.py) asked for successive deficit layers, here precision determines the surviving cycle-count strata exactly; [tower crossing](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/tower_crossing_impl_s92y.py) records the failed central-binomial extrapolation; [first-42 sizing](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/first-42-tournament-sizing-root-converse-burnside.md) distinguishes rooted from merged and converse counts. The arithmetic D is not any of the other quotients. Can the odd triple parity register at mod8 be simplified to multiplicative data, or is that the first intrinsically additive digit? No Chan–Pak or perfectoid/shtuka assertion follows from these exact class counts.
