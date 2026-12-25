# Strong triangle partitions — all seam matchings improve the exponential gap

Extend [the earlier endpoint-count lower bound](https://github.com/eliottcassidy2000/each-problem/commit/644aa89c36a7e2216b2d5dd16efeed7fd889297a) and [the exact adjacent-return chain](https://github.com/eliottcassidy2000/each-problem/commit/09bd4b1b69c8c6d28eeedc6ec45700d678bbde5c). The lower argument previously selected a single maximum matching from nonuniform seams. All matchings can be counted without overcounting.

**Theorem.** For every strong tournament with a partition into d>=2 directed triangles, set L=(3+sqrt(41))/6=1.5671873729..., w=log L. Then

    log(H/3^d) >= kappa*d,
    kappa = w*log(3)/(w+2log(3)+log(3/2)) = .161727327176...
    liminf_(d->infinity) d^(-1) log(H/3^d) >= w*log(3)/(w+2log(3)) = .186505189289...

The previous constants were .128535... and .138895.... The hypotheses are a complete triangle partition and strong connectivity; this is not a claimed universal Hamilton-count construction.

Proof. Take a spanning directed cycle of the strong semicomplete quotient, using the prior longest-cycle insertion argument. Suppose first d>=3, and exactly e<d seams along the cycle are nonuniform. Thus the underlying mixed-edge graph is a disjoint union of paths with total e edges. For *each* matching M in that graph, every matched pair of triangles supports at least eight extra two-coloured odd-cycle packings beyond the nine packs confined separately to the two triangles (the earlier six-site bound H>=17). Each of the extra packs has at least one cycle visiting both its triangles. Every unmatched triangle has three independent packs. Consequently each M yields at least 8^|M| 3^(d-2|M|) distinct actual two-coloured packs; different M cannot overlap because their set of unordered triangle pairs touched by mixed cycles is exactly M. The odd-cycle formula gives

    H/3^d >= sum_(matching M) (8/9)^|M|.

For a path of t edges this matching sum A_t satisfies A_0=1, A_1=1+8/9, A_t=A_(t-1)+(8/9)A_(t-2). Its positive characteristic root L satisfies L²=L+8/9 and A_t>=L^t by induction. Multiply over path components: H/3^d>=L^e.

The earlier independent global cycle proof still applies. Fix one physical arc across each mixed seam. Each triangle offers 9,3,1 nonempty internal directed-path options depending on whether zero, one, or two of its endpoints are fixed. Multiplication yields 9^d/3^(2e) distinct cycles following the quotient. Since e<d, some triangle has a free endpoint, and at least one third of all choices have odd length. Each of these odd cycles gives two coloured packs. Therefore H/3^d >= (2/3)3^(d-2e). It follows that

    log(H/3^d) >= max(ew, (d-2e)log(3)-log(3/2)).

For e>=1, absorb the constant as e*log(3/2); balance the two linear functions to prove the finite kappa. Without absorption, balancing gives kappa_infty*d-O(1). For e=0 the exact parity count yields H/3^d>=3^d-(-1)^d, stronger than either bound.

For the full cycle e=d, simply drop one mixed seam and use the path matching sum A_(d-1)>=L^(d-1), which also exceeds exp(kappa*d) for d>=3 and asymptotically exceeds exp(kappa_infty*d). For d=2 the older six-site bound gives H/9>=17/9, enough. QED.

Note the independent matching weight is 8/9, not 17/9; the latter includes the empty mixed choice and therefore would overcount across matching selections. This is an exact polynomial improvement rather than assuming independent overlapping pairs. The next question is whether adjacent matching exclusions can be replaced by a bounded three-triangle interface with a guaranteed nonzero additional weight for *both* mixed seams used simultaneously; the exact chain of single returned arcs suggests it, but the overlapping named ports must be retained.

Crosswalk: [S12 exact cover](https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077) and [the weighted quotient fixed packs](https://github.com/eliottcassidy2000/each-problem/commit/87ab1b42f3021bf20a3ec1120e7578ebd0c71e04) both retain actual cycle supports before summing them. [S281b deck checks](https://github.com/eliottcassidy2000/math/commit/196ccf9b11f0b4dab2be8edcff2f02d000e9c4c6) distinguish fibre-preserving moves; [S247 q-series tails](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44887-L44900) motivate keeping the complete generating recurrence; [S111 content obstruction](https://github.com/eliottcassidy2000/math/commit/d9463eed86c9e594a68267fca1f5e21be7ea08de) reminds us that a lower growth bound needn't imply coverage of odd integers.