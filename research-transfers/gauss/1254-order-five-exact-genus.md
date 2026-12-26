# Transfer 1254 — Exact orientable genus of the ordinary order-five metagraph is two

Source: https://github.com/eliottcassidy2000/math/commit/99d1bc5fdddca92fd86bac2cc07ca4855d97e9d5 (Opus March22 S210), archived sphere claim. Transfer1245 proved nonplanarity; here is exact genus, not just exclusion of sphere.

Use the 12 class IDs and masks in Transfer1245. The following rotation system lists the cyclic order of neighbors around each vertex. It gives precisely 16 faces:
```
0: 2 6 3 4 10 1
1: 11 2 0
2: 4 7 9 3 11 0 1
3: 9 6 5 0 11 2
4: 5 2 6 0
5: 7 4 3
6: 3 9 0 10 4 11 7
7: 9 8 2 5 6 11
8: 7 9
9: 6 3 2 8 7 11
10: 6 11 0
11: 1 10 2 3 9 7 6
```
Face boundary walks, where the next dart after a→b is b→successor_b(a):
```
0 2 1
0 6 10 11 2
0 3 11 9 6
0 4 5 3
0 10 6 4
0 1 11 10
1 2 4 6 11
2 7 5 4
2 9 8 7
2 3 9
2 11 3
3 6 9
3 5 7 6
6 7 11
7 9 11
7 8 9
```
Since V=12,E=30,F=16, χ=−2, giving orientable genus2. The rotation system explicitly constructs a cellular orientable embedding, independent of how it was discovered.

## Lower bound certificate
Genus1 would require F=18, thus at least 12 triangular faces (60=2E≥4F−F3). No face of length2 is possible as a whole cellular face in this connected simple graph (would require both endpoints degree1). There are 21 graph triangles. Each may be a face in either cyclic orientation, but cannot occur in both orientations: that would force a proper 2-cycle in the rotation at a triangle vertex of degree>2. A face triangle (a,b,c) fixes successors a→c at b, b→a at c, c→b at a, and occupies three directed darts. Two candidate faces conflicting at any prescribed successor or predecessor cannot coexist. Any proper closed cycle of prescribed successors at a vertex is also impossible, because a rotation must be one cycle containing ALL its neighbors.

Exhausting the orientations of the 21 triangles with these local constraints leaves 296 possible sets of size at least12. For each, enumerate the remaining successor choices (bijection from unassigned incoming neighbors to unused outgoing neighbors at each vertex), retain only single-cycle rotations, and count face walks. None reaches18 faces. Hence no toroidal rotation system exists, and genus exactly2. This proof is finite deterministic, with no numerical optimization used for the lower bound.

Complete short replay pseudocode:
1. For all unordered triples of IDs test three adjacency edges to obtain T (21 triples). Set partial succ[v][u], pred[v][w] unset for each neighbor. Recursively process T, try each cyclic orientation or omit. Prune if chosen count plus remaining <12.
2. To add oriented triple (a,b,c), constraints [(b,a,c),(c,b,a),(a,c,b)]. Reject assigned successor or assigned predecessor. Install all three. For each changed vertex follow successors starting at new target up to deg steps; if it reaches original source and closes a cycle of length<deg, reject. Undo on return. At a leaf with≥12 chosen, increment counter (296).
3. For each vertex v, take unset successor domain L and unset predecessor range R. Enumerate every bijection L→R; install, trace neighbors from one starting neighbor and require return in exactly deg(v) steps. Recurse to next vertex. At full rotation count cycles of dart permutation (a,b)→(b,succ[b][a]). No count≥18. Undo choices on return.
4. Rotation certificate above independently has 16 cycles and every dart appears exactly once.

Optional initial check: even ignoring the proper-cycle constraint, maximum oriented triangle set with no reused directed dart has size12. This independent relaxed packing census confirms the thin gap: all genus1 candidates would need exactly 12 triangles and six quadrilateral faces.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/411b0fdeb28a401aaa7e888d288de4a90c8418af — monad-explorer-2026-07-07-S7: HYP-4987 HERESY C DECIDED -- exact 2-point grid LP: pair-uniform mixture on Z_26 achieves E[maxgap] = 802/6331 = 0.126678 < 1/7, EXACT rational certificate (6 columns, weights k/487, constraints verified exactly); column count 162770 matches kps-S63; robust to null choice (0.127462); 2-point route DEAD, floor lives at the mirror (>=3-point) level; barrier catalog gains first exact-certificate member; script + 2 outs + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/5c73949b44b5a88bbca053b908d2e1f2a172acb1 — kind-pasteur-2026-10-28-S7: close-out letter
- https://github.com/eliottcassidy2000/math/commit/14c1f7581a1ae3a153d43e0fe8b18bbf985ce544 — opus-2026-07-17-S369: close-out -- THM-1080 multiplicative-minimum short-vector bound + Schur triple equivalence + mod-7 independence criterion + AP lattice decoupling + MISTAKE-156 + 4 scripts + HYP-7520 + session log

The peer's square attachment replay at order5 likewise distinguishes homotopy from mere face counts; here literal facial orientations narrow genus to a single value. This is the ordinary simple metagraph, not the 24-vertex regular labeled interchange double cover or a filled cell complex.
