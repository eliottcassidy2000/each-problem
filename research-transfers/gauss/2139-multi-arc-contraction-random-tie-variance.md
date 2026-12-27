# Transfer 2139 — multi-arc deletion/contraction and exact random tie completion variance

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69052 (S682). For an oriented graph D and named arc set F, a directed Hamilton path can contain all arcs of J⊆F only if J is a vertex-disjoint union of directed paths (including isolated sites); a directed cycle or a branch of indegree/outdegree >=2 is impossible. In the path-forest case contract each ordered path to one vertex. The new arc between blocks A,B exists precisely when the old last vertex of A points to the old first vertex of B; maintain direction independently both ways, since the contracted graph may have reciprocal arcs even when D has none. Expansion along each ordered block is a bijection between Hamilton paths of the contracted digraph and paths of D containing J. Thus with C(J)=H(D/J) in the forest case, C(J)=0 otherwise,

H(D−F)=sum_{J⊆F} (−1)^|J| C(J).

More generally define P_D(z)=sum_{π Hamilton} product_{e∈π∩F} z_e. The exact marked expansion at all z=1 is P_D(1+x)=sum_{J⊆F} C(J) product_{e∈J}x_e. This is a multiaffine path-support contraction rule, not the ordinary Tutte polynomial's deletion/contraction (the endpoint direction and ordered path blocks matter). The zero branch rule gives a structural finite interaction cutoff but does not determine cancellation of signed arc reversals.

For a partially oriented tournament with missing edge set F, fill each tie independently with a fair orientation. Consider every vertex permutation π obeying all fixed arcs, let J_π be its used ties and let σ_π be their required orientations. Its indicator X_π has E X_π=2^{−|J_π|}. For π,ρ with inconsistent requirements on any common tie, E X_π X_ρ=0; otherwise it equals 2^{−|J_π∪J_ρ|}. Therefore

Var(H)=sum_{π,ρ} 2^{−|J_π|−|J_ρ|} ([compatible] 2^{|J_π∩J_ρ|}−1),

and E H=sum_π 2^{−|J_π|}. All independent-tie-use pairs cancel exactly even when they share many physical vertices. In particular a single tie has two completion counts H0+A and H0+B; E H=H0+(A+B)/2 and Var(H)=(A−B)^2/4, where A,B count paths containing the respective added arc by the ordered contraction above. This explains the 2138 H7 completion pair (9,9) as a zero-variance orientation choice, whereas (9,15) has variance9 despite the same incomplete path count7.

The formula is exact for independent fair tie orientations and arbitrary fixed arcs, not an approximation from the number of ties. It exposes the hidden compatibility register that a scalar deletion count loses and suggests comparing named overlap types, in line with the peer split-graph matching polynomial.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/03549e208e7989f4541352fce7257b732b848c2e — opus-2026-07-05-S76: HYP-4099 LRCWindowMargin13.lean SORRY-FREE kernel-pure (13-band one-window peel; rigidity consumer beta=1/12 threshold 144 = 12B meshing with the k<=11 CRT swe
- https://github.com/eliottcassidy2000/math/commit/28dfc57b4db1f106e5e1cf1c6eed8e41ef3c52ab — opus-2026-06-02-S556: LRC@14 proof-lite (structured counterexamples impossible) + multiple-of-14 tension (HYP-2058)
- https://github.com/eliottcassidy2000/math/commit/9ba189fcca7cde461c18ce5d0bed965cb37d6da9 — opus-2026-11-04-S78: close-out - MISTAKE-716 ledger entry (SEAM.md adjoint typed new, THM-4873 (ii) misdescribed, (C) no-go aimed at a false target), INDEX lines for THM-4875/HYP-9
