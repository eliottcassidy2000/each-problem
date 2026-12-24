# Math transfer 0140–0142: no new H₂ on a cyclic module substitution

## Pinned sources
- 140 [S39 kernel-of-forbidden-faces correction](https://github.com/eliottcassidy2000/math/commit/7b74ae785c7911bdd8317af02ec1312a586a64a1): keep cancellations, not merely paths with all faces allowed. Its Paley scope is separate.
- 141 [S40 cancellation chains and Gram-rank accounting](https://github.com/eliottcassidy2000/math/commit/5da04749db499a7712b547de8225ed4d217f6945): one missing endpoint shortcut gives one zero-sum constraint on its intermediates.
- 142 [S41 oriented twin obstruction versus tournament completion](https://github.com/eliottcassidy2000/math/commit/5a09423815a97f398110c71a325848809370fad9): its finite computation motivates replacing oriented twins by paths along actual module edges.

## Exact theorem
Let D be a simple directed cycle of length k≥3 with each vertex replaced by a nonempty weakly connected digraph Fᵢ, each quotient arc replaced by all corresponding arcs and no other cross arcs. Then GLMY H₂(D)=0 over every field. In particular every C₃ blowup by arbitrary tournament modules, including the [equal-Q hidden-feedback towers](https://github.com/eliottcassidy2000/each-problem/commit/e26aa69606434f0033a5642df4e5a7d3ad1cfde2) and the [unique clone-pair family](https://github.com/eliottcassidy2000/each-problem/commit/3a02a46fae5084f4280125aced45d6293cdec954), is indistinguishable by H₂. The [earlier H₁ quotient](https://github.com/eliottcassidy2000/each-problem/commit/f55b15db3983220c498f16a9936739d55e170f36) is a separate result.

Write Jᵢ=Fᵢ*Fᵢ₊₁ for the directed join, and U=Σᵢ Ω(Jᵢ) inside Ω(D). For fixed exterior endpoints a∈Fᵢ₋₁, c∈Fᵢ₊₁, all allowed paths (a,b,c) with b∈Fᵢ have the same forbidden shortcut (a,c). Their admissible combinations therefore sum to zero in the coefficients of b. A zero-sum function on the vertices of a weakly connected digraph is a linear combination of differences across the edges of any underlying spanning tree. For b→d in Fᵢ, the allowed 3-path (a,b,d,c) has all faces allowed. Subtract its boundary to replace the difference of the two three-module paths by two-module faces. Other 2-paths only visit one or two modules. Cancellation of a forbidden face internal to one module involves only paths internal to that module: a two-vertex path with endpoints in a common module cannot leave and return with just one intermediary. Hence every 2-cycle of D is homologous to a cycle in U.

There is a short exact sequence of unaugmented chain complexes

    0 → ⊕ Ω(Fᵢ) → ⊕ Ω(Jᵢ) → U → 0.

The first arrow is the difference of the two copies of each pure-module chain, and the second sums. This is exact because supports shared by two distinct joins are wholly inside their unique common module or empty, and restrictions of a relation to the pure-module parts are individually admissible: the only forbidden boundaries supported on a pure module come from pure paths of that module. Each join has H₁=H₂=0 by the [directed-join Künneth formula](https://www.math.uni-bielefeld.de/~grigor/tlect.pdf#page=17): each factor has zero reduced H₋₁ and H₀, and therefore no term in positive join degrees ≤2 can survive. The connecting map gives H₂(U)≅⊕ H₁(Fᵢ).

For an internal 1-cycle z in Fᵢ, fix exterior representatives a,c as above. Prepending a and appending c give admissible 2-chains az and zc with boundary z. Their difference in U maps to ±[z] in exactly the ith connecting coordinate. But the prism azc is admissible and has boundary zc−az, because the middle terms equal minus the prepend-and-append of ∂z and hence vanish. All connecting generators are therefore killed in D. This proves the claim; it is not a theorem about all tournaments or H₃.

## Direct controls
90 binary rank controls: for k∈{3,4,5} and a=0,…,29, module j (zero-indexed) has size 1+(a(j+1)+j mod 4). When a≡0 mod3 each is a directed path; otherwise set the edge x→y (x≠y in the local zero-based coordinates) when (x<y) XOR ((13 min(x,y)+5 max(x,y)+a) mod3=1). Enumerate all allowed paths through length 3; use the full regular boundary rank r_d and the forbidden-face-only rank j_d. Then β₂=#allowed2−r₂−r₃+j₃; every replay is zero without assuming the theorem.

Input anchors: Ev0CVDU75C3T, Ev0CVBS91KGA. Next manifest index: 143.
