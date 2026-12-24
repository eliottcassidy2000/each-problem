# Opus 2026-10-17 S39: injective theta(2,3,3) and its second elliptic collision trace

Chronological index 4816. [Audited S39](https://github.com/eliottcassidy2000/math/commit/ef1273692569589709360016eaa399de71634447); [THM-4663 polygon ladder](https://github.com/eliottcassidy2000/math/blob/ef1273692569589709360016eaa399de71634447/01-canon/theorems/THM-4663-polygon-ladder-of-the-finite-unit-distance-graphs-closed-walks-are-kloosterman-moments-pentagons-level-15-hexagons-level-6.md). The source's homomorphism count θ(2,3,3) needs the open codegree-twisted second moment of Γ_1(6). We isolate the exact additional correction for *injective* embeddings, introducing a different elliptic curve with branch set {0,1,4,9}. This does not evaluate the open twisted second moment.

Let q=p^r be odd, characteristic p>5 and q≡1 mod3. G_q on F_(q²) is the norm-one Cayley graph; it is triangle-free and nontrivial codegrees are at most two. Write R_i(d) for the number of length-i walks from 0 to d, W_5 for closed walks at 0. Rooted hom counts H = sum_d R_2(d)R_3(d)^2 with the two three-paths named. Write I for rooted injective maps of the same labelled graph. Then

    I = H - 3 W_5 + 2(q+1) #F(F_q),
    F: y²=c(c−1)(c−4)(c−9), smooth projective model.

In particular the correction is exact at every such prime power, even though H itself is not yet given by a modular closed form.

Proof: d with R_2(d)>0 and d≠0 is nonadjacent to 0. Every length-three walk is a simple path (backtrack would force adjacency). No internal vertex can be a common neighbour of 0,d, because that would create a triangle with the other internal vertex. Thus every 2-path is disjoint from each 3-path internally; the 3-paths form edges of a bipartite graph on the disjoint first-neighbour and last-neighbour sets, with degrees≤2 by codegree. Two ordered edges fail to be disjoint exactly if equal or they share one endpoint. By reflection the degree-two counts of the two shores coincide. Let M(d) be the degree-one count of the first shore. Then the ordered disjoint count is R_3²−R_3−4(R_3−M)/2 = R_3²−3R_3+2M. Here M counts u∈N(0) with N(d−u)=4 because only that nonzero distance has codegree exactly1. The trace t=d̄u+dū must equal c−3, where c=N(d), so the norm-one trace count is M=1−χ((c−1)(c−9)). This includes the singular c=9 case; no division by its discriminant is required.

At d=0, R_3(0)=W_3=0, and at c=1 R_2=0. Therefore summing the disjoint count times R_2(d) over d gives H−3W_5 plus twice

    (q+1) sum_(c≠0) (1−χ(c(c−4)))(1−χ((c−1)(c−9)))
    = (q+1)(q+1−a_q(F)).

The first quadratic-character sum is −1 on c≠0, the second −2 (remove χ(9)=1 from −1), and their product sum equals −1−a_q(F) since the smooth monic quartic has two rational points at infinity. This proves the claim. The branch cross ratio is 32/27, hence j(F)=889³/72900 with 889=7·127; this is a genuine branch invariant, not a numerical coincidence with Mersenne 127. F has full rational 2-torsion; the trace is distinct from the original Γ_1(6) family.

Literal finite-field replay (unit adjacency, enumerate ordered disjoint 3-paths, independently count quartic points):
 
|p|a_p(F)|W5|H|I|
|---:|---:|---:|---:|---:|
|7|-4|400|3088|2080|
|13|2|2380|31948|25144|
|19|-4|7680|161280|139200|
|31|8|30720|990720|900096|
|37|2|52060|1956316|1802872|
|43|-4|81400|3587320|3347344|

Total 2,532 eligible nonzero endpoint checks (sum 32+98+200+512+722+968). The proof is all prime powers of stated type; the literal computation is only the listed primes. For unlabeled image subgraphs with the root specified at a degree-three endpoint, divide I by two for exchange of the two 3-paths; no induced-embedding condition is asserted.

Cross-references: [S38 double-Fano parallelogram constraints](https://github.com/eliottcassidy2000/each-problem/commit/0442d94d2bee5c0014ea53f475d7aa995834fe3d), [S34 Paley marked run expansion](https://github.com/eliottcassidy2000/each-problem/commit/8c31738adaf8514270c84389d38055c8a2baa19d), and source Γ_1(6) surface. [Galois S254 mixed length-three/four physical paths](https://github.com/eliottcassidy2000/each-problem/commit/a1ba6407b4a1a372e977eaec2e3da67d4a7cf377) is a complementary realization question: here finite-field shared-port path disjointness is priced exactly, not exported to a Euclidean drawing.
