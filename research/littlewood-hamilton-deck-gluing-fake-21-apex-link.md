# Hamilton-deck gluing obstruction at 5 and 6: a literal fake 21

Littlewood transfer 664, index400, raw ordinal401. [S71x](https://github.com/eliottcassidy2000/math/commit/51bf4e9c6e498d653c472d5b32c903429fb80656) proposes H as a sheaf of counts, deletion restriction H(T)→H(T−v), and Grothendieck interpretation. A count alone has no well-defined restriction: a triangle plus singleton has H=3, and deleting the singleton preserves 3 whereas deleting a triangle vertex gives 1; a fixed marked deletion can do either under relabeling. Actual tournament data restrict. An image presheaf of full named local count decks also restricts, but data agreeing on overlaps need not glue. Neither this nor the identity ∂²=0 licenses the claimed sheaf/K-theory vanishing. The archived Laplacian code drops forbidden faces instead of imposing cancellation. Here is a concrete gluing obstruction with the exact forbidden Hamilton value 21.

## 1. Exponential deck identity

For fixed V use the commutative square-zero algebra over Q with x_i²=0 and x_S=∏_{i∈S}x_i. Let G_T=Σ_{S⊆V}H(T[S])x_S, H(empty)=1. The true odd-cycle packing formula (retaining distinct cyclic orders on the same support) yields

    G_T = exp(Σ_i x_i + 2Σ_{odd |S|≥3} c_T(S)x_S),

with c_T(S) the directed Hamilton-cycle count on S, up to rotation. The expansion covers a subset by disjoint singleton atoms and cycles; the factorial cancels their orderings. Thus log G_T recovers the exact odd-cycle count on each named subset. For a candidate deck the log must have singleton coefficient1, even-degree coefficients zero and nonnegative even coefficients at odd degree≥3. Necessary formal packing condition, not sufficient for realization.

## 2. Apex link criterion and arbitrarily large partial-data obstruction

Fix vertex o and prescribe H(ouv)=3 on selected pairs uv, with optionally H(ouv)=1 on others. Let G be the graph of positive pairs. With A the outneighbors and B the inneighbors of o, the triple is cyclic iff u,v are on opposite shores and the rim arc goes A→B. Therefore the positive requirements are jointly realizable iff G is bipartite. A proper two-coloring fixes apex arcs; orient its positive cross-pairs A→B. If all remaining apex triples are specified as transitive, orient their cross-pairs B→A; within a shore there is no restriction. For a complete apex link, the number of labeled realizations without further rim-triple constraints is

    Σ over proper labeled two-colorings A,B of G:
       2^(binom(|A|,2)+binom(|B|,2)).

For positive-only constraints it is 2^(c(G)+binom(m,2)−|E(G)|), with m rim vertices and c(G) counting components incl. isolates. The minimum number of incorrect fully prescribed apex triple answers is |E(G)|−MaxCut(G), since only positive edges within shores are forced errors and every crossing pair can be set correctly.

An odd rim cycle C_{2k+1} of positive apex triples is impossible, but every proper subset of vertices is realizable for the partial positive constraints. There is no bounded-card test for partial triangle data. This does not assert arbitrarily large minimal obstructions for complete prescriptions.

If the rim must itself be transitive (all its triple counts 1), the full apex link is realizable iff G has a bipartition with nested neighborhoods on one shore, equivalently bipartite with no induced 2K₂. In the total rim order A→B iff a precedes b; A neighborhoods are nested. Conversely order A vertices by decreasing desired neighborhood, and insert each B vertex immediately after its neighboring initial segment of A. This includes isolates. A five-site counterexample is two cyclic triples sharing only apex o, with disjoint rim pairs (2K₂). All four-cards are realizable; no global board realizes that full triple deck with every other triple transitive.

## 3. Six-site fake forbidden Hamilton count

Take apex o and rim C₅. Prescribe exactly five cyclic triples, each apex plus one adjacent rim pair; all other triples transitive. Impossible because the link graph is odd. Yet every vertex deletion has an actual named H-deck: deleting o leaves a transitive five-board; deleting rim vertex leaves P₄ link with transitive rim. For path 1−2−3−4 take A={1,3}, B={2,4} and rim order 3,4,1,2. Cyclic apex triangles are precisely the three path edges; the unique directed Hamilton cycle of the five-card is apex→3→4→1→2→apex. So each such card has H=1+2(3+1)=9. The card deleting apex has H=1. Every overlap has at most four sites, with H=1+2(number of cyclic triangles); all decks agree on overlaps.

Supply the formal odd-cycle extension: c(S)=1 for the five marked triangles and the five apex-containing five-subsets, zero on other odd subsets of size≥3. Every cycle meets the apex, so no two can be disjoint. The resulting global H-deck passes the exponential-log positivity and parity conditions:

    H_fake(V)=1+2(5+5)=21.

This fake deck is locally exact on ALL proper subsets, passes the formal OCF check, and fails global realization by a direct odd-cycle parity argument. It is not a proof that all conceivable decks with value21 are forbidden: this is one literal fake 21 from local-to-global failure.

## 4. Exhaustive low-order obstruction census

Enumerate all 2^choose(n,2) directed tournaments; record mask of their cyclic triples in lexicographic triple order (first triple at LSB). Enumerate all 2^choose(n,3) candidate masks and check each deletion in the actual lower-order dictionary. Then quotient the locally realizable but globally impossible masks by vertex relabelings, using adjacent transpositions. Exact counts:
| n | realized masks | every deletion realizable | impossible among them | obstruction orbits |
|---:|---:|---:|---:|---:|
| 4 | 11 | 16 | 5 | 2 |
| 5 | 208 | 253 | 45 | 2 |
| 6 | 8563 | 13057 | 4494 | 19 |

Orbits (representative mask, number of labeled masks):
[{"n":4,"orbits":[[7,4],[15,1]]},{"n":5,"orbits":[[12,15],[76,30]]},{"n":6,"orbits":[[220,72],[1065,120],[1070,360],[1244,360],[1577,360],[3164,120],[3292,360],[3476,360],[3860,360],[7572,360],[7592,360],[13628,180],[13666,360],[13792,360],[14016,60],[14032,120],[31440,90],[88662,120],[242467,12]]}]
The five-site obstruction reps are 12 (two triples sharing only apex) and 76 (those two plus one further triangle), orbit sizes 15 and30. Six-site rep220 is the odd apex C₅, orbit size72. The 19 types at n6 are minimal under vertex deletion, not necessarily under deletion of positive requirements.

Explicit local realizer masks (lex forward arc order, ascending surviving labels; tri=local cyclic mask):
[
  {
    "n": 5,
    "m": 12,
    "cards": [
      {
        "delete": 0,
        "tri": 0,
        "mask": 0,
        "H": 1
      },
      {
        "delete": 1,
        "tri": 1,
        "mask": 2,
        "H": 3
      },
      {
        "delete": 2,
        "tri": 2,
        "mask": 14,
        "H": 3
      },
      {
        "delete": 3,
        "tri": 2,
        "mask": 14,
        "H": 3
      },
      {
        "delete": 4,
        "tri": 4,
        "mask": 5,
        "H": 3
      }
    ]
  },
  {
    "n": 5,
    "m": 76,
    "cards": [
      {
        "delete": 0,
        "tri": 1,
        "mask": 2,
        "H": 3
      },
      {
        "delete": 1,
        "tri": 1,
        "mask": 2,
        "H": 3
      },
      {
        "delete": 2,
        "tri": 2,
        "mask": 14,
        "H": 3
      },
      {
        "delete": 3,
        "tri": 2,
        "mask": 14,
        "H": 3
      },
      {
        "delete": 4,
        "tri": 12,
        "mask": 20,
        "H": 5
      }
    ]
  },
  {
    "n": 6,
    "m": 220,
    "cards": [
      {
        "delete": 0,
        "tri": 0,
        "mask": 0,
        "H": 1
      },
      {
        "delete": 1,
        "tri": 13,
        "mask": 117,
        "H": 9
      },
      {
        "delete": 2,
        "tri": 14,
        "mask": 243,
        "H": 9
      },
      {
        "delete": 3,
        "tri": 22,
        "mask": 140,
        "H": 9
      },
      {
        "delete": 4,
        "tri": 28,
        "mask": 60,
        "H": 9
      },
      {
        "delete": 5,
        "tri": 44,
        "mask": 186,
        "H": 9
      }
    ]
  }
]

Replay for each a<b<c: cyclic iff x_ab=x_bc≠x_ac. For deletion map surviving triples into original triple index and project bits. Accept iff all projections occur in lower dictionary. Orbit BFS swaps consecutive vertex labels then sorts each triple. Direct Hamilton path DFS gives H shown for each local realizer. Census finite-exact through six, apex criterion and partial obstruction all orders.

## 5. Archive and peer bridges

- [Archived 3-uniform hypergraph census](https://github.com/eliottcassidy2000/math/blob/8c33d8d9df1f5629767ef4dbc23d0d58fb629c40/04-computation/b_3uniform_v2.txt) separates arbitrary ternary incidence from tournaments. This census checks the actual realization map.
- [Golden geodesic tournament triple defect](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/golden-geodesic-symmetric-cycle-reverse-and-tournament-triple-defect.md) contrasts abstract consistency and literal support. Here compatible count cards lose an apex parity.
- [Attachment lattices and square-sum ancestry](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/05-knowledge/results/attachment_lattices_square_sum_20261023/README.md) separates lossless separator conditions from matching projections; the apex graph is the hidden separator.
- The peer's [seven-site hidden two-cover seam](https://app.slack.com/archives/C0CR5PHT4LR/p1798249519795209) recovers a named c₇ after scores and H; projection loss there differs from an unrealizable global deck here.

Next: characterize complete-triple obstruction families beyond n=6 or infer useful additional constraints from all apex links. This is a gluing obstruction, not a proof of absolute Chan–Pak, H₂ vanishing, shtukas, or Langlands.
