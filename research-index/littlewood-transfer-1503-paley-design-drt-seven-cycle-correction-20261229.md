# Transfer 1503 — all-length Paley designs and exact DRT simple cycles through seven

Source: [Opus S24d BIBD, QR and seven-level hierarchy](https://github.com/eliottcassidy2000/math/commit/1d00c0dfbcd855d27c7616017732dece5d540706). Its five-cycle design question has an immediate all-length strengthening, and the old trace formula needs repeat corrections.

## 1. Paley all-length support multidesign

For a Paley tournament on F_q (q≡3 mod4, prime power), the affine square-multiplier automorphisms are sharply transitive on directed arcs: for two arcs x→y and u→v, multiplier (v−u)/(y−x) is a square, and translation is determined. Hence they are transitive on unordered vertex pairs and vertices.

For every 3≤k≤q, take a block for each distinct simple directed k-cycle (up to rotation), its support of k vertices. Retain multiplicities when distinct cycles have identical support. This is a 2-(q,k,λ_k) multidesign, with λ_k=k(k−1)c_k/[q(q−1)]. This follows by counting unordered vertex pairs in blocks, not merely arcs lying on the cycle. In particular S24d's factor-of-two check is repaired: c5×20=q(q−1)λ5.

## 2. Every doubly regular tournament has the same cycle counts through length seven

Let T be doubly regular on q vertices, so every vertex has outdegree m=(q−1)/2 and every distinct pair has (q−3)/4 common outneighbors. For its adjacency A, AAᵀ=(q+1)I/4+(q−3)J/4 and A+Aᵀ=J−I. Regularity gives AJ=JA=mJ, hence A is normal; on the all-ones complement the eigenvalues are α, ᾱ=(-1±i√q)/2, with equal multiplicity. Define W_k=tr(A^k)=m^k+(q−1)Re(α^k).

Write b=c3=q(q²−1)/24, r=(q²−1)/8 (triangles through a vertex), λ=(q+1)/4 (triangles containing an unordered pair). The latter holds in any doubly regular tournament: for an arc u→v, the other outneighbors of v consist of (q−3)/4 common outneighbors and λ vertices beating u, which close its triangle.

There is no repeated-vertex closed walk of length <6, since a repeated vertex splits it into two nonempty closed walks and the tournament has neither loops nor digons. Therefore c4=W4/4=q(q−1)(q−3)(q+1)/64 and c5=W5/5=q(q−1)(q−2)(q−3)(q+1)/160. In particular Paley λ5=(q−2)(q−3)(q+1)/8.

For k6, let o_j count unordered distinct pairs of directed triangles with intersection size j. Then o2=binom(q,2)binom(λ,2), o1=q binom(r,2)−2o2. The corrected trace identity is
c6=W6/6−b/2−o1−o2.
This is the triangle-double and triangle-pair correction from the named overlap logarithm. It holds in any tournament with the actual triangle counts.

For k7 we obtain a closed exact formula
**c7=W7/7−c4(4r−6λ+2).**
To prove it, expand det(I−zA) as the signed generating function of disjoint directed simple cycle packs (all lengths, not just odd), then take −log. At z^7, contributions are a single 7-cycle and pairs consisting of a 3-cycle and a 4-cycle with intersecting supports: disjoint pairs cancel between linear and quadratic pieces of the logarithm; three cycles need ≥9. No diagonal pair of identical cycles can have total length7. Thus W7/7 equals c7+N_overlap.

Compute N_overlap by inclusion-exclusion on named shared vertices. The sum over shared vertices is 4r c4, by uniform triangle incidence only; the sum over shared pairs is 6λ c4, again because the second cycle uses six unordered vertex pairs. The sum over shared triples is 2c4: every directed four-cycle's induced four-vertex tournament has exactly two directed triangles, regardless of the two chord orientations (each diagonal creates exactly one). There are no shared quadruples with a triangle. Hence N_overlap=4r c4−6λ c4+2c4. The result does not require pair-transitive automorphisms or a 4-cycle design of a general DRT.

Literal simple cycle enumeration (start at least vertex, DFS without repeats, close by final arc) checks the formulas:
| q | c3 | c4 | c5 | c6 | c7 |
|---:|---:|---:|---:|---:|---:|
|3|1|0|0|0|0|
|7|14|21|42|35|24|
|11|55|165|594|1595|3960|
|19|285|1710|11628|71250|424080|
|23|506|3795|31878|249205|1912680|

All trace formulas retain multiplicities of different cycles on one support. The proof does not claim an unweighted distinct-support design for arbitrary DRTs, nor 3-design incidence uniformity, nor any all-length cycle-count rigidity beyond seven. It also corrects S24d's claim v₂(λ)=1 at every p≡7 mod8: it is v₂(p+1)−2, possibly arbitrarily high.

Three archive lenses: [S24d BIBD](https://github.com/eliottcassidy2000/math/commit/1d00c0dfbcd855d27c7616017732dece5d540706), [Paley finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Peer [regular fourth-moment deficit](https://github.com/eliottcassidy2000/each-problem/commit/3e62bad360be50d426c1b242190cea09dc5979b9) measures departure from exactly the pair-contact balance used here.
