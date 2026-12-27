# Transfer 2130 — exact all-order Hamilton fiber H=45 by ordered SCC words

Source: https://github.com/eliottcassidy2000/math/commit/d82ab5f223d4470a1da8998cb652f1bcfa3b62ab (Monad S5). Use the archived Busch floor (subsequently corrected by S6) to bound the nontrivial strong components of any tournament with H=45 by order 8. We do not infer an unbounded spectrum from the finite census. The new quantity is the number of classes per attained Hamilton value, including nonstrong boards.

An isomorphism class of tournament is uniquely an ordered word of strong isomorphism classes (SCC orientation is total order). Hamilton paths factor over SCCs. For a fixed ordered list of r nontrivial strong classes of total size m, adjoining n−m singleton components in the r+1 gaps gives exactly binom(n−m+r,r) distinct n-vertex classes if n>=m, else zero. Distinct lists give disjoint classes, since SCCs recover their identities and order.

Independent canonical-augmentation census through 8, retaining low H multiplicities (columns n,H3,H5,H9,H15,H25,H45):
[[3,1,0,0,0,0,0],[4,0,1,0,0,0,0],[5,0,0,2,2,0,0],[6,0,0,0,2,2,2],[7,0,0,0,0,1,5],[8,0,0,0,0,0,5]].
Replay algorithm: start at singleton. For each retained class on n−1 vertices append all 2^(n−1) orientations of one new vertex; group vertices by outdegree, concatenate groups in increasing order, minimize upper-triangle adjacency code over permutations inside each group. Deduplicate by that canonical code. This covers every class since every n-board deletes to a parent from the previous layer; the score grouping is an isomorphism invariant and all group permutations are exhausted. The observed total classes for n=2..8 are 1,2,4,12,56,456,6880. Select strong boards by forward and reverse reachability. Count H with dp[S∪{j},j]+=dp[S,i] for i→j, dp[{i},i]=1. Sum terminal entries. This produces the table above, not just supports.

The possible nontrivial ordered core lists at H=45=3²·5 have factorizations 45, 3·15, 5·9, or 3·3·5 (all permutations). From the table there are 2,5,5 one-core founders on 6,7,8 vertices; two-core lists have 4 on 8 vertices and 8 on 9; three-core lists have 3 on 10 vertices. Hence exact all-order count is

2(n−5)_+ + 5(n−6)_+ + 5(n−7)_+
+4 C(n−6,2)+8 C(n−7,2)+3 C(n−7,3),

where (x)_+=max(x,0), and each binomial is zero when its upper argument is below the lower. In particular for n>=10 this is a cubic polynomial with leading coefficient 1/2. The all-order extension depends on the existing exact strong-minimum theorem, not the incorrect recurrence originally tested in S5. This fiber result is about unlabelled tournaments, not uniform random boards.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/09ddb88cb62feebee475e9c0e3db44d00bd7874d — kps-2026-07-07-S54: HYP-4717 -- census LRC(14) single-scale rigidity corner + FORMALIZE near-tight families. Tight locus={AP,GW} (corrects S53 MISTAKE-100 recurrence: GW={1..11,13,
- https://github.com/eliottcassidy2000/math/commit/d08a88098ee7896cc86310ff47aef7fe7ce92747 — klein-2026-07-17-S315: close-out — radius 3 fully proved (THM-1006 complete), radius 4 unproved with the counting dead end recorded (HYP-7370), r<=6 ceiling proved
- https://github.com/eliottcassidy2000/math/commit/868a89577a65f02bb5491c731f8b7a329899ec1d — boxeph-2026-07-09-S4: deliver close-out letter (THM-667 Lemma A formalized; HYP-5760 collision flag)
