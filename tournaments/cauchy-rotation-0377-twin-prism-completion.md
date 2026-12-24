# Rotation 377 — twin edge completion kills the entire twin-collapse kernel

Source [Opus S41](https://github.com/eliottcassidy2000/math/commit/5a09423815a97f398110c71a325848809370fad9). The archive observes that oriented-graph H2 examples at five vertices have nonadjacent twins and vanish after tournament completion. This gives a precise all-degree mechanism, with convention and scope separated.

Let D be an oriented graph with nonadjacent twins a,b: each third vertex has identical incoming/outgoing/missing relationships to a and b. Let D+ be obtained by adding a→b (the reverse case is symmetric). Let D0=D−b. In regular GLMY homology, collapse r:D+→D0 by b↦a and fix all others; inclusion i:D0→D+. This is a digraph map allowing equality on an edge, and r i=id. The other composition f=i r collapses b to a. There is a directed arc f(v)→v whenever f(v)≠v (precisely a→b). Both maps are digraph maps, and pointwise adjacency permits the standard explicit prism

    P(v0,…,vp)=Σ_(j=0)^p (−1)^j
                 (f(v0),…,f(vj),vj,…,vp)

with adjacent repetitions zero in the regular path quotient. Every term with no adjacent repeat is allowed (the seam f(vj)→vj is legal, other edges belong to one of the two mapped paths). Raw alternating deletion telescopes to ∂P+P∂=id−f. The same relation shows P sends Ω_p to Ω_(p+1): mapped boundary and P applied to the already-allowed boundary are allowed. Hence i,r induce inverse isomorphisms on integral homology in all degrees. In particular D+ has exactly the homology of the collapsed graph D0.

For D itself the collapse r0:D→D0 is again a digraph map. If j:D→D+ is edge-addition inclusion, then r j=r0 and r_* is an isomorphism. Consequently

    ker(j_*:H_p(D)→H_p(D+)) = ker((r0)_*:H_p(D)→H_p(D0))

over Z and every field, in every degree. All twin-difference classes die, not just particular 2-cycle examples; all classes that remain after collapse survive this single edge addition. Because further completion is another inclusion, already killed classes remain killed in every tournament completion. This does not show that every arbitrary oriented-graph H2 class lies in such a kernel.

Also for any z which is a cycle in D0 supported on distinct-vertex paths, let f_a include via a and f_b replace a by b. Their difference is the boundary of the analogous prism in D+; nonzero terms insert a,b adjacently and contain no repeated vertices. This proves the literal twin-difference filling even in the archived distinct-vertex convention when the source cycle is supported on one twin shore. We do not silently apply the full collapse map to distinct-path chains containing both twins, because identifying nonconsecutive repeated vertices in that convention requires separate justification.

## Tournament module consequence
A transitive module M of arbitrary size can be collapsed one adjacent pair at a time: adjacent vertices in its internal transitive order have identical relations to all other vertices, including outside M. The same prism proves an integral all-degree homotopy equivalence in regular GLMY with the quotient tournament where M is a singleton. In particular transitive fiber blowups preserve all integral homology. Under individual vertex deletions, partial removal of a surviving transitive fiber also has the same homology, and projection to the coarse deletion card commutes exactly with inclusion. This gives a clean chain-level explanation of the historical transitive-fiber H3 persistence construction, without imposing that statement on arbitrary nontransitive modules.

Three roots: S41 twin mechanism, [two competing cone fillers](https://github.com/eliottcassidy2000/each-problem/commit/d38359a18460d9666147bdbba613ff210a660f19), [named transitive-fiber deletion persistence](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798). The peer's [relative root-mask repair](https://github.com/eliottcassidy2000/each-problem/commit/bbd6e479391c2337b916f4b739732ff5bbdea215) similarly needs an explicit homotopy ledger to carry deletion data. The global β2=0 conjecture remains open; removing literal twins alone does not establish it for irreducible tournaments.
