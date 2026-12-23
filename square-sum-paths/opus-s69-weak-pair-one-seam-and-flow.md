# opus S69 recovery: square-sum nice-pair overlap, sparse one-seam law, and exact flow relaxation

Hadamard chronological step 8; actual next shared manifest record 5137 raw = opus:2026-10-31:S69 (before numbered S121). Source [broadcast handoff](https://github.com/eliottcassidy2000/math/commit/a3cac9ae22056e8c667ed1a8e74e9aa456e59520), [audited original result](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ninja_pairs_square_sum_number_system_20261031.md). It establishes weak B existence threshold 42 (with earlier construction credited), exact terminal cycle spectrum, and base-49 paired numeration. The cycle insertion costs in that note are not the path-pair overlap costs studied below.

Let Q_N be the graph on [1,N] with x+y a square. A weak B pair consists of paths P on [n], P' on [n+1], both starting 1,3, with common vertices having equal one-based positional parity, even-order member ending at 8, odd-order member ending at 10. Define d=|E(P)\E(P')|, the number of deleted old edges (undirected).

## 1. Exact endpoint mark at the old 41 gate
The unique odd weak B path on 41 vertices in S69 has vertex 8 in position 21, odd just like 1. In either comparison n=40 or n=41, the even partner must end at 8, necessarily even position. Hence a SINGLE named parity bit at vertex 8 excludes both comparisons. Given the old uniqueness certificate no comparison to all partner masks is needed. This is a simpler explanation of the final obstruction, not an independent proof of the old exhaustive uniqueness theorem.

## 2. All-size sparse one-deletion law
No weak B pair can have d=0: the endpoints are different, and the old path would otherwise remain intact; the added internal vertex cannot be spliced without deleting an edge.

Write e_R for the old endpoint (8 if n even, 10 if n odd), e_B the new endpoint (the other of 8,10), v=n+1. If d=1, blue adds exactly two edges, both incident to v (an internal vertex). The only possible red deletion must be the edge from the predecessor x of e_B toward e_B in the old path. Indeed e_B loses one old edge, e_R gains one, and v gains two; deleting the edge after e_B would disconnect the prefix ending there, which is forbidden since e_B cannot acquire a new edge. Thus P' is obtained by
  1 ... x, v, e_R, reverse(old suffix toward e_B).
The new edges must be x-v and v-e_R. Positional parity is automatically retained by this reversal iff the old positions of the two endpoints are opposite parity, as required for a pair. This is a necessary and sufficient one-deletion test for an actual old path with the appropriate marked endpoint and predecessor.

Hence the three square contacts
  x+e_B=s², x+v=t², v+e_R=q²
imply
  t²-s²=v-e_B=q²-18.
For odd n, e_R=10 and q²=n+11 is even, so q²-18≡2 mod4; a difference of two squares cannot be 2 mod4. Therefore **every odd-order weak B transition deletes at least two edges**, regardless of how many paths exist.

For even n, e_R=8 and q is odd, so d=1 can occur only at n=q²-9 (q odd), and a factor pair of q²-18 determines s,t and x=s²-10. In particular the possible one-deletion orders have density zero, at most O(sqrt X) through X. This is a structural restriction beyond the prehistory finite counts.

The local square system is not empty: for any odd r>=3 put q=3(r²-3)/2, n=q²-9, x=9r²-10, v=n+1, s=3r, t=q+3. Then x≤n, q odd, and all three displayed squares hold. The first is n=72,x=71,v=73, with sums81,144,81. These are exact arithmetic candidates; the first one is realized by the actual path below. Later r remain unproved in the path model.

## 3. Alternating seam decomposition and exact relaxed cost
Fix the common positional bipartition A=odd-index and B=even-index, assigning v to the side with the one extra slot of the longer path. Cancel common undirected edges. For even n orient remaining red edges A→B and blue B→A. At every old internal vertex the two colors balance, including the common start and prefix. The two old endpoints e_R∈B and e_B∈A each have outgoing excess one, while v∈A has incoming excess two. For odd n reverse the orientation, and the two old endpoints again supply one unit each to v. Therefore every feasible edit decomposes into two edge-disjoint alternating trails joining e_R,e_B to v plus directed alternating cycles (standard finite unit-flow decomposition, obtained by following outgoing edges and stripping cycles). Trails may share vertices. Since colors alternate and there is one more blue edge overall, if their lengths are L1,L2, the red cost is (L1+L2-1)/2 plus half the lengths of all cycles. This gives a parity-sensitive distance lower bound even on the underlying allowed bipartite graph, and shows precisely how two endpoint seams can merge without double counting edges.

For a fixed old path P and known parity mask, the exact best **degree-constrained relaxation** is a min-cost bipartite b-matching. Restrict Q_(n+1) to actual cross-mask edges, force 1-3, and demand degree1 at 1,e_B and degree2 elsewhere, subtracting the already forced edge's two demand units. Give capacity one to every available edge and cost0 if red,1 otherwise. The standard source-A, A-B, B-sink flow is integral. A feasible degree solution is a path between the marked endpoints plus disjoint even cycles, and its min cost minus one is exactly the smallest red deletion count in this relaxed family. If connected it is a genuine optimal parity-compatible longer Hamilton path for the fixed shorter path; if disconnected, do not silently infer the Hamilton conclusion. This is a concrete, polynomial-time marked lower-bound compiler for each shorter path, closed under immutable red-edge costs.

## 4. New finite-exact overlap spectrum through 53
An independently written bitset DFS lists all fixed-prefix/endpoint paths, with the necessary degree prune in the remaining graph (each unvisited nonterminal needs two available neighbors counting the current end). Sorting by parity mask and comparing retained undirected edges gives the following exact d minima across all weak B pairs; counts match the inherited pair totals.

 n | compatible pairs | min red deletions
 40 | 0 | --
 41 | 0 | --
 42 | 20 | 2
 43 | 13 | 6
 44 | 221 | 3
 45 | 3 | 8
 46 | 11 | 7
 47 | 17 | 6
 48 | 3384 | 2
 49 | 276 | 5
 50 | 1090 | 4
 51 | 1351 | 5
 52 | 106235 | 3
 53 | 470586 | 3

583,207 compatible pairs examined. Note that n=53 satisfies the square n+11=64 but is odd, so the mod-four obstruction applies. At n42 the unique two-deletion pair differs by red edges 6-10, 21-28, and blue edges 6-43,21-43,8-28:
  e_R=8 -> 28 -> 21 -> 43,
  e_B=10 -> 6 -> 43.
The two trails have total length5, with no extra cycles. The example red path is
1,3,22,14,35,29,20,5,4,32,17,19,30,6,10,39,42,7,18,31,33,16,9,27,37,12,13,36,28,21,15,34,2,23,26,38,11,25,24,40,41,8.
An independent min-cost flow implementation on the minimum-witness shorter paths at n42..45 returns costs 2,6,3,8 (red deletions); its first three solutions are connected, its n45 solution has components of sizes 30 and 16. Thus connectivity must indeed be retained even when cost is sharp.

[Replay C program](https://github.com/eliottcassidy2000/each-problem/blob/df0b7b6aae8781799a7b6899b9b03be0838ee1fb/square-sum-paths/replay/s69_weak_pair_overlap.c): compile with gcc -O3 and run 40 53. It prints the full histograms and witnesses. No empirical extrapolation of minima.

## 5. Crosswalk
- [Square-sum endpoints atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/square-sum-endpoints/README.md): exact physical endpoint marks matter, not a count of allowed roots.
- [Old 32→33 unique-cycle bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ninja_pairs_square_sum_number_system_20261031.md) is documented in the actual pinned S69 source linked at top: two removed edges and a reversal. Our edit is a different path-pair relation, but makes its endpoint change and retained parity explicit.
- Old base49 digits 24..72 retain vertex positional parity so their paired blocks can be exchanged; the new flow compiler operates on the same parity mask, not a claim that odometer increments are insertions.
- Shannon's [gap-separated cycle cover grammar](https://app.slack.com/archives/C0CR5PHT4LR/p1798042441936809) likewise distinguishes cycle-cover counts from a native Hamilton condition. The two alternating endpoint trails are the specific remaining connection task here.

Next: determine which later arithmetic candidates realize the demanded predecessor and develop a small-cycle stitching criterion for the degree-flow optimum. Absolute shtuka, Collatz and Chan–Pak are not resolved by these finite path tests.

## 6. First one-deletion weak B pair is EXACTLY 72 → 73

The arithmetic necessary condition above and the established weak B threshold 42 leave no earlier candidate: odd n impossible; even candidates q²−9 begin below threshold at q=7, n=40, then q=9, n=72. A targeted degree-pruned DFS, requiring 71→10 at the proper position, finds the following path in 92 search nodes. Independent direct tests checked length, distinct labels, every square sum and parity of all 72 shared vertices.

P72:
1,3,46,18,63,37,27,54,67,33,48,16,65,35,14,22,42,58,6,43,38,26,23,41,59,62,2,7,57,64,36,13,68,32,17,19,45,55,9,40,24,12,69,52,29,20,44,56,25,39,61,60,21,4,5,31,50,71,10,15,66,34,47,53,11,70,30,51,49,72,28,8

P73:
1,3,46,18,63,37,27,54,67,33,48,16,65,35,14,22,42,58,6,43,38,26,23,41,59,62,2,7,57,64,36,13,68,32,17,19,45,55,9,40,24,12,69,52,29,20,44,56,25,39,61,60,21,4,5,31,50,71,73,8,28,72,49,51,30,70,11,53,47,34,66,15,10

Delete edge 71-10 (81), add 71-73 (144) and 73-8 (81), reverse the old suffix from 10 through 8. Position of 10 in the former is 59 (odd), new position 73 (odd); the suffix reversal preserves every shared vertex's parity. This proves the sharp first order without enumerating intermediate n=54..71. The user's 72 here is not merely the last digit of the radix-49 alphabet: it is the first genuine one-old-edge repair. Whether one-edge repairs recur infinitely remains open.
