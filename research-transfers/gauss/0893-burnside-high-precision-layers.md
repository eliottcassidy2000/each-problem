# Transfer 893 — Burnside high-precision layers via a finite moved-support bank

Source: https://github.com/eliottcassidy2000/math/commit/473fea86ecd021bce61e95baa672e833fc636f04 (S90dj-dm). Its grouped partition sum omits the orientation sign and fails the small-n verification gate; transfer 891 identifies the resulting undirected graph count. Here we give the corrected asymptotic coefficient compiler, complementary to the recent low-bit compiler.

Write T(n) for ordinary tournament count, M=binom(n,2), and L=2^M/n!. Every permitted nonidentity permutation has a multiset lambda of nontrivial odd lengths >=3, plus n-s fixed points, where s=sum lambda_i, r=#parts, d=s-r (even). Write z_lambda=prod lambda_i * prod m_l!, and o_lambda=sum (lambda_i-1)/2 +sum_{i<j} gcd(lambda_i,lambda_j). The exact relative Burnside term is
```
(n)_s / z_lambda * 2^[-dn + ds - binom(s,2) + o_lambda].
```
Indeed pair orbit deficit on exterior contacts is d(n-s), while the internal loss is binom(s,2)-o_lambda. Since s<=3d/2, grouping fixed d produces a finite rational polynomial P_d(n), using only partitions of bounded moved support. Thus for each fixed even D>=0,
```
T(n)/L = 1 + sum_{2<=d<=D, d even} P_d(n)2^(-dn)
          + O_D(n^(3(D+2)/2) 2^(-(D+2)n)).
```
The next omitted coefficient comes from finitely many types with d=D+2 and support <=3(D+2)/2; their contribution has the stated bound. For higher types with moved support <=2D+8, use the exact deficit d n-O_D(1), giving exponentially smaller terms. For s>2D+8 the elementary pair-motion lower bound gives deficit >=s(2n-s-2)/4. For s<=n/2 this is >=s(3n/8-1/2); if needed choose the fixed truncation threshold larger than 2D+8, say 4D+16, so the rate strictly exceeds (D+2)n. Summing <=n^s permutations at each s proves the remaining tail negligible; for s>n/2 deficit Omega(n²) dominates n!. This argument proves the remainder with constants depending on D only, not on n.

Explicit layers:
```
P_2(n) = (n)_3 2^4/3
P_4(n) = (n)_5 2^12/5 + (n)_6 2^14/18.
```
The next layer consists of single 7, 5+3, and 3+3+3. Formula gives:
```
P_6(n)=(n)_7 2^24/7 + (n)_8 2^26/15 + (n)_9 2^30/162.
```
This is a high-relative-precision compiler: fixed requested relative exponential depth needs only a finite support bank, unlike an exact count which needs all partitions. It makes no claim that a particular leading binary prefix is always certified (a carry across a dyadic boundary may spoil it). The corrected relaxation denominator is M/gcd(M,2), proven in transfer 890, not the odd part of M in general. This provides two distinct resource bounds: exact high-relative-precision arithmetic and low-bit extraction.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a — opus-2026-03-16-S90aq: tau_k^k = 1/(2-tau_k), trace triangle, universal zone
- https://github.com/eliottcassidy2000/math/commit/09ad625a9088c5625795021a8341c13d2389d992 — mac-mini-2026-07-03-S23: close-out - THM-608 Scale-Separation Lemma proved (renorm core) + kps q<=35 reconciled (census-breakers loose) + HYP-4041 architecture + SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/829b774c31a44780e1ec9c2102807bd4f4382b49 — klein-2026-07-05-S142: close-out - HYP-4187 CONFIRMED (drag(12) decomposed: strip witnesses at base AP optima; free-rider = rung lemma = ladders, one mechanism; loose-branch remainder = write-out); SESSION-LOG + INDEX + letter
