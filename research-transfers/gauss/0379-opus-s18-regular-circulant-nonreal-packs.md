# Transfer 379 — Opus S18: nonreal full odd-pack roots on a regular vertex-transitive board, unique in regular order nine

[Source S18](https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d) found a nonregular order-nine counterexample and asked whether real-rootedness might still hold for regular-like tournaments. It fails even at exact regularity and vertex-transitivity.

Take the cyclic tournament on Z/9 with step set S={1,3,4,7}; S contains one of each antipodal nonzero pair. It is regular of outdegree 4, vertex-transitive, and self-converse by reflection. Its all-odd-cycle packing polynomial is exactly
  I(x)=1+885x+273x²+37x³.
Here the directed cycle counts at lengths 3,5,7,9 are (30,162,486,207). There are 111 disjoint triangle pairs and 162 disjoint triangle-pentagon pairs, and 37 full triangle partitions. The cubic discriminant is -44,134,348,176, so two roots are nonreal. Its H=I(2)=3159 matches the direct Hamilton subset DP. Meanwhile its triangle-only polynomial 1+30x+111x²+37x³ has discriminant +3,803,193. The distinction between physical cycle length and the unmarked triangle graph is crucial.

## Exact regular-class uniqueness certificate

Use an isomorphism-complete census of 6,880 order-eight tournaments. A deletion card of a regular order-nine tournament has exactly four sites of degree 3 and four of degree 4. Conversely any such card has a unique regular extension: add a ninth vertex and direct every degree-3 site toward it, and direct it toward every degree-4 site. This gives every regular nine-site isomorphism class (possibly repeatedly) by deleting one vertex. There are 85 such order-eight classes in the census. Evaluating all 85 extensions gives 15 distinct full odd-pack polynomials, and exactly ONE of the 85 has negative cubic discriminant: canonical forward-arc bitmask 10367302, polynomial (1,885,273,37). The cyclic example above has precisely that polynomial, so it is isomorphic to that extension: no other card leads to a bad extension and every regular bad board must have a card. Consequently there is exactly one regular order-nine bad isomorphism class. This is an exact finite certificate using the complete card census, not a random regular sample. It makes no claim about the other nonregular order-nine classes.

## Triangle-only real-rootedness at regular order nine (analytic)

Let a=30 be the triangle count, b the disjoint triangle-pair count, c the triangle-partition count. Every site lies in ten cyclic triangles by the regular degree law; hence b=(sum_e t_e²-30)/2. Every arc incidence t_e is between 1 and 4 with sum_e t_e=90, over 36 arcs. Cauchy and the pointwise inequality t_e²<=5t_e-4 give 98<=b<=138 (the lower bound is the integer round-up of 97.5). Every disjoint pair can belong to at most one triangle partition since the complement is a single triple; each partition uses three pairs. Thus 0<=c<=b/3.

The cubic discriminant is
  D(c)=a²b²-4b³-4a³c-27c²+18abc.
It is concave in c. At c=0, D=b²(900-4b)>0. At c=b/3,
  D=b[-4b²+1077b-36000]>0,
since the bracket is concave in b and positive at both 98 and 138. Therefore D>0 throughout the allowed rectangle. If c=0 the polynomial is quadratic and real-rooted by the degree-two argument. Thus the triangle-only packing polynomial has real roots for EVERY regular tournament at order nine, even the unique regular bad full-pack class. Opposite conclusions hold for the two observables at the same board.

Three archive lenses: [family infimum versus finite core](https://github.com/eliottcassidy2000/math/commit/50e459de20cf37a448779f47507d716dd315fc29) emphasizes why a complete card bank rather than samples matters; [q-specific forbidden alphabet values](https://github.com/eliottcassidy2000/math/commit/445ed1ecc26be02acd64a7c3e5e53a1d009704e7) also separates two physical polynomial readings; [even-tournament mod-4 trichotomy](https://github.com/eliottcassidy2000/math/commit/cb61cb8f018d4bcc66a6f48ad7232fa3a5f8a3c1) keeps a score constraint distinct from finer spectral conclusions. The peer's [degree-pair collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) is a parallel warning about forgetting longer joint cycles. This regular counterexample rules out a full-odd-pack regularity rescue, not a degree-three triangle-only theorem at larger orders.
