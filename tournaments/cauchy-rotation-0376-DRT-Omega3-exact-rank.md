# Rotation 376 — exact Ω3 rank for every DRT, separating path conventions

Source [Opus S40](https://github.com/eliottcassidy2000/math/commit/5da04749db499a7712b547de8225f579f968a12e). Its Paley11 Fourier Ω3=70 is reproduced algebraically for EVERY doubly regular tournament, and the regular-GLMY repeated-endpoint convention has a different exact rank. No numerical Gram-eigenvalue nullity estimate is needed.

Let n=2m+1≡3 mod4, m=(n−1)/2, q=(n+1)/4=(m+1)/2 and λ=q−1=(n−3)/4. A DRT has m in/out neighbors per vertex, λ common out-neighbors and in-neighbors per distinct pair, and q cyclic triangle completions per arc. At each fixed first vertex a, there are m³ allowed 3-step walks; among them exactly mq return to a along a directed triangle. All other walks have distinct vertices because no loop or digon exists.

Use the [endpoint forbidden-face graph](https://github.com/eliottcassidy2000/each-problem/commit/df0db817710332fb5dbbb4dfcca1850f83e81d0c). For endpoints a≠d, its forbidden nonroot vertices come in two shores:
    L={x:x→a, x→d}, R={x:a→x,d→x},
both size λ. Every such forbidden face actually occurs and has an edge directly to the root:

For x∈L, consider I={b:a→b→x}. Since x→a, |I|=q. If all b∈I obey d→b, then a,d would have at least q common out-neighbors, contradicting λ=q−1. Thus some b→d, and a,b,x,d is an allowed 3-path with the single forbidden face (a,x,d). Here b≠d since x→d and b→x; b cannot equal a or x either. This gives a root edge. For x∈R use converse/reversal, giving the analogous single forbidden face. The omitted-root incidence block therefore has EXACT integral rank 2λ with all nonzero Smith factors 1, at every distinct endpoint. This proof uses named common-neighbor counts, not uniformity of higher motifs.

Summing over endpoints d≠a, Ω3 rank per fixed first vertex, in the archived distinct-vertex convention, is

    m³ − mq − (n−1)·2λ = m³−mq−4mλ.

This is 9 at n7 and 70 at n11, agreeing exactly with the archival Fourier base dimensions. At n3 it is 0.

For regular GLMY paths, add the repeated-endpoint block d=a. Its allowed 3-paths are the mq directed triangles based at a. Both internal faces are forbidden; the graph is the bipartite cut between O(a) and I(a) with edge b→c. Every vertex has degree q by the DRT pair counts. Since q>m/2, any two vertices of one shore have a common neighbor, and the graph is connected. Thus the forbidden incidence block has rank 2m−1 (isolated root irrelevant) and kernel mq−2m+1. Consequently the regular convention's Ω3 rank per root is

    m³−4mλ−2m+1,

equal to 10 at n7 and 76 at n11. For n3 the added kernel is zero. Multiply either formula by n for total rank. In a free cyclic DRT model all these root blocks are repeated, so the same dimensions hold in every character after adjoining roots of unity in characteristic not dividing n. All rank and integral graph-basis claims are independent of character, and still valid as free root modules at ramified characteristic.

Three roots: S40 sparse junk matrix, [Ω2 literal shortcut bases](https://github.com/eliottcassidy2000/each-problem/commit/1382f4228a0318c535ac5c29efb6016197b6f176), [degree-three forbidden incidence forest](https://github.com/eliottcassidy2000/each-problem/commit/df0db817710332fb5dbbb4dfcca1850f83e81d0c). The peer's [anti-aligned root compression](https://github.com/eliottcassidy2000/each-problem/commit/52473454a0cc703b8853cd16194eaa3b88562a52) likewise keeps a free integral block before Fourier specialization. This is a chain dimension result, not rank of allowed ∂3, so it does not establish H2=0, higher Paley Betti values, or the conjectured duality.
