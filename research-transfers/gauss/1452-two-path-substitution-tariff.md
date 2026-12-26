# Transfer 1452 — Exact two-path constraint tariff under tournament substitution
Source: https://github.com/eliottcassidy2000/math/commit/acb60e8053d084b31fb16af3238f8c7045dbab52

The archived seesaw script truncates at dimension 5 for n=7. Its reported top Betti numbers of even the transitive tournament reflect truncation: full transitive n-vertex path complex is the simplex (includes its unique (n−1)-path), hence acyclic in positive degrees. For truncation at m, apparent H_m has dimension beta_m+rank(d_(m+1)). Lower Betti numbers do not change. Separately the archive's proposed near-maximal-boundary conclusion is not implied by pairwise completeness. Here is an exact low-degree structural law, in either distinct-vertex or ordinary regular path convention in degree 2.

**Theorem:** dim Ω₂(T)=binom(n,3)+2c(T)−e(T) over every field, with c number of directed triangles and e number of distinct arcs that belong to at least one directed triangle. Integral Ω₂ is free with this rank.
An allowed 2-path uses distinct vertices since there are no reciprocal arcs. Each triple contributes 1 path if transitive, 3 if cyclic. Of its three boundary deletions, only the middle deletion can be a forbidden directed pair. Each arc w→u with at least one 2-path u→v→w gives one forbidden row, supported on exactly those middle choices, with coefficient −1. These rows have disjoint nonempty column supports and unit pivots over Z. They are counted by e. This proves the formula and an integral basis (one coordinate difference per additional middle choice, plus all permitted shortcut paths).

Let T=Q[T₁,...,T_k], n_i=|T_i|. Then
c(T)=sum_i c(T_i)+sum_{cyclic triples ijl of Q} n_i n_j n_l,
e(T)=sum_i e(T_i)+sum_{arcs ij in a cyclic triple of Q} n_i n_j.
A triple with exactly two vertices in one module is transitive, proving both. Thus deficit dim Ω₂−binom(n,3) is additive for ordinal joins, and for cyclic three-module substitution adds 2abc−ab−bc−ca to the three inner deficits. In particular C3[K1,K1,T] adds exactly −1 for every nonempty T, giving a strong family with deficit −floor((n−1)/2) by repeated nesting starting from singleton or 2-vertex transitive board. This is a construction, not an extremal minimum assertion. On any odd regular tournament every arc is cyclic (if u→v is not in a triangle, every outneighbor of v is an outneighbor of u, while u also beats v, impossible at equal score). Therefore dim Ω₂=n((n−1)/2)²−binom(n,2) as in the Paley7 example.

Exact enumeration all labeled tournaments n=3..6 checks min/max Ω₂ = (0,1),(3,4),(8,10),(18,24) via the formula; these are finite arithmetic checks not general bounds. Reproduce by iterating orientations, sum d_i(n−1−d_i) for paths, and for each arc i→j count one forbidden row iff j has an outneighbor k≠i not beaten by i. The formula concerns only forbidden 2-path boundaries; no seesaw proof follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465 — kps-2026-06-22-S42: document magnitude-aware tournaments and apex-twin separation (commit 3118472b)
- https://github.com/eliottcassidy2000/math/commit/fb065abda66fc7cc8861e46b9f389506340b728d — klein-2026-06-29-S9: HYP-3581 -- right-frame audit: rho_j>=c = finite cyclotomic min 4cos^2(3pi/7) (binding doublet, ties THM-578); bare Z_7*-averaging INVALID (overshoots 30/127, Jensen gives mean not min); valid mechanism = Fejer-Bochner minorant = finite min (S27 not S28); meta = finiteness + connections-are-the-map
- https://github.com/eliottcassidy2000/math/commit/6298517c7bfb5102ee717682b0b7ac0c53ed2564 — codex-2026-06-19-S26: add relation-covered visibility scout
Magnitude-aware twins separate incidence from count, cyclotomic min audit separates mean from actual floor, and relation-covered visibility keeps the literal row support. The corrected reflected rail likewise demands named forbidden/allowed cuts before counting.
