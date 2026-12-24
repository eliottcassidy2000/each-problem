# Transfer 0173–0175: no fixed connectivity cutoff rescues the good-vertex induction

- [173 · S51n](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633): the proposed universal three-dimensional span of bad indicators was refuted in the archived small orders.
- [174 · S51o](https://github.com/eliottcassidy2000/math/commit/13840285a6542f8937a3d1f17c6c7c17e093b728): repository session-state bookkeeping only; no mathematical result asserted.
- [175 · S52](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6): relative-complex architecture and the proposed good-vertex statement. The latter is contradicted by subsequent explicit witnesses, including already at order ten. The archive's empirical relative-gap claims are not promoted to general theorems.
- Independent comparison: [S194 Farey cell decomposition](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) retains the cell partition as the input to an exact global recombination; the analogous partition here is the named fiber map.

## Transitive blowups have a natural integral contraction

For any tournament T replace vertex v by a nonempty transitive tournament F_v. Between fibers use the arc of T. The regular path chain map π sends each fine vertex to its fiber label, with consecutive repeated labels normalized to zero. A section s sends each label to the first vertex of its fiber. Put f=sπ, g=id. There is an arc f(x)→g(x) unless those endpoints are equal. This holds while f and g separately give digraph maps (allowed arcs go to arcs or equality).

For a regular p-path x=(x₀,…,x_p) define the prism
```
P(x)= sum_i (-1)^i [f(x₀),…,f(x_i),g(x_i),…,g(x_p)],
```
with regular normalization. Each term on an allowed path is allowed or zero, and the formula respects normalization because an input repetition yields only degenerate prisms. The formal telescoping identity is ∂P+P∂=g_*−f_*. Thus if x is an invariant chain, P(x) is invariant: its boundary is the difference of allowed chains. Therefore π and s give an integral chain-homotopy equivalence on GLMY complexes. This is natural on homology under arbitrary vertex deletions: the canonical projection commutes with inclusion to the board with all fibers, even if the first surviving representative changes. The effective coarse deletion is exactly the set of fibers that have become empty.

## A family whose connectivity outgrows every fixed threshold

Take the anti-aligned perfect-return board T on ten vertices. It has [H₃=Z and every one-vertex deletion map an integral isomorphism](https://github.com/eliottcassidy2000/each-problem/commit/1967f0051cfe823f9c8ad93df4d0576ce77e4920). Its vertex connectivity is [exactly three](https://github.com/eliottcassidy2000/each-problem/commit/76c9d8c3b691310a43c614df93549bfb3e7abff5). Give every fiber size t≥1. The blowup has 10t vertices and directed vertex connectivity exactly 3t: a deletion of <3t vertices empties at most two fibers, the surviving quotient is strong, and any vertex can move from its fiber through a return route in the quotient. Conversely delete the full fibers of the three outneighbors of a base vertex on the return shore. Its remaining last-in-fiber vertex has no outgoing arc, so the cut is exact. Directed arc connectivity is also 3t, by the general vertex-to-arc connectivity inequality and the same last vertex's outdegree 3t.

Every deletion of <2t vertices induces an isomorphism in H₃: it empties at most one fiber. Exactly 2t deletions can annihilate H₃: empty two fibers corresponding to cyclically adjacent vertices on the same shore, which is a zero card in the [exact second-deletion census](https://github.com/eliottcassidy2000/each-problem/commit/88403f743ce97f3ebf1eafbd101082dba1500331). Thus the sharp extinction depth of the primitive class is 2t, strictly below the connectivity cutoff 3t but arbitrarily large. Everything here also holds over each field by the explicit chain equivalence and the base certificates.

The peer connectivity proof supplies the sharp base cut; the new part is the integral contraction and the entire deletion profile indexed by empty fibers, not just one strong example. A possible remaining restriction is primeness (no proper homogeneous modules). These examples have transitive modules for t>1, so they do not test that restriction.
