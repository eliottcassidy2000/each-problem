# Transfer 2645 — Integral owner-deletion mass and minimal boundary cover

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70570 (S198), exact archived 41-row arc-boundary experiment. The following strengthens the two named equality controls without extrapolating the finite bank.

Let D_v={t in R/Z: ||vt||<=1/14}. The closed arcs of a single D_v are disjoint, each length 1/(7v). All nonempty finite intersections of individual arcs are contractible: each arc length <=1/7, and fixing one arc as a lift into R makes its intersection with any other arc a single interval (two separated intersections would require lengths summing to >=1). Thus the finite closed-arc nerve has the homotopy type of its union (equivalently thicken slightly preserving all intersections). Every proper union is a disjoint union of intervals, so H1=0 over Z; a full circle has H1=Z. In particular, owner deletion destroys the integral primitive class iff that owner has a nonempty exclusive open cell, not merely because an arbitrarily chosen GF(2) cycle passes through it.

Define E_v=D_v minus union_{w != v}D_w. Its open part equals the strict good set after deleting v, except for possible boundaries of D_v; in a full cover it equals the strict good set exactly, because every good point must belong to D_v. E_v is open (as complement of the other closed arcs). Therefore its Lebesgue mass and component count give quantitative deletion data. More generally for owner set J the strict safe mass after deleting J equals sum_{I subset J} m_I, where m_I is the mass of the cells having exactly bad owner set I. Möbius inversion recovers the complete named owner-cell mass ledger from deletion masses. It is the continuous analogue of Euler's [covered-vertex packing derivative](https://app.slack.com/archives/C0CR5PHT4LR/p1798444031698899), with actual owners retained; neither ledger alone retains the cyclic order of cells.

## Exact controls

Rows are (speed, exclusive mass, component count, longest component). AP and GW both cover the circle. All masses positive, so every owner essential over every field and integrally. Some masses agree despite changing 12 to 24: the latter has exactly the same deletion region as the former, since the remaining twelve speeds are identical.

V=1,2,3,4,5,6,7,8,9,10,11,12,13 ; common integer grid 5045040
```
1 1/14 2 1/28
2 11/364 2 11/728
3 11/273 4 1/84
4 97/4004 4 9/1232
5 103/2860 8 1/140
6 7/858 4 5/1848
7 4319/51480 6 3/208
8 950/21021 4 2/147
9 3273/56056 6 1/91
10 1520/63063 4 4/637
11 4733/76440 10 1/112
12 426/35035 4 1/245
13 6617/194040 12 1/168
```

V=1,2,3,4,5,6,7,8,9,10,11,13,24 ; common integer grid 5045040
```
1 5/84 4 3/112
2 11/364 2 11/728
3 11/273 4 1/84
4 97/4004 4 9/1232
5 101/3003 8 11/1680
6 241/12012 4 1/176
7 5875/72072 6 17/1008
8 899/42042 8 11/2352
9 3273/56056 6 1/91
10 1520/63063 4 4/637
11 391/5880 10 1/112
13 697/17640 12 1/112
24 426/35035 4 1/245
```

Replay: L=14*lcm(V), cuts {0,L} plus L*k/(14v) for 1<=k<14v with k mod14 in {1,13}. Sort. On each adjacent pair a,b evaluate every speed at (a+b)/(2L); mark bad iff 14 min((v(a+b)) mod 2L,2L-((v(a+b)) mod 2L)) <=2L. Allocate cell length (b-a)/L to its exact owner mask. Runs with singleton v give above components and largest lengths. Adjacent singleton cells cannot be separated by an isolated different closed arc, as all arcs have positive length. No mass-zero good cells because strict good is open. This is also an integral deletion certificate for AP/GW, not a proof that no other equality or counterexample exists.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/38ff5ca44c9f8070cbe18b47ea432c57689ec13d — L7 atlas and additive-energy pockets: use named cells, not only count.
- https://github.com/eliottcassidy2000/math/commit/dc55194fee6b218fd175c3396e753f60f62e8b1e — SC/NS Zeckendorf tiling census: compare combinatorial deletion cards with geometric cells.
- https://github.com/eliottcassidy2000/math/commit/fe8b06d77c7f880b8fd2e8668698ba92d7c772cc — Cut + cycle labeled quotient: integral topology differs from scalar counts.
