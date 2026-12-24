# KPS Nov 9 S20 extension: exact finite-bank dyadic cone width, count and maximizing residue

Source [THM-5109 dyadic cones](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s20_dyadic_cones_pillai_20261109/PROOF.md), §3. The archived power-of-two two-cover bank contains strong blocks with (H,log2Q)=(5,5),(19,8),(217,12),(223,12),(599,13). An ordinal product with exponent vector a∈N_0^5, viewed from an added source, has response Q=2^(w·a), H=∏h_i^a_i. The source's cone creates H+2^K whenever K>w·a. This note is entirely about this fixed literal bank and all its ordinal products; not all dyadic ports.

## Exact scalar census and thinness

The five h_i are pairwise coprime (217=7·31), so the exponent vector is uniquely determined by its product. Every output is in the K-th dyadic window (2^K,2^(K+1)), by the source's cone bound. Consequently different K cannot collide, and within K distinct exponent vectors cannot collide. The exact number of values in window K is the number of a≥0 with w·a≤K−1. Its ordinary generating function, over K≥1, is
```
z/[(1−z)(1−z^5)(1−z^8)(1−z^12)^2(1−z^13)].
```
Counting all complete windows through K≤L adds one further factor (1−z)^(-1). Thus the per-window count is asymptotic to K^5/(5!·74880), and cumulative count to L^6/(6!·74880), by counting lattice points in the weighted simplex (or the pole at1). All counts are actual distinct Hamilton values in this bank, without assuming anything about the number of isomorphism classes representing each value. Exact quasipolynomiality follows from the rational generating function since all poles are roots of unity.

## Sharp physical width, not half the window

The unique optimal ratio log2(h_i)/w_i is attained at 599/weight13 (verify by the integer tests h_i^13<599^w_i). Put β=log2(599)/13≈.709724. For the entire bank,
```
H+2^K ≤ 2^K + 2^(β(K−1)).
```
Thus the relative accessible width decreases exponentially in K, much stronger than the general half-window bound. It is sharp in exponent because pure 599 powers attain H=599^floor((K−1)/13). Moreover its exact rightmost scalar has a short periodic correction.

Let T=K−1=13q+r,0≤r<13. In any maximizing tuple, each of the first four exponents is <13: if it is ≥13, replace thirteen copies by w_i copies of the 599 block at exactly the same cost, strictly increasing H. Given a=(a_1,...,a_4) and W=w·a, the fifth exponent is necessarily floor((T−W)/13). For sufficiently large T every relevant residual tuple is feasible. Comparing max H/599^q reduces to the exact rational score
```
(5^a1 19^a2 217^a3 223^a4)/599^ceil((W−r)/13).
```
Enumeration of the 13^4 possible tuples at every r (371,293 rational comparisons, performed by integer cross multiplication) gives the following maximum ratios:
```
r = 0,1,2,3: 1
r = 4: 1115/599         [5·223, weight17]
r = 5,6: 5
r = 7: 4237/599         [19·223, weight20]
r = 8,9: 19
r = 10: 11089567/599²   [223³, weight36]
r = 11: 49729/599       [223², weight24]
r = 12: 223
```
For each r, its displayed winner is available at the smallest matching T≥24 (check listed weights). The exhaustive residual comparison is an upper bound at all T even if some tuples are infeasible; from T≥24 the upper bound is achieved. Therefore M(T+13)=599 M(T) for all T≥24, where M is maximal allowed offset. The threshold is sharp: recurrence dynamic programming M(T)=max(M(T−1),h_i M(T−w_i)) fails the period relation at exactly T=4,7,11,23 below500, with the last failure23. For T≥24 correctness is by the residual proof, not observed periodicity.

## Distribution across the bank
A uniformly chosen distinct cone value in window K corresponds exactly to a uniform lattice point in the cost simplex. The scaled weights w_i a_i/(K−1) converge to a uniform point of {t_i≥0, Σ t_i≤1}, by Riemann sums. Thus log2(offset)/(K−1) converges to the linear functional Σ (log2 h_i/w_i)t_i of that simplex (with an implicit sixth slack coordinate). Its mean is one sixth of the sum of those five slopes; support [0,β]. This makes precise why even a large finite supplier family does not repair the upper half of the dyadic windows.

Historical links: S219's signed-repunit atom normal form suppresses hidden multiplicative collisions, S224's ordered SCC skeleton retains multiplicity while scalar products commute, and S206's finite-bank residue capacity notices that finite menus can be real-height sparse. Hardy's S298 renewable last-hole decoder is closely related to our finite residue optimization, but the maximizing sequence here is only a sparse envelope, not a physical successor walk through all target integers. Chan–Pak remains open; no assertion about additional dyadic ports outside this bank.
