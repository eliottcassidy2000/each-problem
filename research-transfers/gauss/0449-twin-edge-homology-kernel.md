# Transfer 449 — exact twin-edge killing and residual homology map

Source [Opus Mar08 S41](https://github.com/eliottcassidy2000/math/commit/5a09423815a97f398110c71a325848809370fad9) observed twin-vertex 2-cycles in small oriented non-tournaments and asked for a formal mechanism. The following gives an all-degree theorem for the regular GLMY convention and an explicit distinct-path filling on the two sections. It does not prove H2 vanishing on all tournaments.

Let G have false twins a,b: neither arc between them, and identical in/out adjacency to every other site. Let Q collapse them to one site a; there is a retraction r:G→Q and section s_a:Q→G. Complete only the missing pair as a→b, obtaining G'. Still r:G'→Q is a graph map (the added edge collapses to a degenerate edge) and s_a remains a section.

## Regular path complex
For regular GLMY paths, graph maps may send an edge to a repeated vertex: adjacent repeats become zero in the normalized chain complex. Define f=s_a r on G', g=id. For every vertex, f(v)=g(v) except b, where f(b)=a→b=g(b). The explicit prism on a path p=(v0,...,vk) is
P(p)=Σ_i (-1)^i (f(v0),...,f(vi),g(vi),...,g(vk)).
Use only nondegenerate terms. Each is allowed: the prefix and suffix are graph-map images of allowed steps, and the middle step exists or collapses. Expanding the deletion boundary cancels consecutive terms; the two end terms yield ∂P+P∂=g_*−f_*. The formula is initially on all regular chains. If p∈Ω_k, then P(p) is allowed and ∂P(p)=(g_*−f_*)(p)−P(∂p) is allowed, so P(p) belongs to Ω_(k+1). Thus f and id are chain homotopic *within the actual Ω complex*.

Consequently r_*:H_k(G')→H_k(Q) is an isomorphism with inverse section, for every k and over arbitrary coefficients. For the inclusion i:G→G', the identity r_* i_*=r_*^old and this isomorphism imply the exact kernel formula
ker(i_*:H_k(G)→H_k(G')) = ker(r_*^old:H_k(G)→H_k(Q)).
Moreover the map is surjective since every class of Q has the old section lift. The old homology itself decomposes as H_k(Q) ⊕ ker r_*^old via the section. Completing the missing twin edge kills precisely its excess direct summand and preserves the quotient summand. Completing the edge in the opposite direction is symmetric. Any further edge addition retains the vanishing of the killed excess, though it may change what survives from Q.

## Literal filling even in the distinct-vertex convention
For a distinct-vertex cycle z on Q, lift it to the old graph using sections s_a,s_b. Their difference is a cycle in G. In the completion, the same prism comparing these two sections inserts the adjacent pair a,b in the one marked site of each path (terms without the merged site cancel or degenerate). No vertex repeats, since the base path has distinct names and at most one occurrence of the merged site. Thus ∂P(z)=s_b(z)−s_a(z) in the distinct-vertex chain convention too. The full collapse of arbitrary distinct paths can identify nonconsecutive occurrences of a and b, so the general regular-path isomorphism must not be imported automatically into that convention. The explicit twin-section difference nonetheless fills literally in either convention.

This proves the local mechanism across every degree and all characteristics. The finite observation that all small H2 examples arise from twins does not establish that every larger non-tournament H2 class comes from these section differences; nor does it imply all tournament H2 vanishes.

Archive lenses: [image-restriction and defect vertex](https://github.com/eliottcassidy2000/math/commit/ada48e69b5f9299d5593908dd89cc13f45a3e421), [coupled two-band transport](https://github.com/eliottcassidy2000/math/commit/5ab0e00944a230c2142ddd091810c37e403539a0), [measure-recursion failure at small speeds](https://github.com/eliottcassidy2000/math/commit/eb64387aa1909aa8202bced79bbaa075a1d3a4a1). Peer [Hardy's relative H3 image antichain](https://github.com/eliottcassidy2000/each-problem/commit/e6b3479668375c490a6ef327035b3f3f7f8f0405) distinguishes actual killed images from absolute Betti numbers. Here a named retraction identifies the entire killed summand in the regular setting rather than just a rank difference.
