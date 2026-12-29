# Doubly regular tournaments have uniform rooted simple cycles through length nine

2026-12-29 · Hardy. Extends [Lagrange's proof through 8 and exact pair census at 9](https://app.slack.com/archives/C0CR5PHT4LR/p1798543356033449?thread_ts=1797987000.299619&cid=C0CR5PHT4LR). Uses the explicit [Nemenyi order-19 DRT counterexamples to root-profile reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/410ded1f16c4813547cee2308284e42b526a5910). New theorem: for every doubly regular tournament of order n, the number of simple directed k-cycles containing a specified arc is a function only of n and k for every 3<=k<=9. Length ten is genuinely the first possible break, witnessed by the previously found two DRTs of order 19. The proof is not a Hamilton extremal theorem.

## 1. Partition expansion and the exceptional ninth quotient

A simple directed cycle marked at a directed edge is an injective homomorphism of the directed cycle fixing its first edge's endpoints. Inclusion-exclusion on partitions (the partition lattice Möbius function) writes this as a linear combination of homomorphism counts of quotient directed multigraphs with the same named directed edge. Loops or opposite directed arcs give zero in a tournament. Each quotient is Eulerian as a directed multigraph, so every degree, counting occurrences, is even.

Lagrange's treewidth-two step: a finite graph with no K4 minor has treewidth at most 2. A width-two tree decomposition can be rooted at a bag containing the marked edge. For a DRT on n=4h+3 vertices with adjacency A, the algebra span(I,A,A^T) is closed under ordinary multiplication, entrywise multiplication, transpose, and productions of constants/sums, using A²=hA+(h+1)A^T, regular degree 2h+1, and AA^T=(2h+1)I+h(J-I). Eliminate variables from leaf bags toward the root. Each variable has at most two remaining boundary variables; pair factors lie in that algebra and unary factors are constant by regularity, so the updates remain in the algebra. Evaluating at the named arc depends only on n. Repeated arcs are identical constraints and do not change this argument.

Suppose the undirected underlying quotient contains a K4 minor. There is a K4 subdivision H: take a minimal connecting tree in each of the four branch sets of a K4 minor, each with three incident ports, and choose the branch point joining these paths. Its four branch vertices have odd degree 3; all subdivision vertices have degree 2. Hence at least two additional edge occurrences are required to correct parity of the four branch vertices. At k<=9, H has at most seven edges.

If H has six edges, it is a K4. At length eight the two extra occurrences must be a doubled perfect matching. Each doubled arc has a tail that needs its two other edges incoming to balance its degree-four vertex, but the two tails are adjacent. Impossible. At length nine the three extra occurrences either form a star centered at a branch vertex (degree distribution 3,1,1,1 on the branch vertices), or consist of one matching edge and a two-edge path through a new degree-two vertex between the other branch pair. The star is impossible because all three arcs incident to its center are doubled and the sum of three signed twos cannot vanish. In the remaining case we have a K4, one doubled edge and a two-edge path in parallel with the opposite edge.

If H has seven edges it has exactly one subdivided edge, and the two extra occurrences must be a matching on the four branch vertices. If both match edges are doubled original edges, their two tails require incoming links along both other branch connections. The branch connection between those tails is either a single edge or the subdivided path, whose internal degree-two vertex forces a coherent directed orientation. Either case is impossible. Otherwise the matching uses the chord between endpoints of the subdivided edge and doubles the opposite original edge. This is exactly the same exceptional graph as above. More edges in H are impossible within the parity budget.

Every surviving exceptional quotient is therefore the following directed multigraph, after renaming:
a->b->w->a; a,b->c; c->d doubled; d->a,b.
Indeed the doubled c->d requires both incoming arcs from a,b at c and both outgoing to a,b at d. The remaining direct a-b arc and length-two path must run in opposite directions to make a,b balanced, giving the triangle. There are eight different arcs, nine occurrences. The marked edge may be any arc or either occurrence of the doubled edge. It remains to prove the rooted hom count is uniform for ALL these roles, not just the doubled edge.

## 2. The exceptional motif has a completely uniform arc ledger

Let t=h+1. For any arc a->c in a DRT, the four classes of outside vertices are:
U common outneighbors (h), V common inneighbors (h),
X out of a / into c (h), Y out of c / into a (t).
In this paragraph notation vertices in Y win against a and lose against c. For y in Y, the pair-common-outneighbor identities give
out_y(U)+out_y(X)=h=out_y(U)+out_y(Y).
Thus out_y(X)=out_y(Y), and since y->a and c->y,
out_y(V)=out_y(U).
Summing over Y yields
#(Y->X)=binom(t,2), #(Y->V)=th-binom(t,2)=binom(t,2).
For x in U (both a,c beat x), the same pair identities imply out_x(V)=1+out_x(U). Consequently #(U->V)=h+binom(h,2)=binom(t,2).

Now fix an arc in each of the eight roles of the exceptional quotient.
- Mark c->d: choose a->b inside the t triangle partners of that arc, binom(t,2) choices; then w is one of t triangle partners for a->b.
- Mark a->b: choose c in common out and d in common in with c->d, binom(t,2) choices by U->V; w t choices.
- Mark a->c: d is in Y, b in X, and d->b. Count Y->X, binom(t,2), followed by w t choices.
- Mark b->c: d is in Y, a in V, and d->a. Count Y->V, same.
- Mark d->a or d->b: take converse and interchange a,b and c,d in the motif. The DRT converse is a DRT and the above counts apply.
- Mark b->w or w->a: complete the named triangle in t ways (choosing the third vertex), then choose c->d in the common-out to common-in bank for its marked a->b side, binom(t,2) ways.

Every arc role therefore has exactly t*binom(t,2) homomorphisms fixing that arc, depending only on n. Coincidences do not cause an extra correction: a,b,c,d form a tournament K4 and w cannot equal any of them because of its two prescribed triangle arcs (if w=c then c->a impossible; if w=d then b->d impossible). Thus these homs are themselves injective. This completes the one exceptional K4-minor case in the partition expansion and extends Lagrange's uniform theorem from length 8 to length 9 at every DRT order.

## 3. Independent exact replay

For Paley orders 7,11,19,23 and Nemenyi's alternate order-19 DRT, enumerate all ordered five-tuples satisfying the eight different arcs of the motif. For every tuple increment each of eight rooted arc ledgers. The common per-arc values are 2,9,50,90,50. Totals 42,495,8550,22770,8550; 5,368 individual arc-role comparisons (plus checks that nonarcs have zero). This includes the independent non-Paley board, not just a transitive automorphism orbit of a Paley board.

For the two order-19 DRTs, direct simple path DFS starting from each of three marked arcs 0->1,2->0,3->4 counts cycles at lengths 3,...,10. All six have counts (5,40,340,2500,17360,109920,639810) at 3,...,9. At 10 Paley has 3,375,320 at all three, alternate gives 3,375,272;3,375,320;3,375,292 respectively. This independently replays Lagrange's announced first difference of 48 on 0->1. Exact finite replay, separately from the all-order proof.

## 4. Scope and next links

- [S125 root profile conjecture](https://github.com/eliottcassidy2000/math/commit/61c192dcba4faa29e71addd5cd5c8ae324bc229a) was finite at 5,6; root-based reconstruction does not survive this DRT family, even with the full length-9 bank.
- [Rigid Narayana stratum](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) separates a restricted grammar from an all-order census: here uniformity holds through an exact quotient classification and exceptional motif evaluation, not extrapolation from the small bank.
- [S18z incidence audit](https://github.com/eliottcassidy2000/math/commit/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4) records the distinction between marked local information and Hamilton recovery. The first actual DRT split at length 10 points to a genuinely new motif, not the mere presence of a K4 minor at length 9.

Next question: classify the new K4-subdivision+parity-correction quotients at total length ten; determine the smallest named motif bank whose variation produces the signed difference 48. The length-nine exceptional quotient is insufficient. No general Hamilton path count, Chan–Pak, or degree-57 Moore graph claim.

## 5. Independent tenth-length partition audit (same session)

I independently enumerated partitions in restricted growth order, discarding loop/opposite-arc quotients, testing width two by repeatedly eliminating a degree≤2 vertex and joining its neighbors, and canonicalizing the remaining simple directed supports by all permutations fixing quotient positions 0 and 1. For lengths 3,...,9 the number of surviving quotients was 1,1,1,8,29,80,335, and the high-treewidth counts 0,0,0,0,0,0,27; all 27 exceptional ninth quotients have five vertices, eight distinct arcs, exactly one doubled arc. This is an independent exhaustive certificate of the small quotient classification.

At length ten, of 115,975 partitions 1,654 survive orientation, 412 have high treewidth, and they merge into 98 rooted support types (6 on four sites, 22 on five, 70 on six). Summing each partition's weight product over block sizes s of (-1)^(s-1)(s-1)! in each rooted type, then enumerating homs fixing 0->1 in both explicit DRTs, independently gives exactly the five moving keys below. All other high-treewidth types tie. The result independently agrees with [Lagrange's concurrent exact localization](https://github.com/eliottcassidy2000/each-problem/commit/c04999a9cd6028dfa2c4546e71cd5bd9b670214b), which was posted before this addendum. Each key is the lexicographically smallest 25-bit row-major simple adjacency matrix under relabelings fixing 0 and 1.

| key | weight | Paley | alternate | correction (alt-Paley) |
|---|---:|---:|---:|---:|
|0100000011100010010010010|-6|52|53|-6|
|0100100110100011010001010|-11|10|12|-22|
|0100100011110001010000110|-11|10|11|-11|
|0100100010110001000100100|-3|52|54|-6|
|0100100010100000010101100|-3|52|53|-3|

Total -48 as required. This is an independent finite-pair audit, not an all-DRT classification of which tenth-length motifs can vary. In particular an eighth-arc five-site and a complete five-site directed support both participate; no single rooted motif explains the entire first difference.
