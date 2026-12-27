# Transfer 1024 — exact first arc-profile collision, and a definition repair

Archive: [Opus March 21 S125](https://github.com/eliottcassidy2000/math/commit/61c192dcba4faa29e71addd5cd5c8ae324bc229a), manifest index 760/raw 761. This is an exhaustive finite result plus an all-order padding theorem, not a claim about full profiles in arbitrary strong tournaments.

## Three distinct observers

For a tournament T, let c_k(e) count actual simple directed k-cycles containing its directed edge e, modulo cyclic rotation (not reversal). Define R_K as the multiset of tuples (c_3(e),c_5(e),...,c_K(e)). Define M_K as the separate sorted coordinate lists. A third observable counts *vertex sets* of size k supporting a cycle and containing both endpoints of e; the edge need not belong to that cycle. These are not interchangeable. In particular the archived [THM-265](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/01-canon/theorems/THM-265-srcp-anatomy.md) asserted an n=6 collision for the joint profile, but its [underlying replay](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/04-computation/srcp_proof_strategy_s19.py) explicitly tests separate sorted lists and uses the third definition for c5.

For masks 152 and 156 (lexicographic pairs i<j, bit 1 means i→j), n=6, H=37 and 33, the endpoint-support observer agrees:
- c3 list 0,0,1,1,1,1,1,1,2,2,2,2,2,2,3;
- c5 support list ten 3s and five 4s.
There are seven actual 5-cycles but only five distinct 5-cycle supports in each. Actual joint tuples differ:
- 152: 0:3 0:3 1:0 1:1 1:1 1:2 1:3 1:4 2:1 2:1 2:2 2:2 2:2 2:4 3:6
- 156: 0:1 0:3 1:0 1:1 1:1 1:3 1:3 1:3 2:1 2:2 2:2 2:3 2:4 2:5 3:3.
Even the separate actual c5 lists differ. The unique correspondence of H with R_5 at n=6 in S125 is correct; the later purported disproof used a different observable.

## Exhaustive census

Every labeled tournament is obtained by extending an (n−1)-vertex tournament with every possible orientation of the new incident edges. Canonicalize by sorting the outdegrees increasingly, then taking the lexicographically smallest *integer mask* among all permutations within each equal-degree group. This is an exact isomorphism canonical form: any isomorphism preserves degrees and maps each group onto its counterpart. Deduplication is consequently exact. Start with the singleton. The resulting counts at n=2..8 are 1,2,4,12,56,456,6880. An independent orbit-marking enumeration through n=7, taking all permutations of each next unvisited mask, gave the same counts and profile statistics.

For each class, list actual cycles by fixing the least label as start, extending along directed edges without reusing vertices, and recording every odd closure of length at most 7. Increment all traversed edge coordinates exactly once. H is computed independently by subset endpoint DP. A collision bin is a profile with more than one H value (not merely more than one isomorphism class).

| n | classes | R3 bins | H-collision bins | R5 bins | H-collision bins | R7 bins | H-collision bins |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5 | 12 | 9 | 0 | 9 | 0 | 9 | 0 |
| 6 | 56 | 29 | 3 | 32 | 0 | 32 | 0 |
| 7 | 456 | 149 | 51 | 249 | 0 | 249 | 0 |
| 8 | 6880 | 938 | 534 | 3340 | 1 | 3341 | 0 |

For strong tournaments alone, the corresponding R5 bins/collision counts are 6/0,22/0,216/0,3084/1. The single order-eight bad bin consists of four isomorphism classes (two pairs under reversal). M7 also has 3341 bins and no H-collision at n=8; we make no general sufficiency claim. The order-six H-collision bins for R3 are three as archived, but the H values in the middle bin include 25 and 29.

## Explicit first counterexample to R5

Take n=8, masks 19934785 and 3248450. Both are strongly connected, and under the present labels both have the very same outdegree vector (2,3,3,4,4,4,4,4). They have identical R5:
0:13 1:10 1:13 1:15 1:15 1:16 1:5 1:9 2:11 2:11 2:11 2:12 2:12 2:18 2:19 2:3 2:6 2:6 2:7 3:10 3:12 3:12 3:14 3:15 3:22 3:9 3:9 4:15.

They even agree on the *total* actual cycle counts (c3,c5,c7)=(19,66,91), and on their separate endpoint-support c5 profile. However, H=589 and H=585. Direct path enumeration independently verifies the DP values. Their actual R7 differs:
- first: 0:13:18 1:10:20 1:13:18 1:15:14 1:15:24 1:16:27 1:5:15 1:9:20 2:11:20 2:11:23 2:11:26 2:12:20 2:12:25 2:18:35 2:19:29 2:3:10 2:6:15 2:6:17 2:7:18 3:10:20 3:12:19 3:12:21 3:14:29 3:15:33 3:22:45 3:9:24 3:9:25 4:15:27
- second: 0:13:18 1:10:19 1:13:18 1:15:14 1:15:24 1:16:28 1:5:16 1:9:19 2:11:18 2:11:18 2:11:24 2:12:24 2:12:24 2:18:35 2:19:31 2:3:10 2:6:14 2:6:19 2:7:18 3:10:21 3:12:22 3:12:24 3:14:33 3:15:31 3:22:44 3:9:23 3:9:25 4:15:23.

The discrepancy has a physical interpretation. Count disjoint unordered pairs of distinct actual directed odd cycles. At n=8 at most two can coexist. Both boards have 34 triangle–triangle pairs; their triangle–5-cycle pair counts are 25 and 24. Thus their actual odd-cycle packing polynomials are respectively 1+176x+59x² and 1+176x+58x²; evaluating at x=2 gives the independently computed H values. The missing term is **one complementary (3,5) pair**, not the total 7-cycle count or the score vector. In general the (3,5) count here is the sum over directed triangles D of the number of directed 5-cycles on the named complement V\\D. A histogram of arc counts discards the support pairing.

## Infinite partial-profile obstruction

For any N≥8 append N−8 singleton vertices as a transitive sink chain, retaining the old board unchanged. No cycle meets the extra vertices because all cross arcs point one way. Every old arc keeps its entire cycle profile and every new arc has zero profile. Hamilton paths concatenate uniquely across the ordered components, hence H remains 589 vs 585. This proves failure of R5 at every N≥8, with identical ordered scores and total cycle counts at every odd length. It does not prove that full R_(largest odd ≤N) fails, nor that the padded examples are strong. More generally taking an ordered join of k copies of either founder and singleton padding gives H=589^k vs 585^k and identical R5. The ratio grows exponentially with k.

## Replay specification (integer arithmetic)

```text
R[1] = {0}
for n=2..8:
  R[n] = empty set
  for m in R[n-1]:
    for a in 0..2^(n-1)-1:
      T = extend(m, a) # remap old edge indices to lexicographic n-pairs
      P = all permutations mapping sorted score groups to themselves
      R[n].add(min(encode(T relabeled by p) for p in P))
for each n and mask in R[n]:
  A = decode(mask)
  D[1<<v,v] = 1 for every v
  for S increasing:
    for u in S and v outside S with A[u,v]:
      D[S|1<<v,v] += D[S,u]
  H = sum_v D[all,v]
  C[e,3/5/7] = 0
  for s in vertices:
    DFS([s], 1<<s)
    # DFS: when k>=3 odd and last→s, add 1 to each arc in closure
    # extend to unused v>s via last→v until length 7.
  bucket[sort(C[e,3], C[e,5]) as tuples].add(H)
  # similarly for R3,R7, and independently sorted coordinate lists
```
The canonicalization minimum is over all assignments of old vertices to the new sorted-score slots, not over a fixed original ordering. Strong connectivity was separately tested by directed reachability from each vertex. The direct test for the two founders lists all permutations and counts those with every successive arc forward; pairs of cycles use disjoint bit masks.

## Archive and peer directions

- [S19 source audit](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/04-computation/srcp_proof_strategy_s19.py): distinguish complete cycle occurrence from a support containing endpoints.
- [Root-profile 5-cycle experiment](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/04-computation/root_profile_5cycle_s18.py): use the named length before sorting; the four-unit gap now arises from a different length pair.
- [Root amalgamation audit](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/session197/lowcycle/root-amalgamation/audit/source/verify_root_amalgamation.py): retain a named root across restrictions; the next test is the named complementary-support table.
- [Peer full degree-pair collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50): other highly refined local footprint observers also lose a higher joint intersection statistic. The exact eight-site witness here uses two disjoint different-length cycles instead.

Cross-index searches in abstract-structures, numerology and translations using cycle/profile terms found no direct indexed matches; the cited archived mathematical objects provide the concrete bridge. Next problem: can full actual arc tuples collide at order nine or above while H differs? A strong padding operation that retains R5 but preserves the complement disparity is also open.
