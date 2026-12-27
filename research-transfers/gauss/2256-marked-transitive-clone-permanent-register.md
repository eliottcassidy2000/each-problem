# Transfer 2256 — Marked transitive clone, determinant and permanent registers

Source: https://github.com/eliottcassidy2000/math/commit/08a67e2a86ef689f0512b58c7dc6c46f78efa98a (monad S8; accepted rank-one walk identity).
Peer: https://app.slack.com/archives/C0CR5PHT4LR/p1798396799274209 and https://github.com/eliottcassidy2000/each-problem/commit/597880ec0f7b99a9256aa2586621f0589081d709.

## Exact all-fiber criterion
Write A in outside/marked blocks with outside B, incoming column u and outgoing row v. Let d=det(xI−B), f=det(xI−A), m=v adj(xI−B)u=xd−f. Replace the mark by the transitive t-tournament U_t; Schur complementation gives
 det(xI−A_t)=x^t d−[(x+1)^t−x^t]m.
Indeed 1^T(xI−U_t)^−1 1=((1+x^(-1))^t−1), by counting increasing subsequences. If founders are cospectral, equality for any integer t≥2 is equivalent to equality of their marked deletion polynomials: the difference is Δd [x^t−x((x+1)^t−x^t)], whose top coefficient 1−t is nonzero.

Permanent has a different literal path register. Let P_r(x) count configurations on the outside board of r unordered pairwise disjoint nonempty directed paths, each starting at an outneighbor of the mark and ending at an inneighbor, and disjoint directed cycle packs on the remaining vertices, with weight x for each unused outside vertex. P_0=per(xI+B). Then remove clone vertices from every permutation cycle that uses them. The resulting r outside paths are nonempty and named by their vertices; between consecutive paths are nonempty transitive clone runs. Assign k named active clone vertices to the r labeled paths (as the run immediately following each path), giving r! S(k,r). There is independently a permutation of the r paths into cycle order, giving an additional r! factor. Thus
 **per(xI+A_t)=Σ_r P_r(x) Σ_{k≥r} binom(t,k) (r!)² S(k,r) x^(t−k)**.
Each assignment and arbitrary successor permutation yields one cover, with clone vertices inside each run in their forced increasing order. For r=0 only the empty choice remains. This explicitly shows why the rank-one determinant collapses while permanent needs all path-cover counts. Equality for all t≥0 (or infinitely many t) is equivalent to equality of every P_r: after dividing by x^t, the coefficients in binom(t,k) initially involve triangular sums in r. For infinitely many t, use the exponential basis: express r! S(k,r)=Σ_{j=0}^r (−1)^(r−j)binom(r,j)j^k. The result is a finite linear combination of (x+j)^t with coefficients Σ_{r≥j}P_r r! (−1)^(r−j)binom(r,j). At any real x>0 these bases are strictly ordered positive, so a nonzero combination has at most finitely many zeros as t grows. Descending elimination gives all ΔP_r=0, and varying x establishes polynomial identity. Equality through t=0,...,R where R is the maximum r also suffices by Vandermonde. This is a finite complete *marked* register, not a general unmarked H reconstruction.

## Explicit order-nine founder obstruction
Use the two accepted masks [2,332,305,277,99,139,429,287,49] and [258,280,291,101,141,339,407,303,24]. Computing the marked deletion characteristic and permanental polynomial keys by disjoint-cycle DP gives no matched joint marked deletion pair among all 81 pairs. Three pairs share the characteristic deletion polynomial (zero-based (1,3),(3,2),(7,7)). Furthermore exhaustive transitive single-vertex double clones on each founder yield no pair with the same two whole polynomials. This does not exclude other founders or larger fibers.

Stronger finite test: for each of the 510 nontrivial contact masks b on each nine-site founder, add one vertex with outneighbors b and incoming from its complement. These extensions remain strong (both old boards strong, and b and its complement nonempty). The first founder's 510 joint keys have 501 distinct values; no key appears among the 510 extensions of the second. Thus **this particular pair cannot be extended strongly by adding one vertex on each side**. Source masks retained above, exact reproducible pseudocode:
```
for each contact b=1,...,510:
  append vertex with precisely b old outneighbors
  for each subset W: c[W] = number of directed Hamilton cycles on W
     (fix least vertex as start; endpoint subset DP)
  D[empty]=P[empty]=1
  for each nonempty W in increasing cardinality:
     D[W]=-sum_{S subset W, min(W) in S} c[S]D[W-S]
     P[W]= sum_{S subset W, min(W) in S} c[S]P[W-S]
  key=(sum_{|W|=j}D[W], sum_{|W|=j}P[W])_{j=0}^{10}
compare key sets
```
c[S]=0 when |S|<3, so polynomial coefficients are exact integers (no floating rounding; all counts far below 2^53). The clone test uses contact mask equal to the marked original outneighbors. The direct apex census also covers these particular double clones. No all-order strong collision theorem follows.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/b89daa0cc6888137119085c6d0a9bd696db5f077 — opus-2026-03-24-S289: session close — n=8,9,10 structures complete
- https://github.com/eliottcassidy2000/math/commit/de86e4ea54d9bd8c4d7d641f97090709cf0729d6 — klein-2026-07-01-S75: HYP-3808 -- merged-metagraph blue/black line accounting made precise. TRIPARTITE (pure-blue=blue-only, pure-black=black-only, mixed=interface) + Rédei FIBER-P
- https://github.com/eliottcassidy2000/math/commit/61a388f1c4aae887083ac09fdf0e8a4b190d6619 — opus-2026-05-29-S8: correct H63 and TRRT navigation
The tripartite metagraph separates interfaces; Burnside's physical orbits distinguish named clone runs; H63's complete conflict obstruction warns against extrapolating a scalar register.
