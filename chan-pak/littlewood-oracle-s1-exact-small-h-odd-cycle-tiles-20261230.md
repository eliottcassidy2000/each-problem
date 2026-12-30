# Oracle S1 transfer: exact all-order odd-cycle packing tuples for H <= 25

Historical [Oracle S1 commit](https://github.com/eliottcassidy2000/math/commit/e5f7d8cad1e107f4257ac0068c40e4575534404d) adds SmallHEnumerations.lean and its broadcast. Its displayed possibilities are necessary arithmetic conditions, not realizability statements. Its imported ForbiddenHCounting.lean explicitly declares alpha_descent as an axiom, and invokes the existing ocf interface; no independent Lean kernel audit is claimed here. The elementary descent is immediate for actual disjoint cycle families; the OCF identity is the published [Grinberg–Stanley Rédei–Berge formula](https://arxiv.org/abs/2307.05569). We now separate exact physical realizability from the arithmetic list.

Let a_j count unordered families of j pairwise vertex-disjoint directed odd cycles of length >=3 in T, and H count its directed Hamilton paths. Then H=sum_j 2^j a_j, with a_0=1. For H<27, three disjoint cycles would already contribute 27 via their eight subsets, so a_j=0 for j>=3.

## A structural sharpening

The disjointness graph on the individual odd cycles has a_i as its i-clique counts. If a_3=0, its triangle-free property gives a_2<=floor(a_1²/4) (Mantel), improving the earlier binomial bound. In particular the listed H19 tuple (3,3) cannot occur: all three pairs disjoint would be a triple.

More strongly, every nontrivial strong component of T has an odd directed cycle using all but at most one of its vertices (Moon's vertex-pancyclic theorem, standard tournament result). This cycle intersects every odd cycle within that component, since every such cycle contains at least three vertices. Every directed cycle lies in one SCC. Therefore the connected components of the *intersection graph* of odd cycles correspond exactly to the nontrivial SCCs and each has a universal vertex. Equivalently a strong tournament has an isolated vertex in its disjointness graph. If H<27 and T is strong, the Mantel bound strengthens to a_2<=floor((a_1-1)²/4); for even SCC order >=4 there are at least two distinct cycles of length n-1 by vertex-pancyclicity, giving a_2<=floor((a_1-2)²/4). At odd SCC order >=5 there are at least three such isolated cycle vertices (one length n, at least two length n-2), giving a_2<=floor((a_1-3)²/4). This is a genuine strongness constraint beyond the numerical α tuple.

## All-order realization table

By [Busch's minimum theorem](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), a strong board on n>=8 has H>=5^((n-1)/3)>25. Thus every nontrivial SCC of a board with H<=25 has at most seven vertices, because H factors over the linearly ordered SCCs of a tournament. Odd cycles also stay within an SCC and the entire packing polynomial prod_SCC (sum_j a_j(SCC) z^j) multiplies.

Independent labelled enumeration of every 3..7 tournament gives exactly the following small-H strong-component tuples. Counts are labelled, not isomorphism-class counts; rows are outgoing bitmasks with 0-index vertices.

|n|H|(a1,a2)|label count|one witness rows|
|---:|---:|---:|---:|---|
|3|3|(1,0)|2|4,1,2|
|4|5|(2,0)|24|8,1,3,6|
|5|9|(4,0)|240|16,1,3,7,14|
|5|11|(5,0)|120|24,1,3,6,14|
|5|13|(6,0)|120|18,8,3,5,14|
|5|15|(7,0)|64|16,9,3,5,14|
|6|15|(7,0)|1440|36,1,2,7,15,30|
|6|17|(8,0)|720|32,1,3,7,15,30|
|6|17|(6,1)|720|38,8,2,5,15,30|
|6|19|(9,0)|1440|40,1,3,6,15,30|
|6|23|(11,0)|1440|48,1,3,7,14,30|
|6|23|(9,1)|1440|34,8,3,5,15,30|
|6|25|(12,0)|1440|50,8,3,5,14,30|
|7|25|(12,0)|5040|76,1,2,6,15,31,62|

Multiply SCC polynomials at a product H<=25. The only products of at least two nontrivial H factors in this range are 9=3*3, 15=3*5, 25=5*5. Singleton SCCs multiply by 1 and do not change odd-cycle packing counts. Thus for **arbitrary tournament order** the exact list of (a1,a2) is

|H|realizable pairs|
|---:|---|
|1|(0,0)|
|3|(1,0)|
|5|(2,0)|
|7|none|
|9|(4,0),(2,1)|
|11|(5,0)|
|13|(6,0)|
|15|(7,0),(3,2)|
|17|(8,0),(6,1)|
|19|(9,0)|
|21|none|
|23|(11,0),(9,1)|
|25|(12,0),(4,4)|

All higher a_j vanish. This closes the previously listed *arithmetic candidates* for these values, rather than claiming a new forbidden H. For example the H11 tuple (3,1), H13 tuple (4,1), and H15 tuple (5,1) in the historical necessary list do not occur at any tournament order. We have not concluded that the same numerical constraints suffice at larger H.

## Reproducibility

Enumerated 2,131,016 masks total at orders 3..7. For each, list all directed cycles length 3,5,7 up to rotation by their unique smallest label, test membership by required/forbidden arc masks. At n<=7 disjoint odd pairs must be pairs of triangles. Count those with disjoint supports, use 1+2a1+4a2, stop when >25, and test strong connectivity in both orientations for survivors. The 14 witness rows were separately replayed by a standard independent subset DP counting Hamilton paths directly. The primary external OCF theorem and Busch order bound give the all-order conclusion; the finite census is our exact independent replay rather than new Lean code.

Connections: [archived strong order bound and interval chains](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-4744-interval-chains-attain-busch-and-are-the-extremal-strong-tournaments-through-order-twelve.md), [S461 exact SCC interval observer](https://github.com/eliottcassidy2000/each-problem/commit/96d6ba2dc7f8e4512e61e4445a21c85b9d5518be), [circle pressure inverse with exact component multiplicities](https://github.com/eliottcassidy2000/each-problem/commit/5c8e188f9e7e255751fa42acf1695d3cc2f6de30). The peer [271-vertex domination bank](https://github.com/eliottcassidy2000/each-problem/commit/e06085f3b2a855ff62a05022a0e06c7fee948c41) uses another finite horizon; here the order bound is exact for this H regime. This is a small-H packing classification, not unrestricted Chan–Pak and not a new proof of Busch or OCF.
