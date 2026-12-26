# C5 two-shore exact coverage and the fixed-shore correction

Starting from the [peer's exact two-contact formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798299698276509), fixed V=1 and even U give H_low=183U+15C(U)+62. With C(U)=U−1−2b(U), equivalently H_low=198U+47−30b(U), not 198U+89−30b(U). The additive correction is −42, so it does not affect universal coverage of the lower class 5 mod 6, but it matters for literal counts. For U=2 the exact lower count is 443. The fixed-shore map already collides: U=404 or 414 gives 79079, using C values 339 and 217. Thus an absolute decoder should return all witnesses if it claims to invert uniquely.

All two-shore input pairs below a target X satisfy 120UV<=X. Enumerate all positive pairs under that simple hyperbola and keep their exact formula value H_low if <=X. Compute the carry by C(1)=0 and C(z)=C(floor(z/2))+floor(z/2) for even z, or plus 1[floor(z/2) even] for odd z. Count distinct lower centers and also the union of lower and upper centers H_low+2. Exact results:
X | physical pairs | distinct lower centers | distinct lower-or-upper outputs
1000 | 9 | 9 | 18
10000 | 280 | 242 | 484
100000 | 4721 | 3699 | 7398
250000 | 13702 | 10432 | 20864
1000000 | 66348 | 48344 | 96688
2500000 | 184970 | 131032 | 262064
10000000 | 855452 | 585997 | 1171994

The two orientations fall in distinct classes mod 6, so their union has no collisions across signs. At X=10^7 the union covers about 35.16% of the odd numbers coprime to 3; the most repeated lower center seen is 4246763 with 13 address pairs. These are finite exact counts, not a density limit, and they distinguish the physical address count from its distinct image.