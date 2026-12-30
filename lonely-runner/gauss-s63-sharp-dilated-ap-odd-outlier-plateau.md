# S63 transfer: sharp all-dilation plateau for the even AP and odd outliers

Source [Opus S63](https://github.com/eliottcassidy2000/math/commit/1664f7ae4bbd234c1abc24a41c0f4757a492dded). S63 correctly retracted the random sample claim that the two-odd-tightener clearance grows with the largest even speed, but its displayed exact checks were only c=1,...,5. Here is an all-height, all-odd-outlier theorem, including the exact threshold of four at the first AP. It complements the [effective exclusion of tight primitive large-height cases](https://github.com/eliottcassidy2000/each-problem/commit/4f9dd1d218e662ca3e2dba9f83d4d26c2894d8e4), which is about a fixed smaller threshold 1/14, not unbounded growth of the gap.

## Exact result

For every positive integer c and any set W of at most three positive odd speeds, set
    S=2c {1,2,...,11} ∪ W.
Then M(S)=1/12. In fact at least one quarter of its primitive maximum-core residue bank remains safe at 1/12 if |W|≤3; more generally the fraction is at least 1−|W|/4. No coprimality between W and c is required. Four odd speeds suffice to break the plateau at c=1.

### Proof by named unit grid and doubling symmetry

The core reaches exactly 1/12: the twelve phases 0,2ct,...,22ct have all pairwise circular distances at least the core clearance. Pigeonhole bounds this by 1/12; any t=a/(24c) with gcd(a,12)=1 attains it. If the core attains equality, the twelve phases must be equally spaced; thus these are precisely its equality times.

Use the subset a∈(Z/(24c))^× of unit labels. Fix odd w∈W, put g=gcd(w,24c) (odd) and q=24c/g, which is divisible by 8. As a ranges uniformly over unit labels, the reduction of wa/g is uniform over (Z/q)^×: units reduce surjectively and w/g is a unit mod q. The outlier fails at a precisely when the resulting unit residue is inside the open centered arc of total length q/6.

Translation by q/4 preserves the unit group: it is even and divisible by every odd prime dividing q. It has orbits of length four, equally spaced by q/4. The bad arc length q/6 is strictly smaller than q/4, so it occupies at most one unit from each orbit. Consequently each w excludes at most one quarter of the primitive core witnesses. Union bound leaves at least 1−|W|/4 alive, proving equality and the stated quantitative count. The four-lift assignment is a true CRT orbit, not a separate marginal or probabilistic approximation.

Sharpness at c=1: the entire maximum-core bank is a∈(Z/24)^×. For w=1,5,7,11 the bad residues are a=±w^{-1} modulo24 (norm strictly less than 1/12 iff the odd product is ±1). These four pairs partition the eight unit labels. Thus W={1,5,7,11} leaves no maximum-core point, and the compactness of the circle gives M(S)<1/12.

## General dyadic version

Let n=2^r m with r≥1 and m odd. Use the core 2c{1,...,n−1} with arbitrary odd outliers. Its maximum is 1/n by the same circle pigeonhole proof. In the primitive unit grid modulo 2cn, for any w odd, the quotient q=2cn/gcd(w,2cn) is divisible by 2^(r+1). Translation by q/2^r preserves units and has 2^r equally spaced points per orbit. The centered bad arc has length 2q/n; it cuts at most ceil(2·2^r/n)=ceil(2/m) points per orbit (strict endpoints handle an integer-length case).
Thus every odd outlier forbids at most ceil(2/m)/2^r of the primitive maximum-core bank. If
    |W| ceil(2/m) < 2^r,
the full augmented set still has exact max M=1/n, and its uniform unit survival fraction is at least 1−|W|ceil(2/m)/2^r.
For n=12 this recovers three outliers; for n=8 it likewise handles at most three. This is an exact conditional family, not the unrestricted Lonely Runner conjecture.

## Connections
- [S63 retraction](https://github.com/eliottcassidy2000/math/commit/1664f7ae4bbd234c1abc24a41c0f4757a492dded) identifies physical commensurability as the missing sampling direction.
- [Smooth-period Sierpiński barrier](https://github.com/eliottcassidy2000/math/commit/c157ae2f97832b14dcc0569491255e29fbe41e76) likewise works with explicit unit orders, not a mean count.
- [S61 saturated lift capacity](https://github.com/eliottcassidy2000/each-problem/commit/736faf3a20486f2d2c247568afce629ac1948cff) gives physical endpoint marks; here the q/4 subgroup acts within, rather than outside, the primitive maximum grid.
- Peer [wall-only AP replacement theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/f20baf2bd2dca5eb720ad8c3b1860365cf47b2f3) also keeps unit phases rather than only the maximum value; its single replacement is a different construction.

No conclusion about the global infimum of the two-odd-tightener gap 1/84 is drawn. The plateau is exact within this whole infinite AP core family.
