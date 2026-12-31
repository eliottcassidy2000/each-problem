# Transfer 1415 — exact three-color radial polynomials and square motifs

[Actual S235 terminology reconciliation](https://github.com/eliottcassidy2000/math/commit/ca458bd0130dc1b7d832927ae4ca63f7b74a78ae): SC means self-converse here, not strongly connected. New blue is SC–SC, black SC–NS, green NS–NS; red is the converse pairing, not a metagraph edge. Older blue combines new blue and green. Thus an all-old-blue triangle is monochromatic in the new names, not mixed. Black-only triangles remain impossible. Mixed triangles of the combined graph can have two black edges, one of the other color.

Use the proved [generic linear-radius chart](https://github.com/eliottcassidy2000/each-problem/commit/2033c9bc377da397c29252aec675ab0660f8a984): for 1−exp(−Omega(n)) of uniform self-converse classes the combined ball through radius floor((floor(n/64)−1)/2) is the named M-coordinate cube modulo one coordinate involution alpha, where M=binom(n,2), m=floor(n/2) fixed coordinates and d=(M−m)/2 pairs. Its SC vertices are exactly the subsets invariant under alpha. We now count each new color separately rather than conflating same-type edges.

Let B_j,K_j,G_j count simple edges from shell j to shell j+1 in this model. All edges change shell by one. Their generating polynomials (in the whole model, hence exact coefficients inside the guaranteed actual ball) are

B(z)=m(1+z)^(m−1)(1+z²)^d;
K(z)=d(1+z)^(m+1)(1+z²)^(d−1);
G(z)=[M(1+z)^(M−1)−B(z)]/2−K(z).

Interpret a term with zero prefactor as zero, even at m=0 or d=0. Proof: invariant lower subset chooses a fixed sites and b entire pairs; j=a+2b. A blue upward edge adds an unused fixed coordinate. A black upward edge either breaks an empty pair at an invariant lower subset, or rises to an invariant upper subset by filling its unique broken pair. Thus the first type contributes d(1+z)^m(1+z²)^(d−1) (one edge per pair, since alpha merges both possibilities), and the latter z times this polynomial (remove either coordinate of a full pair in the upper vertex). Burnside gives total half of M(1+z)^(M−1)+B(z), because the fixed upward edges are exactly the blue edges.

Justification that Burnside counts simple edges, not a multigraph: if distinct flips x,y at a named lower set D reach the same upper orbit, alpha(D union {x})=D union {y}. If alpha(D)=D then y=alpha(x), and these physical edges themselves belong to a single orbit. Otherwise alpha(D) differs from D in exactly one element on either side. The unique added coordinate must be the missing member of the unique broken pair, yielding x=y, contrary to distinct flips. Hence there is no additional parallel collapse. No loops, because shell size changes by one.

In particular through radius two, a generic SC root belongs to precisely the following distinct unoriented simple 4-cycles, with each color retained:
- binom(m,2) blue-only squares;
- m*d squares with one blue, two black, one green;
- 2*binom(d,2) squares with two black and two green.

There are no others. Lift any 4-cycle at the invariant empty set to four named coordinate flips; its endpoint again empty (singleton orbit). Thus it lifts to a cube square. Two fixed cells give the first type. A fixed cell and a pair cell give one square modulo simultaneous alpha. Distinct pairs supply two relative choices of representatives, so two squares per pair of pairs; flipping both members of one pair instead identifies the two middle vertices, giving a path rather than a square. This prices exactly the relative phase that a simple degree count forgets.

Global relative edge scales also follow from [the class-uniform SC cube+halo theorem](https://github.com/eliottcassidy2000/each-problem/commit/acb0dadf31a47307db7111cda9d09a1692f6b6bd): if S is the number of SC classes, B_total~mS/2, K_total~dS; green has asymptotic full metagraph size. Therefore K_total/B_total~(M−m)/m, which is n−2 at even n and n−1 at odd n, not a constant. The finite S235 table can remain correct while the relative frequencies fall at different polynomial rates. All triangles meeting a good SC root are impossible locally. No unrestricted pure-blue classification is implied.

Independent literal quotient replay for all 36 choices 0<=m,d<=5, including degenerate cases: all 270 radial coefficient triples and all 36 root-square counts agree. Enumerate each subset, canonicalize by min(D,alpha(D)), add every one-bit flip to a simple adjacency set, classify by endpoint invariance, and count common neighbors of each pair of root neighbors excluding the root. This is exact model replay, not a claim of actual tournament validity beyond the guaranteed linear radius.

Three specialized archive connections: [anti-orbit signed rank](https://github.com/eliottcassidy2000/math/commit/b8f04ac7d32fc05a447e1be59068d2e344edc670), [ordinary transition orbit deficit](https://github.com/eliottcassidy2000/math/commit/c1c3e32debda39f7a8d02ef391c898d1a88c54ac), [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431). Compare [marked three-word simple-edge quotient](https://github.com/eliottcassidy2000/each-problem/commit/6c46b89c50f922f89da7a96e9c434f69ce532b8a), where more complicated stabilizers really do create extra parallel collisions. The single involution is special.

