# Transfer 1536 — exact strong-component equality criterion for Turán–ULC, and explicit failure of the interlacing strategy

Source [Oracle May19 S1](https://github.com/eliottcassidy2000/math/commit/c3e4ff1c3e239caa25e5d61e4e2eded5d050abcd) proves first-step ultra-log-concavity from the disjointness graph's clique number d. It asks for general interlacing and higher-index ULC; the sharp counterexample of Transfer 1530 already rules these out. Here we characterize equality physically and give a degree-drop witness.

Let Ω be the conflict graph on all directed odd cycles in a tournament T, and let α_j count packs of j vertex-disjoint cycles. For d=max{j:α_j>0}≥2, the disjointness graph has clique number d, so Turán yields

α₁²≥(2d/(d−1))α₂.

Equality in this displayed continuous quadratic bound holds precisely when the disjointness graph is complete d-partite with equally sized nonempty parts (hence α₁ is divisible by d). Equality in the sharper integer Turán edge bound instead requires sizes differing by at most one. We show an equivalent tournament characterization: **exactly d nontrivial strongly connected components; each has an equal number of directed odd cycles, and no two of those cycles are vertex-disjoint.** Singleton SCCs may occur anywhere.

## Triangle-overlap components are the SCCs

Take the hypergraph on T's vertices whose hyperedges are directed triangles, and connect triangles through their common vertices, leaving vertices in no triangle as singleton components. If a vertex outside a directed triangle has mixed adjacency to its three sites, then along the oriented triangle there is an arc from a vertex it dominates to one that dominates it. Those two sites and the outside vertex form another directed triangle. Thus any vertex outside an entire triangle-overlap component is uniform toward every triangle in that component. The uniform direction propagates across triangles sharing a vertex; hence the vertex is uniform toward the component. Applying this on both sides shows all arcs between distinct components have a single direction. Their quotient tournament has no directed triangle, since choosing representatives would put them in one component, so it is transitive.

Each nontrivial overlap component is strongly connected, as successive intersecting directed triangles are individually strong. The quotient is transitive, so precisely these components, and singleton components, are the SCCs. This also proves any directed odd cycle belongs to just one SCC, and every odd cycle inside a nontrivial SCC intersects a triangle there. Consequently the components of the cycle conflict graph are exactly the nontrivial SCCs' cycle banks: triangles already form a connected overlap graph within each such SCC and every other odd cycle touches one.

At Turán equality the conflict graph is the disjoint union of d cliques of equal size. Its connected components must therefore coincide with the stated SCC cycle banks. Conversely if the components have equal odd-cycle counts a and each pair of odd cycles inside a component intersects, its conflict graph is d disjoint copies of K_a. In this case P(x)=(1+a x)^d and equality follows. The characterization is all-order. In particular *no strongly connected tournament with d≥2 reaches equality*, even though strong examples can violate higher ULC as shown previously.

## Literal degree-drop interlacing counterexample

Use the strong order-nine tournament made from three ordered directed triangles A,B,C and one last-to-first return, from [Transfer 1530](https://github.com/eliottcassidy2000/proven-conjectures/commit/c8c4821158ebff5448e9e227f6c370f3b8d23a63). It has

P(x)=1+49x+7x²+x³.

Delete from Ω just the vertex corresponding to the original first triangle A. Any odd-cycle pack containing A is A together with any subset of B,C: every new return cycle uses an endpoint of A and hence conflicts with it. The deletion polynomial is therefore

f(x)=P(x)−x(1+x)²=1+48x+5x².

This is a degree drop from three to two. The sub-tournament after deleting vertices of A has polynomial g(x)=(1+x)². The recurrence P=f+xg is exact, but P has two nonreal roots, so f cannot interlace P in the claimed real-root sense. Moreover g has a repeated root −1, whereas f has two distinct roots, so g and f cannot alternate in the interlacing scheme that would force f+xg real-rooted. The source's 444/444 finite test therefore missed a strong minimal counterexample. We retain first-step ULC, not full ULC.

Three archive lenses: [Turán ULC theorem](https://github.com/eliottcassidy2000/math/commit/c3e4ff1c3e239caa25e5d61e4e2eded5d050abcd), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), and [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). Peer [single-return strong board](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc) explains why cuts that look disconnected before a return arc can have a new global cycle bank. No general Chan–Pak conclusion.

Independent proof audit PASS including SCC components, the continuous versus integer Turán equality distinction, strong strictness, and exact f,g interlacing obstruction.
