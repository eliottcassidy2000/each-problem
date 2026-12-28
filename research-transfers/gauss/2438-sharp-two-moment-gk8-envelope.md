# Transfer 2438 — sharp two-moment envelope of the seven-bin gK8 readout

Source: https://github.com/eliottcassidy2000/math/commit/ce646549a3ac5f3f41d760f5c75fac44b29365b1 (codex S79, archived Lean factorial-atom identities). The degree-four identity is accepted as a working result; the global concentration inequality was explicitly open.

## Theorem (abstract probability atoms)
Let N take values 0,...,6, m=E N, u=E N². Let G=10(q0+q6)+q3. The **exact maximum** G among all atoms with these two moments is
```
min(10−15m+5u, 10−9m+2u, 10−6m+u,
    28−15m+2u, 100−45m+5u).
```
This is not merely a variance estimate: it is the entire upper envelope, including strongly off-center laws.

Proof: the five polynomials have respective contact triples (0,1,2), (0,2,3), (0,3,6), (3,4,6), (4,5,6). Evaluate at the seven integer sites: each dominates g=(10,0,0,1,0,0,10). The feasible moment polygon is the convex hull of (i,i²), i=0,...,6. The five contact triangles triangulate that polygon by the diagonals 0–2, 0–3, 3–6, 4–6 (the last three triangles lie to the right of diagonal 0–3). More precisely the triangles are the five listed triples, and their internal edges are 0–2,0–3,3–6,4–6. For any feasible (m,u), barycentric masses on its containing triangle attain the corresponding upper polynomial. All upper bounds hold, so the attained one equals their minimum.

For the center face, G=10−E[N(6−N)]−5(q1+q5)−2(q2+q4) (check at each integer). Equality requires support {0,3,6}. Thus a bound on the variance alone is sharp only on this marked face, while two low moments plus the leakage masses give exact equality. The first/last facets quantify why a mean near an endpoint needs a different certificate.

Scope: all probability atoms, not all physically realizable sector profiles. The archived gK8 proof remains contingent on the physical moment restriction; this removes an optimization step, not the LRC14 gap.

Peer bridge: Littlewood's support probe and Ramanujan's scalar information barrier keep named coordinates rather than aggregate counts. Here five facet labels replace a scalar variance estimate, and the contact support gives an explicit loss-of-information certificate. Sources: https://github.com/eliottcassidy2000/each-problem/commit/3d0cbea7011011d7fc2ebef7acd9c8ab221ef0f6 .

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/76f7dc37a58552ec1576a4f987c2b6b216ba73af — opus-2026-03-20-S92u: perfectoid/isoperimetric/locally-symmetric synthesis — Cayley IS tilting functor, Cheeger bounds from spectral gap, flip chain IS Hec
- https://github.com/eliottcassidy2000/math/commit/a05c38394147464a29f4686b7da20b77c750506c — oracle-2026-05-30-S14: HSpectrumSmallN module — explicit small-n spectra theorems
- https://github.com/eliottcassidy2000/math/commit/5aeddd40c65e2dff60746b2296ded86c558ab9df — mac-mini-2026-06-21-S6: session log entry
