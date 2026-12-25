# Prime-exponent vectors in the actual tribonacci tournament tower

Archive transfer 547/5413: [Kind-Pasteur S106d](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0). The archive gives prime factors assigned metaphorical roles (7 as obstruction, 13 as regularity, 189=27·7). The assignments themselves prove nothing. There is a concrete prime-exponent vector in the strong width-one ribbon R_n: its H count h_n satisfies h_0=h_1=h_2=1, h_(n+3)=h_(n+2)+h_(n+1)+h_n. Continue the [dyadic isometry theorem](https://github.com/eliottcassidy2000/each-problem/commit/97da22a068dee1166ccf900baca4dd687051c05a) at four odd primes. The exact joint constraints below are for that physical H sequence, not trace, norm, standard tribonacci with initial 0,0,1, or all strong tournaments.

## Results

Writing v_p for valuation, the following are exact for every n>=0.

* At 3, v_3(h_n)=2 if n=5 mod13, equals 1 if n=3,8,9 mod13, and is zero otherwise. In particular **no strong width-one count is divisible by 27**: 189 is excluded from this tower regardless of its 7-factor.
* At 7 the positive valuations lie exactly at n=9 mod16. There are three simple p-adic roots on index progressions modulo 48. At precision a>=1, the fraction of integers with v_7(h_n)>=a is 1/(16·7^(a-1)).
* At 13 positive valuations are exactly at n mod168 in {34,42,90,98,146,154}. Each is a simple p-adic root chart; fraction v_13(h_n)>=a is 1/(28·13^(a-1)). Every such index is 2 mod8, versus 1 mod8 for the 7-positive branch. **No single strong width-one ribbon has H divisible by 91** despite modular realizability in broader families.
* Moreover **13² divisibility forces n=3 or7 mod13**, hence v_3 is 1 or0 respectively; half of the 13²-positive indices (and half at every deeper level) give each value. Thus 9·13² is impossible on this tower. At exactly v_13=1, the conditional v_3 distribution on (0,1,2) is (17/24,5/24,1/12).
* The ramified prime 11 behaves differently: on each of the ten physical index progressions n=b+10j, b=0,...,9, j↦h_n is an exact 11-adic isometry onto Z_11. Hence at every precision r the *exact* period is 10·11^r and each residue occurs ten times, with one occurrence per b-chart. In the natural index measure Pr(v_11>=r)=11^-r. This distribution is independent of any fixed congruence condition on n whose modulus is coprime to 11 (condition also on b before applying CRT). In particular it is independent of all the fixed-depth 2,3,7,13 valuation tests above.

The 3 and 7 valuation tests are independent by CRT because 13 and 48·7^(a-1) are coprime; the 3 and 13 tests are not. Prime factorization vectors alone therefore fail to encode the named shared index.

## Proof and exact lift chart

Let M=[[1,1,1],[1,0,0],[0,1,0]], advancing (h_(n+2),h_(n+1),h_n). If M^P≡I mod p, write M^P=I+pB. For odd p binomial expansion of commuting matrices gives
```
M^(P p^t)≡I+p^(t+1)B mod p^(t+2), t>=0.
```
For n=b+Pj and a fixed row b, Δ=(h_(n+P)−h_n)/p mod p is independent of j because the state modulo p is unchanged on that progression. If Δ is a unit then each next digit of j changes the corresponding next digit of h by a unit; telescoping odd or prime-to-p multiples yields exact isometry v_p(h_(b+Pj)−h_(b+Pj'))=1+v_p(j−j'). A residue-zero base row has exactly one lift at each depth. This proves the full infinite tower after one finite period and one slope check, not a finite-height extrapolation.

For 7,13 the matrix periods modulo p are respectively P=48,168 (verified by companion multiplication). Direct recurrence over one period lists all the zeros and gives the initial h_b/p and slope Δ mod p:
```
p=7:   (b,h_b/p,Δ)=(9,1,1),(25,3,4),(41,1,2).
p=13:  (34,10,11),(42,1,10),(90,2,7),(98,0,4),(146,0,8),(154,4,12).
```
Every slope is nonzero. The six 13² first lifts n=b+168j at j=5,9,9,0,0,4 are respectively 874,1554,1602,98,146,826, alternating residues 3 and7 mod13. Deeper lifts preserve these residues. For v_13=1 each of the six rows has 12 surviving j mod13: across the six whole rows of 13 choices, the v_3 categories have sizes 54,18,6; remove three from the first and three from the second, leaving 51,15,6 out of 72. This also proves the claimed conditional distribution.

For 3, the single state period mod27 is 117. Within n mod13, its nine lifts give h mod27 divisible by 3 only on rows 3,5,8,9, with respective sets {3,12,21},{9},{3},{24}. None is zero mod27. This certifies the exact bounded valuation uniformly in n; no Hensel extrapolation is required.

For 11, f(X)=X³−X²−X−1 factors (X−7)²(X−9) mod11, the exceptional odd ramified prime from discriminant -44. Both eigenvalues have order dividing ten. Thus M^10=I+N mod11, N²=0, and M^110=I mod11. In every row b mod10, h_(n+10)−h_n mod11 is constant with slopes [5,2,3,10,4,6,9,8,1,7] by the Jordan form (also verified throughout period 110). The same vector is the quotient (h_(n+110)−h_n)/11 mod11; the finite test is just the 110 states and the exact next power M^110 over Z/121. The first slope therefore handles valuation-zero j−j' and the second uses the general matrix lift formula with P=110 to handle every positive valuation. Hence each b is a full p-adic isometry; the exact period follows as any period is a multiple of the state period 110 mod11, and on one b-chart it must be a multiple of 10·11^r. For independence of any fixed other congruence condition of modulus Q prime to 11, split into classes mod lcm(Q,10), which still have unit step on each j modulo 11^r.

## Replay

Direct recurrence through the complete periods modulo p³ gives the histogram of v_p truncated at 3, for p=3,7,13,11, respectively (total 44,171 states). Also checked the slopes and the mod-p matrix powers, and for 11 the exact same slope vector divided by 11 at every index modulo 110. Direct finite checks are the base cases for the matrix induction.
```json
[
  {
    "p": 3,
    "P": 13,
    "N": 117,
    "hist": [
      81,
      27,
      9,
      0
    ],
    "by": {}
  },
  {
    "p": 7,
    "P": 48,
    "N": 2352,
    "hist": [
      2205,
      126,
      18,
      3
    ],
    "by": {}
  },
  {
    "p": 13,
    "P": 168,
    "N": 28392,
    "hist": [
      27378,
      936,
      72,
      6
    ],
    "by": {
      "2:0": 36,
      "2:1": 36,
      "3:0": 3,
      "3:1": 3
    }
  },
  {
    "p": 11,
    "P": 110,
    "N": 13310,
    "hist": [
      12100,
      1100,
      100,
      10
    ],
    "by": {}
  }
]
```

## Connections

- [All-prime tribonacci trace-norm clocks](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/research/tribonacci-trace-norm-all-prime-frobenius-order-clocks.md) are a different exact arithmetic observable with a pair-order factorization. The ramified prime 11 excluded there instead yields a full uniform chart for physical H.
- [Reciprocal Vieta prime-clock join](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/research/gauss-chan-pak-reciprocal-prime-clock-vieta-chain.md) shows why shared index moduli cannot be treated as independent; here the 13-adic lift enters the 3-clock's base period, and yields the literal 3/7 split of first lifts.
- [Tribonacci 305 continued-fraction recovery](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/session127_gsma_norm_collapse_20261031/tribonacci/REPORT.md) emphasizes the normalization guard between the algebraic unit, the standard recurrence and tournament h_n.
- The peer [all-length modular strongification](https://github.com/eliottcassidy2000/each-problem/commit/b2ea80d77a75b3612ff9cbb168c16c9f83a6f014) steers actual H residues without maintaining width one. Our result isolates a local prime-exponent obstruction in a narrower physical family. Ordered joins can combine a 7-positive ribbon with a 13-positive ribbon, so 91 is not ruled out for all span-one or all strong tournaments.

Next: the singular 5-adic branch n=20 mod31 has h_b divisible by 25 but Δ=0, unlike the five simple branches. Its next valuation law may require higher-order expansion rather than treating every prime clock as linear.
