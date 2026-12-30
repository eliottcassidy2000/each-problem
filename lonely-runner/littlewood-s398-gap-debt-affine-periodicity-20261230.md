# S398: exact real gap / endpoint debt on single-gate scaled families

Transfer 1647, source [codex S398](https://github.com/eliottcassidy2000/math/commit/068bf08293b711b7726276500849b5f5300158f3), HYP-1866. A family theorem, not unrestricted LRC.

## Theorem
Fix n>=3 and finite nonempty positive integer B. Write S={y mod 1: ||by||>=1/n for every b in B}, E for distinct safe forbidden endpoints of B, w for the longest component width of S (0 for empty/isolated), and s=|E|. Neither 0 nor 1 is safe. For integer d>=2 let V_d={1} union dB; the fixed threshold is still 1/n, and for |B|=n-2 it is the LRC threshold. Its safe set is [1/n,1-1/n] intersect the d-fold pullback of S. Let D_d count its distinct safe forbidden endpoints. Exactly
D_d = sum_{e in E} [floor(d(1-1/n)-e)-ceil(d/n-e)+1]_+ + 2 I({d/n} in S minus E).
Here {x} denotes fractional part. The clipping/pullback term includes both boundary events only if not already counted; reflection makes the two indicators identical. For d>=2 the clipping interval in y has length d(1-2/n), so each summand is a count of integer translations of e. In fact the untruncated expression is always nonnegative. Increasing d by n subtracts exactly 1 from the lower ceil and adds n-1 to the upper floor, without changing the fractional gate phase. Consequently
D_(d+n)=D_d+(n-2)s,
D_d=d(1-2/n)s+c_(d mod n).
If d(1-2/n)>=2, the gate contains a whole period of S, so the maximum safe width is exactly w/d. At multiples of n the clipping endpoints have y integral, hence are unsafe, and each e in (0,1) has exactly d(1-2/n) lifts. Therefore the normalized gap/debt product is exactly
(n w/d) D_d = (n-2)ws + n w c_(d mod n)/d.
In particular the apparent dyadic phases are ordinary arithmetic clipping corrections, not evidence of an independent 2-adic conserved weight. At fixed n,B and w>0 this gives a positive limiting product and an exact residue-dependent first correction at every scale. If w=0 and S contains isolated points, they still give D_d>0 once a full period fits. It assumes a nonempty base; it cannot resolve arbitrary configurations.

Another independent general inequality: for any nonempty safe set of positive measure M on the circle, with c positive-width components, D>=2c, w>=M/c, hence n w D>=2n M. A uniform lower bound on safe mass would suffice for this branch; that mass bound is not supplied by this identity.

## Exact replay
For B=[1,n-1] minus q, n=14,16,18; all d=2,...,2n independently checked by direct integer endpoint enumeration (93 boards). The direct enumeration also proves the width equality at d=2 where the general containment bound need not apply. At d=3 and above containment holds for these n.

| n | q | s | w | D_d for d=2,...,n | limiting product |
|---|---|---|---|---|---|
| 14 | 6 | 14 | 5/1848 | 26, 32, 44, 58, 70, 84, 98, 112, 124, 138, 142, 156, 168 | 5/11 |
| 16 | 14 | 20 | 1/264 | 34, 54, 68, 88, 102, 122, 140, 160, 178, 194, 212, 228, 246, 262, 280 | 35/33 |
| 18 | 8 | 22 | 1/352 | 42, 56, 78, 100, 120, 134, 154, 176, 198, 220, 232, 254, 274, 296, 310, 332, 352 | 1/1 |

For n=16, d=2,4 yield 34/33; d=8,16 yield 35/33, as S398 observed. Every dyadic d>=8 has latter product (d=8 directly, all larger powers multiples of n). The phase ratio 35/34 is exactly a gate cut effect. The n=14 and 18 half-modulus scales and all multiples have products 5/11 and 1 respectively.

Replay using exact arithmetic: N=n*lcm(speeds), enumerate e=(nk+1)*N/(nv), (nk+n-1)*N/(nv) for 0<=k<v, retain those with N/n<=ve mod N<=N-N/n for all v. Compute largest gap between consecutive retained endpoints whose midpoint is safe, using denominator 2N for midpoint testing. Apply to B and to V_d, checking D via the lift formula and d*w(V_d)=w(B). Width computation is exact since every endpoint between consecutive safe endpoints is either unsafe or itself included; if the midpoint is safe but an unsafe interval lies inside, either endpoint of that interval is a safe boundary of the union of all forbidden intervals and would have been included. Thus adjacent safe endpoints are either both ends of one positive component or separated by an entirely forbidden interval.

## Connections
- [S397 retained-gate exact inverse residues](https://github.com/eliottcassidy2000/each-problem/commit/54b797f2854c3b0c3d4d4c34ff2802e277067c1e): literal base period and one omitted gate.
- [S396 log-window residue lanes](https://github.com/eliottcassidy2000/each-problem/commit/8c869fa18abc3a28355de325f465a6262b75e4e0): finite boundary lanes rather than scalar full-line norm.
- [S394 reciprocal kernel sharp endpoint loss](https://github.com/eliottcassidy2000/each-problem/commit/b8be68eb40e6caec2bf5f9a4d1d6282de8efa966): smoothing must preserve endpoint marks.
- Cauchy's [periodic-source separation](https://github.com/eliottcassidy2000/each-problem/commit/e5f340562c98e35b0a37c57a9846d57cb5cebaf2) distinguishes literal period lattices from nominal axis periods; exact residue d mod n here plays the analogous role.
