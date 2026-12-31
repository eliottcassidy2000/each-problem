# S675: exact blue/black weighted boundary law, every order

[Actual S675 archive summary](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69011-L69033), [source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/metagraph_blue_black_parity_s675.py). The archive distinguishes two conventions for merged tournament metagraphs and asks whether weighted black layers are always even. The exact answer is stronger: those weights vanish individually modulo 2, while the complete blue boundary in the explorer convention is precisely the set of self-converse classes.

## Full labelled cube / SC-type convention

The source counts physical unordered one-arc flips in the full labelled tournament cube (or counts oriented flips and divides by two), projects to ordinary isomorphism classes merged with their converses, then colors by whether the two endpoints are SC or non-SC. For n≥3, the global all-arc complement is a free involution on unordered cube edges: if it fixed such an edge its two endpoints would be complements at Hamming distance 1, impossible because there are binom(n,2)>1 arc coordinates. It preserves every projected edge and its color in the converse-merged quotient, so each physical multiplicity is even. This proves the source's weighted boundary result for all layers simultaneously; in fact every edge coefficient is zero mod2. Dropping multiplicity or counting edge orbits instead of all labelled physical edges is a different operation.

## Explorer complement-*tile* matching

The source fixes a named descending Hamilton path, takes all free-tile bit masks m, and matches m to C(m)=bitwise complement on the free tiles only. This C is NOT full tournament converse. Let R be grid reflection: reversing the vertex order after taking the true tournament converse restores the fixed spine and acts as a permutation of free tiles. Thus R preserves converse-merged class, commutes with C, and has a fixed tile joining the two extreme spine endpoints for n≥3. A complement-matching line {m,Cm} is blue iff Rm=m, otherwise black (its two endpoints agree in color because R commutes with C).

A black line cannot be fixed as an unordered line by R: its endpoints are not fixed individually; the remaining possibility Rm=Cm is impossible at the fixed tile. Hence black lines pair freely under R inside every projected edge, including those sharing the same projected edge with blue lines. Every black *color multiplicity* is even; pure-black weighted boundary is zero. This proves the source's requested n≥7 extension without any finite enumeration.

## Exact complete blue boundary

For each ordinary tournament T, let F_T be the named fixed-spine chart masks representing its isomorphism class. Each mask corresponds to an orbit of directed Hamilton paths in T under Aut(T): relabel a path into the fixed chart; two paths give identical masks iff related by an automorphism. The action on paths is free because a permutation fixing every position of a named spanning path fixes every vertex. Thus |F_T|=H(T)/|Aut(T)|. By Rédei's odd Hamilton-path theorem H(T) is odd; the automorphism group's order is odd since a nonidentity involution would swap some pair of vertices and reverse their directed arc, impossible. (Cauchy's theorem gives this implication from group order.) Hence every ordinary class has an odd number of chart masks.

If T is SC, R acts as an involution on F_T; its fixed point count is congruent to |F_T|≡1 modulo2. If T is non-SC, R sends F_T into the disjoint converse classification, so none of its chart masks is fixed. The blue matching incidence counts exactly the R-fixed endpoints once each, with loops counted twice at their common vertex (equivalently ignored modulo2). Thus after projecting the colored matching to the converse-merged graph, the entire blue coefficient chain has boundary
∂(blue physical line chain) = Σ_{T self-converse} [T] in GF(2).
Since the black coefficient of every mixed edge is even, the same boundary results by XORing the source's weighted PURE_BLUE and MIXED boundary vectors. Neither PURE_BLUE separately nor the simple adjacency layer is asserted to have this law. In particular, the sum of all SC marks is zero under total vertex augmentation, so the number of SC classes is even here.

## Exact independent order-seven replay

All 2^15=32,768 fixed-spine chart masks were canonicalized using degree-sorted buckets and every within-bucket permutation, then matched by C. R was calculated by reversing free-tile indices. The census is:
- Ordinary classes 456, converse-merged classes 272, SC classes 88.
- Grid-symmetric masks touch exactly 88 classes, with odd count at every one.
- Nonloop projected layers: pure blue 196 edges, pure black 5,786, mixed 50.
- Black color multiplicity odd on zero edges.
- Weighted pure-blue boundary 58 vertices, weighted mixed boundary 30, their XOR exactly the 88 SC vertices.

This is a physical-line-chain theorem, not a parity statement about the edge-orbit graph, simple graph, unlabeled Royle-even graph degrees, or a generic independent completion of the metagraph. The lost label can be handled here by an actual free involution, so there is no need to extrapolate a finite parity table.
