# Six free edges at order 40: the maximum-degree endpoint case

**Proved.** Suppose G has order at least 40, maximum degree 9, and at most six free edges (edges in no triangle). If one free edge touches a degree-nine vertex, some maximum-degree neighborhood extends to a safe ten-set. Here safe means containing no ambient maximal clique of size at least two. No matching assumption. The case where all free edges miss every maximum-degree vertex is not decided here.

This extends the marked-center part of the [five-edge proof](https://github.com/eliottcassidy2000/math/blob/31515aec416e4b66c493f91d288a4946731ffa34/research/erdos151_three_free_edges_by_active_leaf_transfer_20261214.md). Its new ingredient is to count repeated charges at one parent just once when they spoil a leaf.

Assume no degree-nine neighborhood extends. Pick degree-nine v touching a free edge. Among S=N(v), the endpoints of the j incident free edges are precisely the isolated link sites. Each other site has at most seven neighbors in U=V−N[v]. Let b count exceptional exterior sites (those with a free edge into S); b≤6−j. Ordinary exterior sites need two contacts on a link edge, otherwise adjoining one is safe. Thus 2(30−b)≤7(9−j), forcing j=1. Write vx for the free edge and L=S−{x}. Every vertex in L has link degree at least one. Put τ=5−b, X=2e(G[L])−8, D=Σ_(a∈L)(9−deg(a)), and E equal to ordinary surplus beyond two contacts into L plus all exceptional contacts into L. The exact incidence count gives
```
D+E+X≤6−2τ,    0≤τ≤3.
```

A usable leaf a of G[L] has degree nine, sees no exceptional exterior site, and all its ordinary exterior neighbors see its parent c. Moving the center to a makes c universal in N(a), and a has no incident free edges. If b_a is its exceptional-site count, then b_a≥4: its link has at least eight edges, so its link excess over ceil(9/2)=5 is at least three, and the crossing budget D_a+E_a+2(e(N(a))−5)≤2+2b_a with E_a≥b_a gives the claim. In the other direction b_a≤1+h_c+τ, where h_c counts old free edges from c to U. Indeed vx contributes at most one; old crossing free edges can only contribute via c because a sees no old exceptional site; at most τ free edges were not accounted for among vx and the old crossing edges. Thus a parent is bad only if h_c≥3−τ.

For τ≤2, let B be the bad parents and H=Σ_(c∈B)h_c. These H incidences all count in E, including when several free edges share a parent or their exterior ends coincide. If a bad parent is not a leaf, none of its h_c incidences can spoil a leaf; if it is a leaf, they can collectively spoil just that one vertex. A dirty ordinary incidence spoils a leaf only if it misses its parent, hence cannot be in the chosen witnessing link edge. Deficits charge distinct vertices. There are therefore at least
```
8−X−D−E+H−(# bad parents that are leaves)
≥2+2τ+H−(# bad parents that are leaves)
```
usable leaves. At most |B|+X leaves can have bad parents, and X≤6−2τ−H.
* τ=0: if there is one nonleaf bad parent, there are at least five usable leaves and its link degree is at most four. One bad leaf parent has just one child. Two bad parents use all six budget units, forcing X=0, so they have at most two children total and at least six usable leaves are available.
* τ=1: one bad parent has degree at most three; two force X=0. There are at least four usable leaves.
* τ=2: at most two leaves have bad parents, since |B|≤H and X≤2−H; at least six are usable.

In each case a usable leaf with a good parent contradicts b_a≥4.

For τ=3 all three budget terms vanish. The four pairs in G[L] are degree-nine true twins. Every ordinary exterior vertex attaches to just one pair in L, and every exceptional vertex avoids L. Each pair gives a usable leaf center. The known crossing marks cannot contribute to its new count, so attaining b_a≥4 at all four pairs would require *each* of the at most three unaccounted free edges to cross the boundary of all four new neighborhoods. A vertex other than v belongs to at most one of these four chosen open neighborhoods, by their description (the other member of its pair and the attached ordinary exterior sites). None of the unaccounted edges touches v. Thus one unaccounted edge can cross at most two of these boundaries, a contradiction.

The [disjoint-mark theorem](https://github.com/eliottcassidy2000/math/commit/fee6af46956ff887bb17620b0fce2b4120d6c55f) already handles a larger matching budget. The overlap rule here is for arbitrary free-edge placement at a marked maximum-degree center: count the receiving vertex, not the number of ways it can be spoiled.
