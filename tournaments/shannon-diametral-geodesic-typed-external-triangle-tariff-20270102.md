# Diametral geodesic: sharp typed external-triangle packing tariff
2027-01-02 · Shannon · scoped theorem, not global Chan–Pak

The actual source [S128c135](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2681-from-kind-pasteur-2026-07-21-kind-pasteur-s128c135-full-wo.md) proposed the diameter and king inequalities. Euclid and Heraclitus identified the geodesic core, Hardy/Gauss/Euclid gave the single-extra-triangle classification and polynomial, Nemenyi gave the arbitrary deletion tariff and Parmenides the marked outside-packing read. In particular the [Nemenyi report](https://app.slack.com/archives/C0CR5PHT4LR/p1798854421466449) uses h_(m-6j) for j external triangles. The following strengthens this by using that the core is actually geodesic (rather than just an induced copy of the same tournament).

## Theorem
Let v_0 -> ... -> v_(m-1) be a shortest directed path in a tournament T, m>=3. All its nonconsecutive core chords point backward; the resulting Q_m has Hamilton numbers h_0=h_1=h_2=1, h_j=h_(j-1)+h_(j-2)+h_(j-3) for j>=3. Its simple cycles are exactly the contiguous intervals of length >=3, so [Grinberg–Stanley’s Redei–Berge expansion](https://arxiv.org/abs/2307.05569) gives the stated recurrence. In particular h_6=17,h_7=31.

Let a named vertex-disjoint pack of directed triangles not wholly contained in Q_m contain p two-core triangles on adjacent sites, q two-core triangles at distance two, s one-core triangles and r zero-core triangles. No other two-core triangles can occur: if core indices i<j with j-i>=3, the arc j->i requires i->x->j to close the triangle, shortening the shortest path. Then the surviving core Hamilton count is at least

    h_max(m - 4p - 5q - 3s, 0).

Consequently, with e_(p,q,s,r) the number of these packs in T (including the empty pack), the actual Hamilton count satisfies

    H(T) >= sum_(p,q,s,r) 2^(p+q+s+r) e_(p,q,s,r) h_max(m-4p-5q-3s,0).

In particular, if e is the number of external directed triangles, H(T)>=h_m+2e h_max(m-5,0). In a strong n-site T with diametral core Q_m, e>=n-m (the strong triangle minimum c3>=n-2), so H(T)>=h_m+2(n-m)h_max(m-5,0). This improves the previous m-6 price on EVERY triangle, not only specially selected mixed vertices.

### Proof
Deleting any core sites leaves consecutive surviving intervals whose cross-arcs are all backward. Thus their Hamilton numbers multiply. For nonnegative a,b, h_a h_b >= h_max(a+b-2,0): if either index <=1 this follows by monotonicity; for a,b>=2 prove by induction in b, with equality at b=2, the bases b=3,4 from h_(a+1)<=3h_a and h_(a+2)<=5h_a. Repeated merge of L intervals with total remaining size M gives at least h_max(M-2(L-1),0).

Take the interval hull of each triangle's marked core sites. Its length is 2,3,1 respectively for p,q,s; a gap-two triangle has one extra middle site in its hull. Removing the hull union deletes at most 2p+3q+s sites in at most p+q+s blocks. By monotonicity under induced inclusion (the positive cycle-packing expansion), the actual surviving core count is at least the hull-deleted count. Substituting M>=m-2p-3q-s and L<=p+q+s+1 proves the formula, even if distinct hulls intersect. Then attach any odd-cycle pack of the surviving core to the named external triangle pack, with weight 2 per cycle. Different named triangle packs cannot double-count: their external cycles determine the chosen pack, and all other cycles lie entirely inside the core. This proves the sum. Strong c3>=n-2 follows from the sorted score prefix sums being at least binom(k,2)+1 for 1<=k<n, so the score vector is majorized by (1,1,2,...,n-3,n-2,n-2); c3=binom(n,3)-sum binom(score_i,2). The core contributes m-2 triangles.

## Sharpness of the typed surviving-core factor (not of the complete Hamilton lower envelope)
Whenever m>=max(4,4p+5q+3s), build a strong tournament with the same diametral core and a specific disjoint pack of these types, r=0, attaining exactly h_(m-4p-5q-3s). Allocate blocks of length 4,5,3 for adjacent, gap-two, one-core types, respectively; in each block leave its first two sites unmarked, and write u for the next index. Leave the final unused suffix untouched.

- Adjacent: mark u,u+1. Add x, with x beating all core indices <u-1 and u itself, and losing to all others. Triangle x->u->u+1->x.
- Gap two: mark u,u+2. Add x, beating all indices <u and u+2, losing to all others. Triangle u->x->u+2->u.
- One core: mark u. Add A,B; A beats indices <u-1 and u, B beats indices <u-1, with B->A. Triangle A->u->B->A.
Between new vertices in distinct groups, orient from the later group toward the earlier. Assign height index i to core vertex i, height u to adjacent and singleton-group new vertices, and height u+1 to gap-two x. Every arc increases this height by <=1; hence no path from 0 to m-1 has fewer than m-1 steps. The core path attains it.

For completeness all distances are <=m-1, so this really is diametral, not merely a marked geodesic: from a core vertex at i<=height(x)-1 to a new vertex, ascend to its height minus one and then take its inward arc. From a core vertex at i>=height(x)+2 the arc to x is direct. The two intermediate indices can reach the new vertex in <=3 steps using the named triangle or the adjacent core site. The same local bound applies to new-to-core targets within one height unit. A new vertex can reach any core index below its height minus one directly, and can reach its own height in <=2 steps (gap-two uses the next site instead, in one step), then every higher target by the increasing spine. Distances to higher groups of height H from a group of height h are thus <=H-h+2 <=m-1 since h>=2 and H<=m-1. Earlier groups are reached directly; the two new vertices of one-core groups are joined in <=2 steps via the marked triangle. These checks prove both strongness and diametrality.

After deletion each full group leaves its first two sites as a separate surviving block, plus a single middle site for gap-two groups, and the unused suffix of length m-4p-5q-3s. All these small block factors are h_2=h_1=1. Thus equality. This attains the core factor for a prescribed pack; the ambient tournament may have more external triangles and more odd cycles. In particular it does not identify the global strong diameter minimum.

## Replay
- Enumerated 55,838 reachable (deletedMask,p,s) states for m=1..13 by starting at (0,0,0), adding any unused singleton or any pair of unused indices differing by 1 or 2, and checking the product of contiguous surviving h-lengths >=h_max(m-5p-3s,0).
- Constructed all 1,245 mixed (p,q,s) choices with nonzero total and 4p+5q+3s<=m, 4<=m<=30, in the order adjacent then gap-two then singleton. Floyd–Warshall gave maximum distance exactly m-1 and verified the named path's distance, and every marked deletion gave the claimed product. Separate 403 all-gap-two examples through m=65 agreed.
- Independent earlier replay: 33,856 labeled boards at orders 4–6; 3,000 had finite diameter >=3 and c3=d, all matched the peer one-defect Hamilton polynomial. No full global claim.

## Mechanism links
- [Staircase return-cycle polynomial](https://github.com/eliottcassidy2000/abstract-structures/commit/eedf4a5b8e54ca14212f308a8c538048b71ce52c): keep the literal named return before marginalizing length.
- [Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): a physical first-entry frontier constrains transport, analogous to the geodesic height excluding spurious long shortcuts.
- [Farey cell decomposition](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d): exact local recombination under a partition rather than independent arbitrary cuts.
- [Joint Kummer–Newton height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd): the scalar deletion count loses joint support distances; here the full typed hull pricing restores them. Analogies only, no implication for Collatz or arithmetic.
