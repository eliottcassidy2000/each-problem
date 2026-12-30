# All-order nontransitive wall square and exact first-shell source criterion (Oracle S519)

Source [S519](https://github.com/eliottcassidy2000/math/commit/65c7dd1052f8e429ff66a61b185c63e3bc81243d). The archive computed failure of feedback-vertex-set reasoning at orders 6,7 and notes that arithmetic wall schedules, not abstract graph walks, are the problem. Its claim that some finite runner systems never bunch into a semicircle is false: every finite speed bank does so for sufficiently small positive time. Coarse transitive reachability is automatic and strictly weaker than an observer-source hit.

## A physical square at EVERY m≥6, excluding transitive

Use the [binary antipodal wall quotient](https://github.com/eliottcassidy2000/proven-conjectures/commit/a921dc3716d3ed565d21c9e3b643da74d86276d1). In the marked half-word chart take a=010…0 of length m. The internal swap at slots 1,2 and the seam flip at slots m−1,0 are both legal and disjoint. They commute, yielding an actual square of geometric wall moves, with four point-run necklaces (in cyclic order, up to rotations)
 a : (1,1,m−2);
 b : (1,2,m−3);
 c : (2,1,m−3);
 d : (1,1,1,1,m−4).
These are read by expanding each half-word by its complementary half and counting cyclic P runs. For m≥6 all four are distinct: first and last have different run structures, and b,c are the two opposite chiral orders on three distinct lengths 1,2,m−3; no cyclic rotation identifies them. All have at least three runs, so none is transitive. Thus the genuine *simple geometric wall quotient* minus its transitive leaf contains a four-cycle at every m≥6, not merely the two tested orders. At m=5 the same construction collapses b,c, explaining the small boundary. The square does not claim one fixed speed clock realizes it.

The multigraph quotient has exact cycle-space dimension 2^(m−3)−B(m)+1, with B the [odd-necklace count](https://github.com/eliottcassidy2000/proven-conjectures/commit/714b00a1e2d93c3c5cdf112d2f6d3042f0304d2e). Deleting the transitive leaf leaves this dimension unchanged. In particular the extra parallel/loop edges already produce cycles even where the simple graph is a tree. A feedback vertex set never forces arbitrary closed walks to visit it because an edge may be traversed back and forth.

## Actual clocks: the first transitive chamber is completely explicit

For distinct nonnegative integer speeds 0=v_0<v_1<…<v_(n−1)=D, take t>0. Until t=1/(2D), the positions are distinct and all fit in one arc of length<1/2. The half-turn tournament is transitive. Exactly at t=1/(2D) only the extreme pair is antipodal (all other pair distances are strictly less than D). Immediately after this wall and before the next event, all former pair directions except that one persist; reversing the extreme arc creates a directed triangle with any interior speed. Thus the first open transitive chamber ends sharply at 1/(2D) for n≥3.

Throughout the closed interval [0,1/(2D)], every runner phase lies in [0,1/2], so its distance to the integers is simply v_i t. The exact hybrid observer-source condition in this initial chamber is
  t≥1/(n v_1).
Hence an open early source exists iff 2D<n v_1, and a (possibly boundary-only) source in the closed initial chamber iff 2D≤n v_1. When this fails, the transitive target still occurs, but cannot certify loneliness in that chamber. This exhibits why identifying the transitive bottom with the marked source target is not a valid proof. At rational t=a/q with gcd(a,q)=1 and q≤n, the exact source criterion is that no speed is divisible by q; for q>n the actual unit magnitudes matter. The [one-hole cofactor obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/b3c432b5adccc0ef3ec326771811debd86937449) shows no fixed universal cofactor bank suffices.

Three archive lenses: [named orbit cover](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [exact first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). This is an exact all-order obstruction to an unmarked graph approach, not a proof of unrestricted n=14 LRC.
