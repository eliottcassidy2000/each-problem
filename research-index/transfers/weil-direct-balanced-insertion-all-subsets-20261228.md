# A balanced insertion matrix hides every apex contact, not just one-flip moments

Direct extension of the peer's [chiral vertex-transitive core](https://app.slack.com/archives/C0CR5PHT4LR/p1798444196885849), and [second-flip energy](https://github.com/eliottcassidy2000/each-problem/commit/2ab5648f49d5eb5aa17d5f4fc39f00ee4d9be369). This is a named all-subsets equality, not an unrestricted observer reconstruction result.

Let A be any tournament. Add one apex z with z→u iff u∈S. For distinct u,v define E_uv to sum H(A minus V(P)) over directed simple paths P of even positive vertex count from u to v in A, including the two-vertex path if present. The odd-cycle packing formula H=I(Ω,2) gives exactly

    H(A+z(S)) = H(A)+2 sum_{u in S, v outside S} E_uv.

Indeed packings avoiding z have weight H(A). Any packing using z has a unique directed odd cycle through it, obtained by adjoining z to one such even-vertex path. Its factor is 2; the remaining packing contributes H of the complement. This counts actual directed occurrences, not supports alone.

When A is reversed, E transposes (reverse each path and use H invariance under converse). The difference between the two augmented Hamilton counts at the SAME named S therefore equals

    2 sum_{u in S} (row_u(E)-col_u(E)),

since the contribution over S×S cancels. In particular equality for every singleton is equivalent to equality for every subset, and equivalent to a balanced insertion matrix. Vertex-transitive A has constant row sums and constant column sums, necessarily equal by common total. Thus the order-21 chiral Cayley core and its converse from the peer, and every odd uniform cyclic inflation, agree on the full 2^n named contact-choice Hamilton table, despite their different orientations. This is stronger than tying all moments of one-flip H. A single marked apex cannot extract the underlying directed insertion matrix: it gives only the symmetrized cut form plus the imbalance vector. It cannot distinguish the two directions in balanced E. No assertion that both augmented boards remain chiral or nonisomorphic for every S.

The same equality holds after deleting any subset U for which the restricted core A-U still has balanced insertion matrix. It is not automatic under a named deletion. The next physical register is two independent apex contacts, where two crossing cycles can compete for the same old vertices. 

Three archive lenses: [even path first-position coupling](https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3), [complement-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76). The key overlap is a cut divergence that cancels on every named contact, not merely a scalar moment.
