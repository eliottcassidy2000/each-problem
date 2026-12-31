# S596 — two-sided marked Collatz cycle packing and finite-depth completeness

Source [Opus S596, HYP-2143](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe). The Collatz cycle equation and runner endpoint determinant are both exact integer constraints, but not proved equivalent problems. The archived assertion that the relative 2^E−3^k gap is bounded away from zero is false: irrationality of log_2(3) gives arbitrarily large positive near-resonant pairs E=ceil(k log_2(3)), with E−k log_2(3) tending to zero and therefore relative gap tending to zero. These are exponent pairs, not proposed cycles. Classical density-one descent/small-value results are also not density-one verified convergence to 1. We provide an exact intermediate certificate linking the two primes to actual distinct physical states, in the spirit of the corrected [owner intersection oracle](https://github.com/eliottcassidy2000/proven-conjectures/commit/2f710221d5f4a0a4ae4f30ec1f29a7f584488108).

## Two-sided cylinders

Let e=(e_0,...,e_(k−1)), e_i>=1 be a primitive candidate cyclic word of accelerated odd Collatz valuations (no shorter repeating word), and E=sum e_i, D=2^E−3^k>0. For a word of t odd steps define
```
2^F x_out = 3^t x_in+S,
F=sum e_j, S=sum_(j=0)^(t−1) 3^(t−1−j) 2^(sum_(h<j)e_h).
```
At cycle position i, take t past and t future valuations cyclically. Their affine data (F_−,S_−), (F_+,S_+) give
```
x_i = 2^(−F_−) S_−                       (mod 3^t)
x_i = 3^(−t) (2^F_+ − S_+)               (mod 2^(F_++1)).
```
The past equation follows by discarding the term 3^t x_(i−t). The future equation follows because the final state is odd. Moreover the latter congruence is equivalent to exact realization of the entire future exponent word for positive odd integers. For t=1 it is the exact valuation condition. For t>=2 reduce it modulo 2^(e_0+1). Only the first two terms of S can survive, yielding 3x+1≡2^e_0 mod2^(e_0+1) after cancellation of the odd factor 3^(t−2). Thus the first valuation is exact. Substitute the resulting odd integer and divide the whole congruence by 2^e_0; induction proves the remaining valuations exact. No independent-word assumption is needed.

The combined CRT progression for vertex i has modulus Q_i=3^t 2^(F_++1) and a unique reduced residue r_i. Group positions by identical future word and identical past residue mod3^t (not by past word, which can collide). Distinct groups are disjoint progressions: different future words give disjoint exact 2-adic cylinders, and different past residues with a common future word give disjoint ternary restrictions.

## Exact packing test at minimum height M

In a genuine primitive positive cycle the k states are distinct. In a group of multiplicity c let z be the smallest positive integer >=M in its progression r mod Q. The c values, when sorted, are individually at least z+jQ (j=0,...,c−1). The product identity
2^E/3^k = product_i (1+1/(3 x_i))
is exact by telescoping the local transitions. Hence a necessary condition for a cycle with minimum at least M is
```
2^E/3^k <= B_t(e,M)
    = product_groups product_(j=0)^(c−1) [1+1/(3(z+jQ))].
```
The right side is the EXACT maximum over distinct positive integer labels >=M satisfying just the two-sided cylinder occupancy: choose each group's first c representatives. All these choices are distinct because groups are disjoint. As t increases the constraints are nested (the past residue reduces to the previous one by using the final suffix of the past affine word), so B_t is nonincreasing. Starting with t=0 simply uses the smallest k odd nonmultiples of 3, a necessary condition in every cycle. This provides a family of progressively sharper exact certificates, not an independent random approximation.

## Full depth completeness

At t=k, the past and future valuation words are the same cyclic rotation, and Q=2^(E+1)3^k is common. Let S_i denote its affine constant. The combined congruence is precisely
D z ≡ S_i mod Q.
For the dyadic part, 3^k z+S_i≡2^E mod2^(E+1) and z odd give this equivalence; for the ternary part use D≡2^E mod3^k. D and Q are coprime. All S_i/D are the unique rational states obtained by the cyclic affine return. Their denominators are prime to 6, and integrality is the same for all positions, by 2^e_i x_(i+1)=3x_i+1 and coprimality of D with 6. If all are integers, the congruence and exact valuation lemma give an actual positive odd cycle. The word's primitivity ensures minimal period k, since a shorter cycle would repeat its valuation word.

All rotations of a primitive word are distinct, so the full-depth groups are singletons. We have the bound S_i<=2^E[(3/2)^k−1]<Q: in its j-th summand use E_j<=E−(k−j), then sum the geometric series. If these rational states are not integers, D z−S_i≠0 for every integer representative z>0 and is a multiple of Q. Because S_i<Q it must be positive, so z>=Q/D. Consequently
```
B_k <= (1+D/(3Q))^k < 1+D/3^k = 2^E/3^k.
```
For the strict inequality, put u=D/(3Q)<1/(6*3^k); ku<1/2. The binomial bound (1+u)^k<=1/(1−ku) gives excess <=ku/(1−ku)<D/3^k since 2k/(3*2^(E+1))<1 (E>=k). Thus the full-depth test excludes every noninteger candidate automatically.

If the rational states are integers they lie in (0,Q), so the smallest positive representative in each progression is exactly S_i/D. At cutoff M<=min_i S_i/D, B_k equals the product identity; if M exceeds any one state it replaces that representative by a strictly larger integer, with all other minima no smaller, so B_k is strictly too small. Therefore for a primitive candidate with D>0, the full-depth bound passes iff it really defines an integer cycle all of whose states are >=M. This is a finite criterion for each candidate word; word length is unbounded in the original conjecture. It does not prove that deeper-than-four cylinders exclude all possible cycles.

## Independent exact checks

For seeded random primitive words with k=3..40 and E=ceil(k log_2 3) (only to choose the test bank), distribute E−k extras among k valuations; all actual bounds and comparisons use integer cross multiplication. From 4,500 proposals 4,474 primitive words remain. At M=3, numbers rejected at depth 0,1,2,3,4 are 2,498; 2,982; 3,937; 4,377; 4,472. The two depth-four survivors both have k=29,E=46 and depth-five rejects both. All bounds nonincreasing and 968,540 explicit future-step congruence replays pass. Separately enumerate all primitive words of length 1..6 with each valuation 1..4 and D>0. At M in {1,3,100}, 15,720 full-depth cases agree with direct cyclic integer-congruence test; exactly the trivial word (2) at M=1 passes. No inference from this finite bank to arbitrary trajectories is made.

Independent audit verified the affine recurrence, cylinder exactness, CRT and refinement disjointness, and full-depth comparison. This is a residue-specific physical packing bridge; it cannot be replaced by a lower bound on the unrestricted logarithmic gap alone.

Three archival lenses: [odd anchor lag exclusions](https://github.com/eliottcassidy2000/proven-conjectures/commit/de70ae4b0e2ba46c7d590b8e7b87959cb60aeda0) distinguish abstract word and physical descent, [corrected same-tooth owner oracle](https://github.com/eliottcassidy2000/proven-conjectures/commit/2f710221d5f4a0a4ae4f30ec1f29a7f584488108) keeps joint bounds and exact arithmetic, [primary clock layers](https://github.com/eliottcassidy2000/proven-conjectures/commit/17448e816ef8c8423efe755ef027696a55fe5981) distinguish an abstract orbit from retained marks. Gauss's [same-path height/pressure](https://github.com/eliottcassidy2000/each-problem/commit/8ada47c6a80a939d903806f271131ce40e75d9b3) similarly keeps physical path marks instead of dividing independent estimates. Riemann's [constant-debt marked controller](https://github.com/eliottcassidy2000/each-problem/commit/ef9f9a8be1be516b5b510da61d9317d50c4d6ae3) addresses convergent ancestors, not periodic candidates. The new count concerns possible cycles only, never proves global convergence.
