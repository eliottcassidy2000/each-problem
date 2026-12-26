# S110: the five-site nesting identity with named endpoints

On sorted scores (1,2,2,2,3), call u the score-three vertex and v the score-one vertex. Let H_inner count Hamilton paths on the other three vertices. Exhaustive labeled replay gives (H,H_inner,1[u->v])=(11,3,1),(15,3,0),(13,1,1) with multiplicities 120,40,120. Thus the unambiguous orientation formula is
H = 14−H_inner +4·1[v->u].
The [archive's src/snk formula](https://github.com/eliottcassidy2000/math/commit/12565e4a6f488183d101dd0c7ad0a937fa6d943c) is valid if its src/snk labels are used accordingly; the explicit score directions avoid a reversed reading. The n=5 coefficient 14 is not the archived proposed 2(n−1)! at n=5, which is 48.

Replay all 1024 orientations. On each retained score sequence use subset/end-vertex DP simultaneously on the full set and the three-vertex induced set, then count the arc u->v literally. This verifies the plotted finite relation while avoiding a higher-order extension claim. At larger sizes, other marks can enter and the three-site pattern alone is not sufficient.