# S154 — Arbitrarily delayed unit-chart exit at the first uncovered denominator

Actual [S154 boundary-moment ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_boundary_moment_packet_ledger_codex_s154.py), log L47988–48018 read. The source chooses q_threshold first, then other denominators subject to a cap; it scans unit points with sector masks and a missed-depth L_y proxy. It already saw all-covered selected charts of positive-Haar rows. We show that the very first uncovered denominator can be arbitrarily large and still totally blind; indeed the whole initial denominator bank can be forced blind until exactly five times that denominator.

## Theorem (sharp 5p delayed chart in a constructed family)

For every prime p≥19 define
```
L_p=lcm{d:1≤d<5p, p does not divide d}.
r_p=L_p t, with t chosen positive such that r_p≡12 (mod p).
S_p={1,...,11,13,r_p}.
```
There are infinitely many such r_p in one CRT rail (p does not divide L_p). Each satisfies:

1. qdiv(S_p)=p. The row is primitive and covers each d≤14.
2. For **every** integer denominator D<5p and every unit a mod D, the point a/D is strictly covered at δ=1/14.
3. At D=p, and indeed at D=kp for k=1,2,3,4, the *entire* labelled residue bank equals AP1..13, so all six-sector masks and the source L_y proxy are exactly AP's.
4. The first denominator with any strict-safe unit point is **5p**. Yet the true real strict-safe measure is positive, with uniform lower bound 563/105105, and the previous exact peak law gives M=r_p/[12(r_p+5)].

### Proof

Every d<p divides r_p; p does not divide any core speed or r_p because r_p≡12 mod p≠0. This proves 1. If D<5p and p∤D then D|r_p, so at every unit a/D the extra speed has distance zero. Otherwise D=kp with k∈{1,2,3,4}. The residue congruence r_p≡12 modp and k|r_p, k|12 imply r_p≡12 modkp by CRT. AP has M=1/14 by the elementary pigeonhole bound: among 0,t,...,13t circularly adjacent points have a gap≤1/14; their difference has absolute index≤13. At D=kp with p≥19, 14∤D, so no rational distance can equal1/14 and every AP unit point is strictly covered. All marked residue-dependent sector masks coincide as stated. This proves 2 and3.

At D=5p the residue r_p is the unique R=12+jp (mod5p) with 5|R. Here j∉0 mod5. On the core's open interval J=(29/70,41/98), all twelve core distances are >1/14 (literal strip intersection, as in the prior exact [covering-comb mass law](https://github.com/eliottcassidy2000/each-problem/commit/14fec7132e325ef9033f81db25cb0ff5abe57b47)). Throughout J, |12t−5|<1/35. If a is coprime to 5p and a/(5p)∈J, then
```
||r_p a/(5p)|| = ||12 a/(5p) + ja/5|| ≥ 1/5−1/35 = 6/35 >1/14.
```
The numerator interval 5p J has length p/49. If p≥101 its length exceeds two and it contains at least two consecutive integers, one not divisible by five. No multiple of p can lie in 5p J since J contains no point b/5. This gives a strict unit witness. For primes 19≤p≤97, direct exact integer tests below give at least two strict unit witnesses at D=5p. Thus all primes ≥19 are proved. At p=17 the 5p chart is not sufficient, so the stated range is intentional.

Finally L_p contains 84 as a divisor (since p≥19), hence r_p=84m with m≥1. Apply the [previously verified strict-mass formula](https://github.com/eliottcassidy2000/each-problem/commit/14fec7132e325ef9033f81db25cb0ff5abe57b47) and its exact global minimum for this family. The earlier [12-hole peak theorem](https://github.com/eliottcassidy2000/each-problem/commit/cd75cba426a27980fab16cc95ce38e69ba9e34b0) yields the claimed maximum, not a new proof of that result. In fact as p grows, L_p grows without bound, so real mass tends to2556/245245 while all denominators <5p remain entirely covered.

## Replay and comparison

Finite bank at D=5p, number of strict units:
```
p    19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97
#     2  2  2  2  2  2  2  2  2  2  2  4  2  2  4  4  4  4
```
Exact direct replay also tested all primes 17..199 (40 primes including17), with p=17 the single exception. The following reproduces the finite certificate without computing huge speeds:
```python
from math import gcd, isqrt
for p in range(17,200):
    if any(p%d==0 for d in range(2,isqrt(p)+1)): continue
    D=5*p
    R=next(12+j*p for j in range(5) if (12+j*p)%5==0)
    V=[*range(1,12),13,R]
    good=[a for a in range(1,D) if gcd(a,D)==1 and
          14*min(min(v*a%D,(-v*a)%D) for v in V)>D]
    assert bool(good)==(p!=17)
```

## Significance

The source's adaptive qdiv chart selector is not repaired by merely increasing its cap: there is a safe row for every arbitrarily large selected first uncovered prime, and all four charts at p,2p,3p,4p are *exactly* AP-like. Indeed even reading every denominator below5p defeats the naive all-covered criterion. The true real positive-gap mass does not approach zero in this example. One must transport the actual physical wall/height information or use a proven adaptive multichart completeness bound.

This does not assert that **every** covering row exits by5qdiv, nor that 5 is the optimal universal factor. The theorem supplies a rigorous lower barrier: any universal denominator rule that searches only D<5qdiv misses this infinite family. It does not refute the actual gK8/L_y map, which the source explicitly says is not yet implemented, or LRC14. The arithmetic mechanism parallels the fixed-multiplier issue in the Sierpiński program: literal CRT clocks can defeat a finite modular observer while the physical object at infinity has a different property.
