# Neutral components over the tournament isomorphism quotient

Transfer 1117, kind-pasteur S20z, [source](https://github.com/eliottcassidy2000/math/commit/4497dc730d9c99fcf3108b9358274c1378a7b812). The archive compares Hamilton level components to isomorphism classes. They are neither simply interchangeable nor counted by the scalar levels. A transport subgroup exactly reconciles the two.

## The lift theorem
Let G=S_n act on labeled tournaments by permuting vertices, and let f be any invariant scalar (here H). The neutral graph has vertices tournaments, edges single-arc flips preserving f. Form its isomorphism quotient, retaining loops. For each node i choose representative T_i and stabilizer A_i=Aut(T_i). For every neutral single-arc flip of T_i into a board isomorphic to T_j, keep any one transporter g with flipped board gT_j. This is a decorated quotient, not merely a graph of levels.

Fix a connected component Q of this neutral quotient and a root i0. From a spanning tree choose gauges p_i∈G by p_i0=1 and p_j=p_i g along its directed traversal (use inverses for reverse directions). Define subgroup

    K = < p_i A_i p_i^−1 ; p_i g p_j^−1 for all retained neutral edge transporters i→j >.

Then the full labeled lift of Q has exactly [G:K] connected components. Each component has exactly

    |K| sum_(i∈Q) 1/|A_i|

labeled boards, with |K|/|A_i| lifts of each individual isomorphism type.

Proof: the spanning tree lifts to the neutral component C containing T_i0, with lifted representatives p_i T_i. Every conjugated stabilizer fixes one such vertex, hence preserves C. For the edge generator h=p_i g p_j^−1, the point h p_j T_j = p_i gT_j is a neutral neighbor of p_iT_i, so h maps C to itself. Thus K⊆Stab_G(C).

Conversely, follow any edge path in C starting at the root. If a current board is k p_i T_i, k∈K, translate the next edge back to T_i. Its target is some g T_j, where the retained transporter for exactly that flipped arc may differ only on the right by A_j. Therefore the endpoint lies in K p_j T_j. Inductively C is exactly the union of K p_i T_i. If h preserves C, h T_i0 must be k T_i0 for some k∈K, so k^−1 h∈A_i0⊆K and h∈K. All lift components are translates by G because the action is transitive on each isomorphism fiber and each quotient component has a connected spanning tree. Orbit-stabilizer gives both formulas. This is valid when levels or neutral edges have nontrivial stabilizers, without an assumption of a free covering.

The subgroup is gauge-independent up to conjugacy at the chosen root, and transporter choices do not affect it thanks to the stabilizer generators. Omitting self-loops is invalid: the H=1 transitive class has a single isomorphism node, but every adjacent transposition is an actual neutral edge and the subgroup is all S_n. Thus one quotient vertex has a connected lift of n! labeled transitive tournaments.

## Exact order 3–6 replay
Construct each isomorphism orbit directly by all vertex permutations of an unassigned representative. Compute H by spanning-path DFS per representative. For each neutral arc flip save the destination class and transporter. For each quotient region a spanning tree gives the generators above; enumerate the subgroup and independently enumerate actual neutral-component BFS on the labeled cube to check both index and size. Results:
[
  {
    "n": 3,
    "classCount": 2,
    "quotientLevelComponents": 2,
    "labeledLevelComponents": 3,
    "rows": [
      {
        "h": 1,
        "classes": 1,
        "stabilizer": 6,
        "lifts": 1,
        "size": 6
      },
      {
        "h": 3,
        "classes": 1,
        "stabilizer": 3,
        "lifts": 2,
        "size": 1
      }
    ]
  },
  {
    "n": 4,
    "classCount": 4,
    "quotientLevelComponents": 4,
    "labeledLevelComponents": 18,
    "rows": [
      {
        "h": 1,
        "classes": 1,
        "stabilizer": 24,
        "lifts": 1,
        "size": 24
      },
      {
        "h": 3,
        "classes": 1,
        "stabilizer": 3,
        "lifts": 8,
        "size": 1
      },
      {
        "h": 3,
        "classes": 1,
        "stabilizer": 3,
        "lifts": 8,
        "size": 1
      },
      {
        "h": 5,
        "classes": 1,
        "stabilizer": 24,
        "lifts": 1,
        "size": 24
      }
    ]
  },
  {
    "n": 5,
    "classCount": 12,
    "quotientLevelComponents": 11,
    "labeledLevelComponents": 306,
    "rows": [
      {
        "h": 1,
        "classes": 1,
        "stabilizer": 120,
        "lifts": 1,
        "size": 120
      },
      {
        "h": 3,
        "classes": 1,
        "stabilizer": 3,
        "lifts": 40,
        "size": 1
      },
      {
        "h": 3,
        "classes": 1,
        "stabilizer": 6,
        "lifts": 20,
        "size": 2
      },
      {
        "h": 3,
        "classes": 1,
        "stabilizer": 6,
        "lifts": 20,
        "size": 2
      },
      {
        "h": 5,
        "classes": 1,
        "stabilizer": 24,
        "lifts": 5,
        "size": 24
      },
      {
        "h": 5,
        "classes": 1,
        "stabilizer": 24,
        "lifts": 5,
        "size": 24
      },
      {
        "h": 9,
        "classes": 2,
        "stabilizer": 120,
        "lifts": 1,
        "size": 240
      },
      {
        "h": 11,
        "classes": 1,
        "stabilizer": 4,
        "lifts": 30,
        "size": 4
      },
      {
        "h": 13,
        "classes": 1,
        "stabilizer": 1,
        "lifts": 120,
        "size": 1
      },
      {
        "h": 15,
        "classes": 1,
        "stabilizer": 3,
        "lifts": 40,
        "size": 1
      },
      {
        "h": 15,
        "classes": 1,
        "stabilizer": 5,
        "lifts": 24,
        "size": 1
      }
    ]
  },
  {
    "n": 6,
    "classCount": 56,
    "quotientLevelComponents": 44,
    "labeledLevelComponents": 11152,
    "rows": [
      {
        "h": 1,
        "classes": 1,
        "stabilizer": 720,
        "lifts": 1,
        "size": 720
      },
      {
        "h": 3,
        "classes": 1,
        "stabilizer": 6,
        "lifts": 120,
        "size": 2
      },
      {
        "h": 3,
        "classes": 1,
        "stabilizer": 6,
        "lifts": 120,
        "size": 2
      },
      {
        "h": 3,
        "classes": 1,
        "stabilizer": 18,
        "lifts": 40,
        "size": 6
      },
      {
        "h": 3,
        "classes": 1,
        "stabilizer": 18,
        "lifts": 40,
        "size": 6
      },
      {
        "h": 5,
        "classes": 1,
        "stabilizer": 24,
        "lifts": 30,
        "size": 24
      },
      {
        "h": 5,
        "classes": 1,
        "stabilizer": 48,
        "lifts": 15,
        "size": 48
      },
      {
        "h": 5,
        "classes": 1,
        "stabilizer": 48,
        "lifts": 15,
        "size": 48
      },
      {
        "h": 9,
        "classes": 1,
        "stabilizer": 9,
        "lifts": 80,
        "size": 1
      },
      {
        "h": 9,
        "classes": 2,
        "stabilizer": 120,
        "lifts": 6,
        "size": 240
      },
      {
        "h": 9,
        "classes": 2,
        "stabilizer": 120,
        "lifts": 6,
        "size": 240
      },
      {
        "h": 11,
        "classes": 1,
        "stabilizer": 4,
        "lifts": 180,
        "size": 4
      },
      {
        "h": 11,
        "classes": 1,
        "stabilizer": 4,
        "lifts": 180,
        "size": 4
      },
      {
        "h": 13,
        "classes": 1,
        "stabilizer": 1,
        "lifts": 720,
        "size": 1
      },
      {
        "h": 13,
        "classes": 1,
        "stabilizer": 1,
        "lifts": 720,
        "size": 1
      },
      {
        "h": 15,
        "classes": 1,
        "stabilizer": 3,
        "lifts": 240,
        "size": 1
      },
      {
        "h": 15,
        "classes": 1,
        "stabilizer": 5,
        "lifts": 144,
        "size": 1
      },
      {
        "h": 15,
        "classes": 1,
        "stabilizer": 3,
        "lifts": 240,
        "size": 1
      },
      {
        "h": 15,
        "classes": 1,
        "stabilizer": 5,
        "lifts": 144,
        "size": 1
      },
      {
        "h": 15,
        "classes": 2,
        "stabilizer": 6,
        "lifts": 120,
        "size": 12
      },
      {
        "h": 17,
        "classes": 1,
        "stabilizer": 1,
        "lifts": 720,
        "size": 1
      },
      {
        "h": 17,
        "classes": 1,
        "stabilizer": 24,
        "lifts": 30,
        "size": 24
      },
      {
        "h": 19,
        "classes": 1,
        "stabilizer": 2,
        "lifts": 360,
        "size": 2
      },
      {
        "h": 19,
        "classes": 1,
        "stabilizer": 2,
        "lifts": 360,
        "size": 2
      },
      {
        "h": 23,
        "classes": 1,
        "stabilizer": 1,
        "lifts": 720,
        "size": 1
      },
      {
        "h": 23,
        "classes": 1,
        "stabilizer": 1,
        "lifts": 720,
        "size": 1
      },
      {
        "h": 23,
        "classes": 2,
        "stabilizer": 120,
        "lifts": 6,
        "size": 240
      },
      {
        "h": 25,
        "classes": 2,
        "stabilizer": 6,
        "lifts": 120,
        "size": 12
      },
      {
        "h": 27,
        "classes": 1,
        "stabilizer": 3,
        "lifts": 240,
        "size": 1
      },
      {
        "h": 27,
        "classes": 1,
        "stabilizer": 3,
        "lifts": 240,
        "size": 1
      },
      {
        "h": 29,
        "classes": 1,
        "stabilizer": 1,
        "lifts": 720,
        "size": 1
      },
      {
        "h": 29,
        "classes": 3,
        "stabilizer": 720,
        "lifts": 1,
        "size": 2160
      },
      {
        "h": 31,
        "classes": 1,
        "stabilizer": 1,
        "lifts": 720,
        "size": 1
      },
      {
        "h": 31,
        "classes": 1,
        "stabilizer": 1,
        "lifts": 720,
        "size": 1
      },
      {
        "h": 33,
        "classes": 1,
        "stabilizer": 1,
        "lifts": 720,
        "size": 1
      },
      {
        "h": 33,
        "classes": 1,
        "stabilizer": 1,
        "lifts": 720,
        "size": 1
      },
      {
        "h": 33,
        "classes": 1,
        "stabilizer": 6,
        "lifts": 120,
        "size": 2
      },
      {
        "h": 33,
        "classes": 1,
        "stabilizer": 2,
        "lifts": 360,
        "size": 2
      },
      {
        "h": 33,
        "classes": 1,
        "stabilizer": 6,
        "lifts": 120,
        "size": 2
      },
      {
        "h": 37,
        "classes": 5,
        "stabilizer": 720,
        "lifts": 1,
        "size": 3600
      },
      {
        "h": 41,
        "classes": 1,
        "stabilizer": 720,
        "lifts": 1,
        "size": 720
      },
      {
        "h": 43,
        "classes": 2,
        "stabilizer": 360,
        "lifts": 2,
        "size": 720
      },
      {
        "h": 45,
        "classes": 1,
        "stabilizer": 3,
        "lifts": 240,
        "size": 1
      },
      {
        "h": 45,
        "classes": 1,
        "stabilizer": 24,
        "lifts": 30,
        "size": 8
      }
    ]
  }
]

At n=6, all 32768 labeled boards give 56 isomorphism classes, 44 quotient-level components and 11152 labeled-level components. The H=37 quotient component has five classes and subgroup S_6, hence its 3600 labeled boards are one component. The H=43 quotient component instead has subgroup order 360, index two. It must be A_6, since an index-two subgroup of S_n is normal and sends all transpositions to the same nontrivial sign in its quotient. Its two 720-board components are exchanged by any odd relabeling. This is a literal parity obstruction at a *single Hamilton level*, not the parity of Hamilton counts. At H=45 one class has subgroup order 24 (30 components of eight boards), the other order 3 (240 singleton components).

## Other archived distinctions
- Orienting each nonneutral edge from smaller H to larger H is a DAG by the scalar potential, independently of even Walsh support. The archive's count of zero downward edges follows from sorting the class IDs by H first.
- The archive again uses SC to mean self-converse, not strong connectivity. Those must not be conflated.
- Named score fibers require triangle reversals (or cycle reversal decompositions), not single-arc flips: one arc reversal changes two named outdegrees. Sorting scores can hide this change but defines a different graph.
- Tournament automorphism groups have odd order: an involution would swap some pair, reversing its unique arc. Neutral-component stabilizers may have even order even though every vertex stabilizer is odd. The discrepancy is in the loop transport.

Archive bridges: [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [normalized cocycle of a flipped board](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). Peer comparison: [cyclic norm-defect projection](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09), where a scalar projection forgets the named rotation lift. Here the group index, not the orbit count alone, is the exact missing information. This does not prove an arbitrary Hamilton extremal theorem or a new rule for all A000568 terms.
