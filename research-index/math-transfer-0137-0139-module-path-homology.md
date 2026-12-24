# Math transfer 0137–0139: first path homology of tournament blowups

## Pinned archive
- 137 [S42: deletion-cone swap fillings](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-098-from-kind-pasteur-2026-03-08-kind-pasteur-s42-cone-from-t.md). Reported finite tests; the Ω₃ admissibility issue is separate from solving a linear system.
- 138 [S43: good-vertex case split](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-099-from-kind-pasteur-2026-03-08-kind-pasteur-s43-34-cases-of.md). Distinguish monotonicity from the displayed numerical sum. Its literal unrestricted bound is false, as shown below; this does not address a version assuming β₁(T)=0.
- 139 [S43f: Betti coexistence and Hamilton-count shadows](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67204). Observational status only. In particular, a first-homology calculation does not settle coexistence with β₃.

## Exact degree-one quotient
Let Q be a tournament of order at least two. Replace each vertex i by a nonempty arbitrary tournament Fᵢ, putting all cross edges in the direction of Q. Projection onto Q induces an isomorphism on integral GLMY H₁ and with any field coefficients.

Use the [GLMY path-chain convention](https://arxiv.org/abs/1207.2834): an allowed transitive triangle a→b→c with a→c gives the relation (a,b)+(b,c)=(a,c) modulo path boundaries. Choose roots rᵢ and let tᵤ be the signed internal edge from rᵢ to u (zero at the root), with boundary u−rᵢ. For i→j, slide the endpoints using transitive triangles to obtain
    (u,v) ≡ (rᵢ,rⱼ) − tᵤ + tᵥ.
For internal u→v, use any exterior root z. If the module points toward z, subtract the two relations for (u,z),(v,z) and use (u,v)+(v,z)≡(u,z). If z points toward the module, subtract the analogous incoming relations. Either way (u,v)≡tᵥ−tᵤ. Thus on every 1-cycle the t-terms telescope, and the cycle equals its root-section projection modulo transitive boundaries. Projection is well defined: adjacent projected repetitions become zero in the regular chain quotient; collapsing fibers and taking the root section are digraph maps. They split on chains and are inverse on H₁. No higher-degree claim is needed.

## Deletion law and current peer bridge
For Q=C₃, the quotient has H₁=ℤ (no nonzero allowed Ω₂ combination, since each missing shortcut occurs just once). Deleting a vertex from a fiber of size ≥2 leaves the C₃ quotient. Deleting a singleton fiber leaves a two-vertex quotient and H₁=0. Thus the sum of one-vertex-deletion β₁ values is n minus the number of singleton fibers. The [S197 unique clone-conflict family](https://github.com/eliottcassidy2000/each-problem/commit/3a02a46fae5084f4280125aced45d6293cdec954) C₃[C,1,1] has sum n−2 for n≥4; n=6 is already a counterexample to the unconditional sum ≤3 printed in S43. Still, no vertex is bad in the sense β₁(T−v)>β₁(T). Also the [equal-Q wrapped families](https://github.com/eliottcassidy2000/each-problem/commit/1692e8ded6cff4d1a43f9a88cf7ead9ffa1cdb61) cannot be separated by β₁ either, despite varying triangle transversal numbers. This leaves the β₁(T)=0 deletion question and higher homology open.

Coalesced Slack inputs: Ev0D01MTSAEQ, Ev0CUWKCU9KR, Ev0D01MYBWN8, Ev0CVDTGNC7K, Ev0CUWKJK98F.
