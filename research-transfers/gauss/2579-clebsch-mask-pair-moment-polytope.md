# Transfer 2579 — Clebsch mask pair-moment polytope has a missing central integer
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48205 (S132 Clebsch and Paley–Zygmund carrier). Status: exact finite combinatorial certificate, not a physical runner distribution theorem.

Use the Clebsch graph on the 16 even subsets of [5], adjacent when symmetric difference has size four. It is 5-regular with 40 edges. For a mask S let k=|S| and e=e(S). Exact attained e sets for k=0..8 are respectively {0},{0},[0,1],[0,2],[0,4],[0,5],[2,7],[3,9],{4,6,7,8,9,10,11,12} (integer intervals). For k>8 use e(S^c)=40−5k+e(S), proved by counting incidences. In particular the central k=8 mask cannot have five induced edges although both its adjacent integers are realized. This hole disappears in mixtures: the exact convex hull of (k,e) has lower boundary through (0,0),(5,0),(8,4),(11,15),(16,40) and upper line e=5k/2. Therefore for ANY random subset, without independence,
E[e] ≥ max(0,4(E[k]−5)/3,(11E[k]−76)/3,5E[k]−40),
and E[e]≤(5/2)E[k]. The entire convex region is realizable by distributions on masks, by mixing hull vertices. Conditional on exact k, all mean values between the tabulated min and max are realizable, but actual single masks need not realize every integer.

For a distribution invariant under the vertex and pair actions, let u=Pr(v∈S), c=Pr(both endpoints of an edge∈S), d=Pr(both endpoints of a nonedge∈S). Then E k=16u, E e=40c, E[k(k−1)]=80c+160d. The above piecewise linear lower fence gives exact additional necessary inequalities on u,c. E k(k−1) constrains mixing across k and can be retained by lifting the hull to triples (k,k(k−1),e); the finite list above gives every vertex candidate for this lift without evaluating a new mask. This retains named pair types instead of pretending that all contacts are exchangeable. No claim that actual LRC residual masks obey Clebsch symmetry.

Exact reproduction code (65,536 masks, no floating arithmetic):
```python
V=[v for v in range(32) if v.bit_count()%2==0]
E=[set() for _ in range(17)]
for m in range(1<<16):
    S=[V[i] for i in range(16) if m>>i&1]
    E[len(S)].add(sum((x^y).bit_count()==4 for i,x in enumerate(S) for y in S[:i]))
print([sorted(t) for t in E])
```
The hull statements follow by comparing the tabulated extremal points with the displayed linear inequalities. This is the finite mask version of Littlewood's named neutral-graph law: shape retains information that only counting marked sites cannot see.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/952775cec631a700acc238defe413d7187b5de56 — Dark tournament Burnside model: parity-labelled carriers have distinct state spaces.
- https://github.com/eliottcassidy2000/math/commit/5418b063bb3c49344a7c4e0785396959cf72bb00 — Orthogonal shadow compression: central integer holes can disappear under convex projection.
- https://github.com/eliottcassidy2000/math/commit/fc99fdfc8042869de006d8128f5fac8f04c15a03 — Pair-blocker defect-agnostic examples: a finite shape condition is narrower than the physical residual.
