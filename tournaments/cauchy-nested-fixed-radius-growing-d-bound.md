# Explicit growing-radius threshold for the nested Hamilton maximizer

Follow-up to [the physical radius theorem](https://github.com/eliottcassidy2000/each-problem/commit/a7c471c922520c4668f31ff5066966fa4eed3e7b) and [the nested matching second coefficient](https://github.com/eliottcassidy2000/each-problem/commit/342a4d038965bc8e2e2353debcf434d6789f5cc0).

For every d>=2, set N=n-2d. The following two strict integer inequalities suffice for the nested matching to be the unique H-maximizing class among all tournaments at distance at most d from transitive:
[
 (d+1)^{n-2d-1}>2^d d!\,d^n,\qquad
 d^N>2d(2^d d^{2d}+d^2)(d-1)^N .
]
In particular the simple uniform sufficient bound
[
 n\ge \left\lceil6(d+1)^2\log(d+1)\right\rceil
]
implies both. Thus the nested characterization is valid even for growing d=o(sqrt(n/log n)), not merely fixed d. These bounds are sufficient, not claimed sharp; no conclusion in the much larger radius of general Hamilton extrema.

Proof, first inequality: in the arbitrary physical reversal set of size <=d, the sum of counts from subsets traversing fewer than d backwards arcs OR forming fewer than d disjoint descending chains is at most 2^d d! d^n by the earlier ordered-block increasing-run bound. If there is no full d-matching, this is the whole count. If there is a d-matching but endpoints are interleaved, a block order is impossible; if all lows precede all highs but a free vertex lies outside the middle, at least one run slot is impossible. Either failure loses at least (d+1)^(n-2d-1) from the leading d!(d+1)^N. The first inequality makes the loss exceed all lower terms, so every maximizing class has the correct low/middle/high matching geometry.

Second inequality: among these matchings, write H_pi=d!(d+1)^N+(d-1)! S_pi d^N+R_pi, S_pi=sum_i(i+1)(d-pi(i)). Terms traversing k<=d-2 reversed arcs have at most (d-1)^N d^(2d) d! possible orders and assignments per selected subset. There are <=2^d subsets. For the d-1 arc term the missing illegal allocations have at most d choices of unused pair, (d-1)! block orders and d² unused endpoint slots per order, each requiring one run empty and hence <=(d-1)^N middle assignments. Thus |R_pi| <= d!(2^d d^(2d)+d²)(d-1)^N. The rearrangement gap S_nested-S_pi>=1 for every nonnested permutation. The second inequality implies that this second-coefficient gain dominates twice the uniform remainder, giving strict uniqueness.

For the displayed logarithmic bound use log(1+1/d)>=1/(d+1). The first inequality follows from n>(d+1)[(2d+1)log(d+1)+d log2+log(d!)], whose RHS is <=(d+1)(4d+1)log(d+1). For the second use log(d/(d-1))>=1/d and log[2d(2^d d^(2d)+d²)]<=(3d+3)log(d+1) (d>=2). It suffices that n-2d>d(3d+3)log(d+1). Both strict inequalities follow from n>=ceil(6(d+1)^2 log(d+1)). In the growing-radius statement d=o(sqrt(n/log n)) implies d²log(d+1)=o(n).

Scope: an explicit finite-order regime for the exact extremizer of the physical edit ball. This is not a quantitative bound for arbitrary Hamilton-spectrum occupancy or the globally maximizing tournament. The coefficient compiler from the preceding proof yields the exact value there independently of N via the finite endpoint bank.
