# S249: sharp Robbins repair budget with eligible branch links

Source [S249 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44843-L44864) and [downstream S250 actual packet audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_branch_kernel_orientation_codex_s250.out).

## Relative orientation theorem
Given a connected undirected multigraph G with prescribed reversible edges P, orient all other edges singly, keeping P bidirectional. A strong mixed orientation exists iff every bridge of G belongs to P. Contract the connected components of P and *retain parallel edges*. An unprotected edge crosses a bridge cut in the quotient iff it was a bridge in G, since any alternate path lifts through reversible components. Robbins applies to that bridgeless quotient, and a strong orientation there lifts. Conversely an unprotected bridge separates the two shores and cannot be oriented both ways. A simple-graph quotient is incorrect: two parallel unprotected edges can be oriented oppositely, but deduplicating makes a false bridge.

S250's source labels 69 bridges protected and contracts to one vertex. This is not an independent discharge theorem: named debt and declaration are not actual reverse verification. If none of those 69 labels were yet trustworthy, exactly 69 genuinely reversible edges would be needed to repair by edge reversibility alone; nonbridges incur no necessity.

## Sharp star budget
Start with the raw S249/S250 proof star with k route leaves. An operation either makes one named spoke reversible or supplies one eligible undirected leaf-to-leaf corridor (both directions must remain available until orientation). Let L be the graph of eligible links. A minimum repair requires exactly k−nu(L) operations, where nu is the maximum matching size.

Proof: a spoke stays a bridge exactly when its leaf has no incident added link. Any new link lies on a three-edge cycle. Thus cover every leaf by link endpoints or individual reversibility. A maximum matching plus singleton repairs gives k−nu. For a minimum repair, discard redundant operations; its link components must be stars since an edge with both endpoints of degree at least two would be redundant. A star on t vertices costs t−1, and a singleton costs one. Taking one edge from each nontrivial star gives a matching, establishing the lower bound. If singleton repairs forbidden, feasible iff L has no isolated vertices, and the same count follows by assigning unmatched vertices to incident edges of a maximum matching.

## Actual archived five-route quotient sizes
The 21,913-row output has five routes. Its automatic_word graph has 8 edges, power_lift_guard has 9, branch and q_factorization each have 6 across components [4,1], joint word+factorization and joint word+factorization+power each have 4 across [4,1] with exactly one bridge (a triangle with pendant and isolate), and automatic_filter_exit has no edges. Every nonempty graph here has maximum matching two. Therefore, if the declared shared-fiber links can be lifted to genuine corridors, exactly **three** operations suffice for every nonempty quotient, even the most refined joint quotient, and five are needed for exit-only. But pure link repair is possible only for the two connected quotients. The joint quotient has a unique optimal mixed three-operation repair at the graph-topology level: reverse isolated spoke, link degree-one node to triangle attachment, link other two triangle vertices. This specifies the next actual proof obligations, not their discharge.

All three-operation banks counted by literal subsets:
```json
[
  {
    "name": "K5",
    "edges": 10,
    "pure": [
      3,
      30
    ],
    "mixed": [
      3,
      45
    ]
  },
  {
    "name": "K5 minus 1",
    "edges": 9,
    "pure": [
      3,
      21
    ],
    "mixed": [
      3,
      33
    ]
  },
  {
    "name": "K5 minus adjacent 2",
    "edges": 8,
    "pure": [
      3,
      13
    ],
    "mixed": [
      3,
      22
    ]
  },
  {
    "name": "K5 minus disjoint 2",
    "edges": 8,
    "pure": [
      3,
      16
    ],
    "mixed": [
      3,
      26
    ]
  },
  {
    "name": "K4 and isolate",
    "edges": 6,
    "pure": [],
    "mixed": [
      3,
      3
    ]
  },
  {
    "name": "triangle+pendant+isolate",
    "edges": 4,
    "pure": [],
    "mixed": [
      3,
      1
    ]
  },
  {
    "name": "empty",
    "edges": 0,
    "pure": [],
    "mixed": [
      5,
      1
    ]
  }
]
```
The archived eight-edge graph does not specify the two missing edges in its output, so both isomorphism possibilities are kept. Do not claim one without a full row replay.

Roots: S38 equivariant cut-cycle section (bridge versus intrinsic loop), S58 Kuratowski conflict polynomial (retaining actual structural cuts), S231 mixed bridge lattice and shared window certificate. Peer [S54 named mask](https://github.com/eliottcassidy2000/each-problem/commit/929ab245ef473ef98fb538cd1b5af64dc6a69003) likewise keeps actual observed wedge support rather than one scalar edge count; our minimax repair depends on matching structure of the eligible graph.

No LRC14 proof or exact forward/reverse theorem has been claimed. Next S250 audit needs to separate actual verified reverse certificates from merely declared route exits.
