# Full odd composite-size extension of the matching-cell Burnside formulas

**PROVED for the actual two cyclic regular cells joined by a permutation matching; not an enumeration of all tournaments.** Historical S40, pass 8, index 5038 in reconciled manifest. Source: [prime cell Burnside formulas and displacement necklaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session40_marked_ports_square_sum_20261023/PRIME_CELL_BURNSIDE_FORMULAS.md). Its prime assumption is now removed.

For any odd n≥3 let R_n be the cyclic tournament with positive steps 1,...,(n−1)/2 on Z/n. Join two copies by q∈S_n as in the source (A_i→B_j iff j=q(i); all other cross edges B→A). The internal short arc i→i+1 is distinguished by the common-outneighbor maximum, so Aut(R_n)=C_n even for composite n. Degree separation makes the two cells intrinsic. Ordinary isomorphism is precisely rotation double orbit; converse acts as q→r q⁻¹ r for r(i)=−i.

For each divisor d|n write c=n/d, φ Euler's totient. Then
```
N_n = (1/n²) Σ_{d|n} φ(d)^2 d^c c!
F_n = (1/n) Σ_{d|n} φ(d) R(d,c)
M_n = (N_n+F_n)/2
R(d,c) = Σ_{0≤2j≤c} c! d^j / [2^j j! (c−2j)!].
```
N ordinary, F self-converse, M merged.

Proof of N: a translation pair fixes q iff the two translations are conjugate in S_n. They have precisely c cycles of length d; each order class contains φ(d) translations, and the permutations conjugating one marked translation to the other form a coset of its centralizer of size d^c c!. Burnside gives N.

Proof of F: in the converse coset the fixed equation is equivalent to u²=t_{b−a} after the source's change u=q t_a r. A permutation squaring to a translation with c odd-length d-cycles must commute with that translation. Its induced permutation on the c cycles is an involution. Each unpaired d-cycle has a unique internal square root since d odd. For each paired pair of cycles, u interleaves them in exactly d possible ways (one phase is free; the other is fixed by requiring the prescribed square). Thus R(d,c) is the stated involution sum weighted by d per pair. There are n φ(d) choices of a,b whose difference has order d, giving F by the converse coset Burnside identity. The prime formulas are the special cases d=1,p.

The entire ordinary automorphism distribution is also exact. The translation-pair stabilizer projects injectively to either C_n, hence is cyclic of some order e|n. Let A_d count permutations with d dividing that stabilizer order. The domain subgroup of order d is unique and its image must have order d; choose its unit slope in φ(d) ways, and intertwine the two translations in d^c c! ways. Therefore
```
A_d = φ(d)d^(n/d)(n/d)!
Q_e = Σ_{e|d|n} μ(d/e) A_d
#ordinary orbits with automorphism order e = e Q_e/n².
```
This records the exact denominator required for Hamilton-path flag weights, including intermediate stabilizers unavailable in the prime family.

## Exact checks
| n | ordinary | self-converse | merged |
|---:|---:|---:|---:|
|3|2|2|2|
|5|8|6|7|
|7|108|34|71|
|9|4492|294|2393|
|15|5811886656|689996|2906288326|

For n=9 exhaustive normalized permutations q(0)=0 (8!=40,320), canonicalizing every rotation of the displacement word and its inverse-reflection, independently recover 4,492/294/2,393. The stabilizer-order histogram of ordinary classes is 4,476 of order1, 10 of order3, 6 of order9. The n15 row is a formula evaluation, not exhaustive tournament search.

The displacement necklace remains exact at composite n: the successive partial sums must visit every element of Z/n exactly once, including nonunits. Thus the archived five-cell mod8 repair, prime displacement word, and marked Hamilton flag denominator now have composite orbit counterparts. This separates the user's odd/even enlargement and automorphism recursion from primality itself. Next: characterize self-converse types separately by stabilizer order via the paired-cycle weighted roots, then ask how an actual complement-line move transports the marked orbit denominator.
