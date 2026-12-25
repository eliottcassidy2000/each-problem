# Transfer 834 — the 32-dimensional two-term annihilation graph has three base geometries

Historical source: opus S90ef (8dfbb98c1be94c15611ab31f3b7b6c71d91a6fb7), a metadata-only checkpoint highlighting 31=2^5−1 and phi(phi(31))=8. The prime label does not determine multiplication. We extend the literal signed annihilation graph from transfer 833 one Cayley–Dickson doubling instead.

Use exactly the basis/sign convention and rectangle test of transfer 833. At dimension 32 there are 31 nonzero XOR channels, each with 15 unsigned supports (30 signed axes); the nine channels 1..8 and 16 have no edges. The other 22 channels have three precise base geometries:

- delta=9..15 (seven channels): active base K_(4,4,4), with 12 vertices of degree 8 and 3 isolates. Its 64 triangles all have negative sign product; the edge signing switches to all-negative. Signed lift is a connected bipartite double cover on 24 active axes.
- delta=17..24 (eight channels): active base K_(2,2,2,2,2,2,2), the cocktail-party graph on 14 sites, with one isolate. At delta=24 all 280 triangles have negative product and the signing switches to all-negative. But at delta=17..23 only 136 of the 280 triangles are negative: the signed graph is not switching-equivalent to all-negative. Its double cover contains exactly 288 triangles (each positive base triangle lifts to two triangles, each negative to one 6-cycle). This is the first new triangular holonomy in the two-term graph, since the sedenion graph is bipartite.
- delta=25..31 (seven channels): active base is the join of an independent pair with three disjoint 4-cycles, of order 14, with one isolate. Both hubs have degree 12, the other twelve sites degree 4. All 24 triangles have negative product, and the signing switches to all-negative; the signed lift is bipartite.

These are finite exact classifications at D=32; not a claimed universal equation for D=64 or higher. In particular the second class's underlying graph alone loses the seven exceptional signed channels.

## Exact signed spectra

Let A be the unsigned adjacency and B the signed adjacency of an active base. The lifted adjacency is conjugate over the reals to diag(A,B): decompose functions into even and odd parts under sign-sheet exchange. This yields the following complete signed spectra, where exponents denote multiplicities:

- delta=9..15: B has −8,4²,0⁹ (A is the negative spectrum).
- delta=17..23: B has −6²,−2²,4,6²,0⁷; A has 12,−2⁶,0⁷.
- delta=24: B has −12,2⁶,0⁷.
- delta=25..31: B has −6,−2²,2³,4,0⁷.

Thus all seven anomalous channels still have integral spectrum, but not the same spectrum as the all-negative signing of the identical 14-site graph. Isolates add zero eigenvalues in both lifts. Triangle traces agree: tr(B³) is six times the signed triangle total, e.g. at delta=17 the spectrum gives tr(B³)=48=6(144−136).

## Certificate and replay

For each delta=1..31 enumerate the 15 unsigned supports (i,i xor delta) with 0<i<i xor delta<32. For each distinct pair (i,j),(k,l) put a signed link gamma=−s(i,k)s(j,l) iff the four-sign rectangle product is +1, using transfer 833's recursion. This gives only 31·105 unordered-pair tests. Remove isolates, check complements for K_(4,4,4) or K_(2, repeated 7), or check the two degree-12 hubs and connected degree-two cycles on the remaining vertices. Sum triangle sign products over the unordered triples. A depth-first signed switching test assigns vertex labels g_i=±1 with g_j=−gamma_ij g_i; a conflict is exactly failure of the all-negative gauge. This succeeded on 9..15,24,25..31 and failed on 17..23.

The signed characteristic polynomial is computed exactly from traces of B^k via c_0=1,c_k=−sum_(i=1)^k c_(k−i)tr(B^i)/k; its nonzero part at each anomalous delta is
x^7−84x^5−16x^4+2160x³+1152x²−15552x−20736
=(x+6)^2(x+2)^2(x−4)(x−6)^2.
The other rows have nonzero roots as stated; this was replayed independently for every channel. All arithmetic is integral. The graph census also recovers 588 active signed axes and 5040 ordered annihilations from the degrees, in agreement with transfer 833.

Three archive lenses: named coordinate sheets (24edd910d9614fe3faa1244a5b0b8f863f210e85f6e5514964937c58), binary cut/cycle charts (tournaments-and-even-graphs.md at 484e61c81f70e3a2a9fbfed08d68f6807c394ff5), and cuboctahedral graph isomorphism (2b3bb28c1f3f2c85df6e6f70fc8564c6675082c5). The peer order-21 Frobenius census (72ec6da9b483b4897e34e6108d96688ff1083090 in each-problem) is a separate example in which a named-group representation splits differently from the graph representation. Here the precise separator is signed triangular holonomy. No theorem about prime 31, Bott periodicity, or global division-algebra classification is inferred.
