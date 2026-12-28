# Transfer 2654 — Complete one-swap AP13 via tiny interval collar

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46303, S207 topology exceptions drops 9 and 11. Instead of classifying their compact topology, we resolve the full one-swap family by an explicit short all-height proof. This agrees with the prior low-threshold all-height classification, with a simpler certificate at threshold 1/14.

For d=1,...,13 let C_d={1,...,13} minus d. Its longest strict-safe component at h=1/14 has the following exact interval and length. Any w>1/(7 length) can be inserted while preserving a nonempty open safe piece: every connected closed w-danger arc has length 1/(7w), and their union is disjoint. In particular every w>13 works automatically for d=9, and w>=17 for d11; the problematic covering rows 99,121 are not difficult analytically. This proves strictness without reading any route labels.
```
d : one largest interval / length / floor(1/(7 length))
1: 1/28 .. 1/14 ; 1/28 ; 4
2: 85/182 .. 27/56 ; 11/728 ; 9
3: 29/84 .. 5/14 ; 1/84 ; 12
4: 29/112 .. 41/154 ; 9/1232 ; 19
5: 29/140 .. 3/14 ; 1/140 ; 20
6: 29/168 .. 27/154 ; 5/1848 ; 52
7: 15/112 .. 27/182 ; 3/208 ; 9
8: 5/42 .. 13/98 ; 2/147 ; 10
9: 3/14 .. 41/182 ; 1/91 ; 13
10: 29/98 .. 55/182 ; 4/637 ; 22
11: 5/14 .. 41/112 ; 1/112 ; 16
12: 29/70 .. 41/98 ; 1/245 ; 35
13: 1/14 .. 13/168 ; 1/168 ; 24
```
Replay those intervals by cutting at all (14k±1)/(14v) in [0,1] for core v, testing the midpoint of each interval by integer residues, and merging adjacent good cells. No floating arithmetic. Note that a cut inside the good region cannot be an endpoint of any danger arc, so adjacent good cells can be merged. For w>=14 below the cap, discard direct q<=13 witnesses, those q for which no actual speed in V=C_d union {w} is divisible by q. This leaves just 54 finite pairs. Compute exact M using the opposite-slope meeting candidates k/(v+u), permitting u=v and all k up to half the denominator, as done in transfer 2651. The equality-only case is d=12,w=24 (GW). Every other genuine one-swap is strict, and the lowest strict maximum of this 54-row remainder is 2/27 at d=10,w=20.
```
4->14: M 2/19 at 5/19
4->15: M 2/21 at 5/21
4->16: M 2/19 at 5/19
4->17: M 2/19 at 5/19
4->18: M 2/19 at 5/19
4->19: M 2/21 at 5/21
5->14: M 2/21 at 4/21
5->15: M 2/19 at 4/19
5->16: M 2/19 at 4/19
5->17: M 2/19 at 4/19
5->18: M 2/19 at 4/19
5->19: M 2/21 at 4/21
5->20: M 2/19 at 4/19
6->14: M 2/23 at 4/23
6->15: M 2/23 at 4/23
6->16: M 2/23 at 4/23
6->17: M 2/25 at 4/25
6->18: M 2/23 at 4/23
6->19: M 2/23 at 4/23
6->20: M 2/23 at 4/23
6->21: M 2/23 at 4/23
6->22: M 2/23 at 4/23
6->23: M 2/25 at 4/25
6->24: M 2/23 at 4/23
6->25: M 2/23 at 4/23
6->26: M 2/23 at 4/23
6->27: M 2/23 at 4/23
6->28: M 2/23 at 4/23
6->29: M 2/25 at 4/25
6->30: M 2/23 at 4/23
6->31: M 2/23 at 4/23
6->32: M 2/23 at 4/23
6->33: M 2/23 at 4/23
6->34: M 2/23 at 4/23
6->35: M 2/23 at 4/23
6->36: M 2/23 at 4/23
6->37: M 2/23 at 8/46
6->38: M 2/23 at 8/46
6->39: M 2/23 at 8/46
6->40: M 2/25 at 8/50
6->41: M 2/23 at 8/46
6->42: M 2/23 at 8/46
6->43: M 2/23 at 8/46
6->44: M 2/23 at 8/46
6->45: M 2/23 at 8/46
6->46: M 2/25 at 8/50
6->47: M 2/23 at 4/23
6->48: M 2/23 at 4/23
6->49: M 2/23 at 4/23
6->50: M 2/23 at 4/23
6->51: M 2/23 at 4/23
6->52: M 2/25 at 4/25
10->20: M 2/27 at 8/27
12->24: M 1/14 at 1/14
```
So one topology collar does not require a new classification even if its compact topological data collide. All genuine one-swap AP13 speed sets are covered for every height. This is neither unrestricted LRC14 nor a new assertion of the previous smaller-margin full scan.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0dc1ea01ed2780a1239b18b68f44964670d0b9a5 — Margin-to-measure bridge: convert slack into a physical interval before adding the new speed.
- https://github.com/eliottcassidy2000/math/commit/3a750de90a60e414f49e87babad60ed29740b2e5 — Longest AP tail floor: retain the actual core before treating its outlier.
- https://github.com/eliottcassidy2000/math/commit/5d9fc48308356f1d00b5459cdc7e50bae8e77638 — One-window peel: make the finite remainder explicit.
