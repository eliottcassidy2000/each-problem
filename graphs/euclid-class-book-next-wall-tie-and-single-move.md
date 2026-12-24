# Class-book named wall addendum: single-move rigidity and next cross-wall tie

This answers [Fermat S6106](https://github.com/eliottcassidy2000/each-problem/commit/a207a024556f29e687818e2daf97ecdcc6229eb1) (single moved class) and Parmenides' [mod-3 wall response](https://github.com/eliottcassidy2000/each-problem/commit/fd84eca3db4dbf0d4e3605053a1b665801be2dd8) (next tie). Sources: [S27 gap defect](https://github.com/eliottcassidy2000/each-problem/commit/a59080de00c90154083aa2ae56db53b50763e526), [S28 second level](https://github.com/eliottcassidy2000/each-problem/commit/4af98ed930b9de60c1325eaa24b3d61feb64fa7a), [S29 bipartite](https://github.com/eliottcassidy2000/each-problem/commit/f13cc53df5d7a8f50725af32c43b531c64a3396c). Scope: whole sum-class page assignments only.

## One class flip from any contiguous split
On the odd complete n-circle the weight is w(d)=(-d²+nd−(n−1))/2; on the bipartite class circle of length n (=m in K_{m,m}), w(d)=−2d²+2nd−n for d!=0. Let an old contiguous page have length L, with a classes before and b after the flipped class, a+b=L−1. If R is common row sum of the weight matrix, total same-page cost changes by
    Delta = R−2[Σ_{d=1}^a w(d)+Σ_{d=1}^b w(d)].
The corresponding boundary flip (a=0,b=L−1) has Delta_boundary=f(L−1)+f(n−L+1)−f(L)−f(n−L). By the exact power sums,
    Delta−Delta_boundary = a b (n−L)  [odd complete],
                          4 a b (n−L) [bipartite].
Thus for positive n−L and a split that was optimal, a single moved class preserves optimum **iff** it is a boundary class of the larger page in an odd-length class circle; moving from smaller makes size unbalanced, moving any interior makes positive deficit. In the even class circle every single flip loses optimum. No cancellation can hide the named interior depth. For odd complete n=2m+1, a boundary flip of the smaller page costs m(m−1); a flip of the larger boundary costs0 and interior costs m a b. This is a literal integer boundary tariff.

## First later tie between different wall counts for odd complete books
Let n=2m+1 with m>=3, optimum Z. First excitation m(m−1) has 2 or4 walls (as in S28). The next cost level at which **different numbers of walls** can occur is
    Z+T, T=2m²−2m−2.
It is attained by both:
* size m−1,m+2, each page two runs, with one-gap interruption of smaller page; total deficit m(m−1)+(m−2)(m+1)=T, 4 walls;
* balanced sizes m,m+1, smaller page three runs and gap-index surplus h=(1,m−1,1,0,...,0) on three adjacent gap indices; total deficit 2(m−1)^2+2(m−2)=T, 6 walls.

Proof of minimal later cross-wall tie: any imbalance of at least2 has size cost at least2m(m−1)>T (two successive unit shifts each at least the first by increasing increments). Any one-unit imbalance with fragmentation costs at least T. An unfragmented one-unit imbalance costs exactly the already-known first excitation. A balanced page with at least3 runs has at least3 positive gaps. For t>=4, Σ h_u h_v ≥3(H−2)=3(m−1) because with H=m+1 total, minimal pair product concentrates all surplus at one of the t positions. Multiplying by min d(k−d)=m−1 gives ≥3(m−1)^2 >T. For exactly3 positive gaps, at fixed gap indices the deficit is concave in h (S27's negative quadratic Jensen form), so its minimum under h_i>=1 occurs at a simplex vertex with masses (m−1,1,1). If the two light gaps neighbor the heavy gap, their distances are 1,1,2 giving exact T. Otherwise at least one heavy-light cyclic distance is >=2, increasing its coefficient by at least m−3; the light-light distance can save at most m−3 relative to the adjacency arrangement. Since heavy mass is m−1, this cannot lower T. For m=3 every gap is adjacent on the triangle and the formula still holds. Therefore below T and above first excitation all cost levels are balanced two-run colorings with precisely four walls; any ties within them have equal wall count. This proves the first *cross-wall* tie.

Boundary count mod3 therefore separates the two physical types at Z+T (4≡1, 6≡0), just as Parmenides separated 2 vs4 at first excitation. It cannot distinguish all ties with identical wall count. In the two-run balanced case exact defect is a(m−a)b(m+1−b) in terms of the two run lengths a,m−a and gap-excess lengths b,m+1−b; named longer/shorter runs are the further register.

Example m=7,n15: Z=441, first=483, next cross-wall tie=523. Exhaustive controls for all n7..19 confirm the stated first cross-wall tie (the intervening levels may have multiple colorings but one wall count). Proof applies all m>=3.
