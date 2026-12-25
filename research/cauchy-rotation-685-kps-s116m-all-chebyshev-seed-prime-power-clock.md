# Transfer 685 — all integer Chebyshev seeds: exact term-power clock and inert factor parity

Source [S116m](https://github.com/eliottcassidy2000/math/commit/edfcad56b62b57691d62e931eae8f612866be5cd) compares the golden chain with Lucas–Lehmer. Two corrections are required: F_(2^r)=product_{i=1}^{r-1} L_(2^i) for r>=2 (the archived indices were shifted), and the seed-4 iteration 4,14,194,... is not L_(3*2^i), since L_6=18. The correct trace relation uses 2+sqrt3 and its inverse, not the norm-minus-one golden root raised to an odd power. The seed-3 iteration is the golden even-index ladder.

## Every trace seed has disjoint odd-prime supports and one exact modulus clock

Let integer x>=3, S_0=x, S_(j+1)=S_j²−2, and A=[[x,-1],[1,0]] of determinant one. Write B_j for the odd part of S_j, j>=1. If x is even put t=v2(x). For all integer a>=1 and j>=1 the order of A modulo S_j^a is exactly
```
x odd:  2^(j+2) * S_j^(a-1);
x even: 2^(j+2+max(0,a-t-j-1)) * B_j^(a-1).
```
In particular this holds at composite rungs, not just prime ones. No factorization of S_j is required. Every odd prime divides at most one term S_j, including the seed; this follows either from its exact local order or from zero -> -2 -> 2 -> 2 modulo that prime under iteration.

Proof. In the quadratic algebra with roots U,U^(-1) of X²-xX+1, S_j=U^(2^j)+U^(-2^j). An odd p dividing S_j never divides Delta=x²−4: at repeated-root characteristic the trace is ±2 initially and thereafter +2. Thus the roots are distinct and can be taken in an unramified quadratic extension modulo every power p^r. At p the trace zero means U^(2^(j+1))=-1, hence U has exact order 2^(j+2). Put e=v_p(S_j); the factorization
```
U^(2^(j+2))-1 = (U^(2^(j+1))-1)(U^(2^(j+1))+1)
U^(2^(j+1))+1= U^(2^j) S_j
```
shows the valuation of the full identity-return is exactly e, since the first factor is -2 mod p and the second factor has valuation e. Odd-prime LTE gives the matrix order 2^(j+2) p^max(0,r-e) modulo p^r. Apply this at r=ae for each odd prime factor; combining by CRT gives 2^(j+2) B_j^(a-1). B_j>1 for x>=3,j>=1, because S_j>=7 and if x is even then S_j=2 mod 4 for all j>=1.

For x odd all terms are odd and B_j=S_j. For x even A mod 2 exchanges the two sites (order two). Since A²-I=xA−2I has exact content valuation one, its order modulo 4 is four. Moreover A⁴-I=x(x²−2)A−x²I has exact valuation t+1 (the off-diagonal entry gives equality, and both summands are divisible by 2^(t+1)). This is at least two; each squaring thereafter increases valuation exactly one, by the binomial identity, and odd powering preserves it. Thus the order modulo 2^a is 2 at a=1 and 2^(2+max(0,a-t-1)) for a>=2. The lcm with the odd part adds exactly max(0,a-t-j-1) dyadic digits beyond j+2. This completes the formula.

## Split versus inert parity across all seeds

For every odd p|S_j, Frobenius acts by U^p=U or U^(-1) according to chi=(Delta/p); exact order gives p=chi mod 2^(j+2). Thus the signed residue of B_j modulo 2^(j+2) recovers the parity of the total multiplicity of inert factors.

For x odd, S_1+1=x²−1 has valuation >=3; S_(j+1)+1=(S_j−1)(S_j+1), and S_j=-1 mod 8 for j>=1, so v2(S_j+1)=v2(x²−1)+j−1. In particular B_j=-1 mod 2^(j+2). Every such rung has an odd number, counted with multiplicity, of inert factors. The disjoint support yields a fresh inert prime at every j>=1 even when primes of the golden chain end.

For x even write y_j=S_j/2 for j>=1 (and y_0=x/2). Then y_(j+1)=2y_j²−1. At j=1, y_1 is -1 mod 8 if 4|x and +1 mod 8 if x=2 mod 4. At j>=2, y_j=1 mod 2^(j+2): y_1 is odd, y_2−1=2(y_1²−1) is divisible by 16, and doubling increases this valuation by two once y_j=1 mod 4. Therefore the total inert multiplicity is odd exactly at the first rung j=1 when 4|x, and even in every other case. This is a sharp parity distinction between even and odd seeds, not an assertion that later even-seed rungs have no inert factors.

Finally if an odd p occurs in trace towers for two distinct seeds x,y (possibly at different j,k>=1), the two quadratic characters must be equal. Indeed p=±1 mod 2^(j+2) and mod 2^(k+2); since both moduli are >=8 the signs cannot disagree. The cross-seed overlap lies on the explicit character condition ((x²−4)(y²−4)/p)=1, with both discriminants units. For example the golden seed x=3 and Lucas–Lehmer seed x=4 share the prime 7 at the first rung, and their overlap primes necessarily satisfy (15/p)=1. This condition is necessary, not sufficient or an infinite overlap assertion.

## Exact replay

For seed x=3..31 and j=1..4 with S_j<=10^9, verified the candidate order and nonreturn after dividing it by each prime divisor for term powers a=1..5, using exact integer matrix powering. All 1128 checks across 70 eligible seed/rung pairs pass. First examples:
```json
[
  {
    "x": 3,
    "j": 1,
    "D": "7",
    "B": "7",
    "t": 0
  },
  {
    "x": 3,
    "j": 2,
    "D": "47",
    "B": "47",
    "t": 0
  },
  {
    "x": 3,
    "j": 3,
    "D": "2207",
    "B": "2207",
    "t": 0
  },
  {
    "x": 3,
    "j": 4,
    "D": "4870847",
    "B": "4870847",
    "t": 0
  },
  {
    "x": 4,
    "j": 1,
    "D": "14",
    "B": "7",
    "t": 2
  },
  {
    "x": 4,
    "j": 2,
    "D": "194",
    "B": "97",
    "t": 2
  },
  {
    "x": 4,
    "j": 3,
    "D": "37634",
    "B": "18817",
    "t": 2
  },
  {
    "x": 5,
    "j": 1,
    "D": "23",
    "B": "23",
    "t": 0
  },
  {
    "x": 5,
    "j": 2,
    "D": "527",
    "B": "527",
    "t": 0
  },
  {
    "x": 5,
    "j": 3,
    "D": "277727",
    "B": "277727",
    "t": 0
  }
]
```
Factorization is used only in the finite minimality replay, not in the proved formula.

## Breadth and boundaries

- [Interval spectral polynomial identification](https://github.com/eliottcassidy2000/math/commit/0e43c5505cdf69814fc2efe8d7e4becbf1560d7a): trace-polynomial relations must retain the precise seed and normalization, rather than inferring that matching coefficients identify the underlying recurrence.
- [Totient-packet exact defect versus mixing](https://github.com/eliottcassidy2000/math/commit/2ce3d25c8650b1eb6c391bb534982c621e3f35a6): the split character is a filter, not an existence count for exact numerator defects; similarly our cross-seed sign constraint does not prove overlap.
- [Disjoint unramified affine phase extensions](https://github.com/eliottcassidy2000/math/commit/2b14336ea7baedfe914df5b05ed058f178c3a36d): literal named character phases can support pairwise-disjoint objects without collective disjointness; the within-seed rung separation is exact, but between seeds there can be overlaps.
- Peer [Gauss's odd companion dyadic clock](https://github.com/eliottcassidy2000/each-problem/commit/c4b92057a69ad0e17837a36145dfa0aaa7f2e8b7) motivates comparing the separate dyadic slot for a different determinant-one family; here t=v2(x) sets the plateau, and the term itself sets the odd-prime valuation.
- Atlas: [divisor symmetry and unit quotient](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/divisor-symmetry-unit-quotient), [Fermat/Bott clock](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/fermat-bott-clock).

Next: whether special two-seed sign-compatible families have provably finite or infinite cross-rung overlaps; the local order formula does not decide this. No claim of a new Lucas-Lehmer primality criterion, a Fermat-prime cutoff, or Gilbreath proof.
