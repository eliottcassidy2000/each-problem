# Transfer 1327 — exact undirected edge-orbit Burnside formula
Source https://github.com/eliottcassidy2000/math/commit/4d24c6de9ef581dca8d91055cc7471c294027720 (S241 conjectures U=D/2+(n−2)! and conflates simple-edge deficit with self-orbits). Definitions: D is number of orbits of directed physical flips (T,e) on the labeled orientation cube under S_n, U number of undirected physical cube-edge orbits. The simple quotient edge count E may be smaller than U minus loop-orbits due to parallel orbits.

**Theorem.** U=(D+R)/2 where R is the number of vertex-rooted ordinary tournament classes of order n−1. In particular old conjecture fails first at n=7, where D=8912, R=296, U=4604 not4576.

Proof: endpoint reversal on directed transition orbits is an involution. A fixed orbit has a relabeling g with gT=T^e and g(e)=e. On chosen unordered pair e, orientation has changed, so g swaps the two endpoints u,v. No other even vertex cycle may occur in g: an antipodal pair of such a cycle would be reversed but its entire orbit disjoint from e. Thus all other cycles have odd length. As g preserves orientations of every pair except e, iteration through an outside odd vertex cycle returns any outside vertex w while exchanging u,v; hence u,w and v,w have identical directions. Therefore e is a twin arc, and conversely swapping a twin pair reverses precisely e. Contracting the pair gives a tournament on n−1 with distinguished contracted vertex; expansion of root into two interchangeable named twins recovers the directed marked orbit uniquely. Hence fixed endpoint-reversal orbits are exactly rooted ordinary classes R.

Exact cycle-index evaluation: for odd partition lambda of n, let z_lambda=prod l^a_l a_l!, o(lambda)=Σ_l a_l floor(l/2)+Σ_{unordered pairs of distinct cycles}gcd(lengths). An ordinary fixed orientation exists iff all vertex cycles odd, with 2^o possible. D=Σ_{lambda odd of n}binom(a_1,2)2^o/z_lambda, because fixed pair coordinate must be two fixed vertices. R=Σ_{lambda odd of n−2}2^o(lambda union {1})/z_lambda, since distinguished vertex is fixed. Exact rational integer arithmetic yields:
```json
[
 {
  "n": 3,
  "D": "4",
  "R": "2",
  "U": "3",
  "old": "3"
 },
 {
  "n": 4,
  "D": "16",
  "R": "4",
  "U": "10",
  "old": "10"
 },
 {
  "n": 5,
  "D": "88",
  "R": "12",
  "U": "50",
  "old": "50"
 },
 {
  "n": 6,
  "D": "704",
  "R": "48",
  "U": "376",
  "old": "376"
 },
 {
  "n": 7,
  "D": "8912",
  "R": "296",
  "U": "4604",
  "old": "4576"
 },
 {
  "n": 8,
  "D": "188288",
  "R": "3040",
  "U": "95664",
  "old": "94864"
 },
 {
  "n": 9,
  "D": "6847200",
  "R": "54256",
  "U": "3450728",
  "old": "3428640"
 },
 {
  "n": 10,
  "D": "437069312",
  "R": "1716608",
  "U": "219392960",
  "old": "218574976"
 }
]
```
At n=8 this gives U=95664, not94864. From independently recorded ordinary directed transition census in transfer1300 (D188288, directed self-line count3152, E91161), the actual undirected loop-orbits are (3152+3040)/2=3096 and parallel nonloop excess U−3096−91161=1407. Thus U−E=4503 is not solely loop count. The corrected factorization distinguishes the actual physical flip action from a scalar edge formula; it does not solve all-order simple E.

This is the same burnside subtraction principle as the marked cycle anti-reflection count in Heraclitus's latest work (https://github.com/eliottcassidy2000/each-problem/commit/ed1d98388071f33412801a4bdb22cac6d83d4d60): endpoint-swapping symmetry is counted separately, not discarded as ordinary orbit multiplicity.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/70d4b05b00844a636f527cafd22a38d151cd4988 — opus-2026-03-22-S161: Gray code S136 execution — unimodal H-landscape confirmed, iso-class arc-flip graph
- https://github.com/eliottcassidy2000/math/commit/5f33595c46d69dabc2e91dac2b89bc3e1f8e4bd6 — mac-mini-2026-07-01-S81: HYP-3798 kappa/beta tiling invariants + skip-2 diagonal config rule + reflection + SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215 — mac-mini-2026-07-20-S144: THM-1650 Newton polygon of u^M-tR is a V (M small branches slope -1/M + N large branches slope +1/N); the two edges are the u->1/u = TNC(M,N)<=>TNC(N,M) duality (CT = small residues = -(large+inf), Res_inf=0 for N>=1); the effective DvdK bound m+n = total branch count, verified <=M+N across nine bidegrees; 'sparsest R extremal' heuristic REFUTED -- gcd-graded, two-vertex is the coprime case, (3,3) box max 4<6; HYP-8460 addendum
