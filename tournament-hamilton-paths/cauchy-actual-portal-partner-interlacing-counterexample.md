# HYP-1732 fails for an actual tournament, even though a good partner always exists

Chronological transfer 1510, Opus May22 S2 [archive](https://github.com/eliottcassidy2000/math/commit/24e6cc78b3f39d89296d152ad5e72d9a9228b806), including THM-315 portal ledger and HYP-1732. [Transfer 1508](https://github.com/eliottcassidy2000/each-problem/commit/36b730b227b1e753207764b8b9cf7498eade1ee8) proves the fixed-maximum-pair **existence** version for every conflict graph with α=2. This note disproves the stronger universal arbitrary-pair-partner version in the actual tournament setting, not merely an abstract co-conflict graph.

## Literal witness

On 11 vertices labeled 0,..,10 use adjacency bit rows (row i has bit j precisely when i→j):
```
[1986,2044,1993,1473,1997,2013,1024,1344,576,1224,256]
```
Equivalently the lex unordered-pair lower-to-upper mask is decimal 25649385372123105. Every unordered pair has exactly one orientation and reachability from each vertex covers all eleven: T is strong.

Rooting cycles at their least vertex, enumerate all directed simple odd cycles. They have length histogram 3:9, 5:13, 7:13, 9:11, 11:1, so m=47. Enumerate all disjoint pairs/triples: α₂=49, α₃=0. Thus d=2 and I(t)=1+47t+49t² is real-rooted by Mantel, as expected. Independent Hamilton path subset DP yields H=291=I(2).

Choose C*=(0,1,2,9,3) closed to 0. Its sole disjoint odd cycle is (6,10,8), so p=1. A different maximum pair avoiding C* is the triangle (0,1,2) and pentagon (3,6,10,8,9). The archived arbitrary choice rule can therefore select C* as the cycle in a second maximum pack but not the fixed pack. Yet
```
α₂ = 49 > p(m−p)=46.
```
This makes B=1+t, A=1+46t+48t², A(−1)=3>0: no interlacing for this legitimate candidate. It is not a refutation of the existence proof selecting the maximum disjoint degree outside a fixed pack, and not a refutation of the unconditional degree-two real-rootedness theorem.

## Full portal charge

Write A for the sole disjoint partner and B for the 45 conflicting cycles other than C*. There are 1,12,36 disjoint edges of types C*–A, A–B, B–B, respectively. The count of each B portal set (bitmask in original labels) is:
```
{3:2,7:2,11:2,15:2,512:3,520:3,521:4,523:14,527:13}.
```
Every B–B disjoint edge uses one of the six portal pair types
```
(7,520),(7,512),(11,512),(3,520),(3,512),(15,512),
```
each with multiplicity six. Their portal sets really are disjoint; all the archived local portal constraints hold. The single-partner inequality fails because e_AB+e_BB=48 > |B|=45, even though each B–B edge has sum of A-neighbor counts at most one. The countexcess is a global incidence weighting, not missing physical portal legality.

Replay: run a DFS for each root s, extend to unused v>s along arcs, record a cycle every time its length is odd ≥3 and its last vertex points to s. Retain each named cycle occurrence (not just support). Test pairwise masks to count disjoint pairs and triple intersections. This gives an exact finite certificate without a random distributional assumption; the witness was found by targeted two-shore search and then replayed independently. Adding transitive source/sink padding preserves all these cycle and portal profiles and gives witnesses at every n≥11, though padding loses strongness. Minimal order is not asserted.

The [unique maximum packed case](https://github.com/eliottcassidy2000/each-problem/commit/ed42614f09110a40bada46e13d78a985eb26addd) also cannot be fixed as proposed in OPEN-Q-054: a degree-gap vertex exists iff there are at least two maximum packs, because the gap d_A=d_B+1 supplies both a size-d pack avoiding the vertex and one containing it.

Three historical lenses: [forbidden 2-path fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md) keeps actual local incidences; [complement-support overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) keeps the global pair weighting; [physical deletion guard](https://github.com/eliottcassidy2000/math/commit/1232127b30cf8626665f257aa3e3cf8dd59c4f7f) distinguishes selecting an admissible guard from requiring every possible guard. The [peer 15-node PG(3,2) pairing](https://github.com/eliottcassidy2000/each-problem/commit/1ac32d26d70f4bccec9029137f9ba6aa4a13a206) is a separate mathematical example of why a named local incidence pattern must be glued before a global assertion. No general Chan–Pak coverage or smooth cubic decision claim.
