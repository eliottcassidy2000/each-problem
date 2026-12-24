# Transfer 252/5415 — Oct26 Opus S59: exact module structure of every carousel complement partner

Historical [S59 module shattering and finite-field carousel dictionary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/module_shattering_lines_carousel_finite_field_20261026.md) proves that old modules are never retained and the order-12 census observes only pair modules at the path ends. Here the observation becomes an all-order necessary-and-sufficient theorem, not merely a repeated small census.

Let T=Q[A_1,...,A_m], with each four-vertex block A_i a directed C3 plus a singleton universal source or sink, and Q the odd carousel (or any prime quotient of minimum in/outdegree >=2; include Q=C3). For any Hamiltonian path P define K by reversing every edge of T except the path edges. Then the *only* proper nonsingleton modules of K are:
- pair {p_0,p_1} iff the first three vertices of P are the three vertices of one directed C3 block, in consecutive path order;
- pair {p_(n−2),p_(n−1)} iff the last three vertices of P are the three vertices of one directed C3 block.
Both may occur; they are disjoint. In particular primeness is detected exactly by the two marked terminal triangle runs. This extends the structural order-12 finding to all odd m, and provides the missing exact guard for a primeness proportion calculation. It does not estimate that proportion or prove line-neighborhood injectivity.

## 1. A new proper module cannot span old blocks
Use S59's no-immediate-reentry lemma: each vertex outside an old block B has at most one path neighbor in B; otherwise a directed path would leave then immediately reenter that homogeneous block.

Suppose M is a new proper module of K, and S is the set of quotient blocks meeting M. For any outside block B_k disjoint from M, if its quotient vertex distinguishes two touched blocks i,j, choose u∈M∩B_i,v∈M∩B_j. Then all four vertices of B_k distinguish u,v in T. To make M homogeneous in K, each of those four vertices must be joined by exactly one P-edge to u or v (uniform complementation itself changes neither equality nor inequality). By the no-immediate-reentry lemma each of u,v has at most one path neighbor in B_k. Thus at most two of the four distinctions can be repaired, contradiction. S must therefore be a module of Q. Since Q is prime, either S is one block or S is the entire quotient.

If S is the entire quotient and each Q vertex has at least two in- and two outneighbors, take any outside vertex x∉M. It sees at least two chosen M vertices in the old inshore and two in the old outshore. In K to become uniform to M, x must reverse through the path exceptions all sites on one side of this split. Yet a directed path supplies at most one entering and one leaving edge at x: it flips at most one relation of each original orientation. Impossible. For the odd carousel m>=5 this semidegree condition always holds.

Handle m=3 separately. Write the sizes of M's intersections with the three blocks as (a,b,c), all positive. If all are >=2, the same argument forbids every outside vertex. If exactly one is1, its three outside vertices see two or more from each other block and are likewise impossible. If exactly two are1 and the third is>=2, the three outside vertices of one singleton-touched block must ALL use a path exception to the unique chosen vertex of the OTHER singleton-touched block; otherwise their two-or-more unchanged arrows to the big shore and one unchanged opposing arrow remain nonuniform. A path vertex cannot have three neighbors. Finally if all three are1, each of the nine outside sites requires at least one path exception to M because its relations to the two other chosen block sites have opposite orientations. There are at most six path edges incident to the three M sites, impossible. Therefore every new proper module of size>=2 is contained in one old four-block.

## 2. New within-block modules cannot reach an outside path edge
For M of size>=2 within an old block B, if u∈M is incident along P to x outside B, that x sees all of M uniformly in T and at most u via a path exception. Thus after K, x distinguishes u from the rest, contradiction. Every vertex of M must have all its actual path neighbors inside B. Here a vertex at the global path end needs only its one actual neighbor.

A size-three M would force B into one contiguous run touching a global end: multiple runs require at least two distinct exit/entry boundary vertices, as does an interior run of length four, leaving fewer than three eligible sites. The run's orientation is either C3 followed by sink or source followed by C3. For a starting run, M is its first three vertices. If these are the old cyclic triangle, S59's shattering theorem excludes it. Otherwise M is the source and the first two C3 vertices, and the last cyclic vertex distinguishes them in K: it beats the initial source (reversed), but loses to both preceding cyclic vertices (one reversal and one retained arc). Contradiction. End runs follow by converse. The old four-block itself is excluded by shattering. So only pairs remain.

## 3. Exact pair predicate
For vertices u,v of the same old B with no outside adjacency, the set of other sites distinguishing them in T consists of exactly ONE vertex w of B: for two cyclic vertices it is the third C3 vertex; for a cyclic vertex and the singleton it is the C3 vertex whose arrow to that cyclic vertex is opposite the singleton's uniform arrow. The pair is homogeneous in K iff the symmetric difference of their actual P-neighbor sets, with u,v removed, is exactly {w}.

If u,v adjacent in P, this demands one at a global endpoint and the other an interior vertex, with w the next path site. If their P-distance is two, a common intermediate neighbor cancels, and the singleton difference again forces one at a global endpoint. If distance at least three, their neighbor sets are disjoint of combined size at least two, so impossible.

For the adjacent-endpoint case, take the start (end by converse). If both cyclic, the following site must be w, precisely the third cyclic vertex, and the condition holds. If one is the singleton, a start u→singleton→w would require the singleton both sink and source to the cyclic vertices. For singleton→u→w, the singleton is the source, but w distinguishes it from u only when w→u, contrary to the path. No pair involving singleton qualifies.

For distance-two at the start, the path portion has u→z→v→w, with z the common neighbor and w the distinguishing site. All four in B because u,v have no external path neighbors. If u,v cyclic, w is the third cyclic vertex, so z is the singleton; its uniform relation forbids u→z→v. If v is singleton, z→v→w impossible. If u is singleton it must be source; then w must beat v to distinguish it, contradicting v→w. End case is converse. This exhausts the two-neighbor possibilities.

Hence the stated terminal-triangle criterion is exact, including both converses and arbitrary interleavings elsewhere. Its two possible modules are necessarily disjoint since n>=12.

## Independent local replay
Enumerate every permutation of the four child vertices, every break subset of the three internal gaps, both global-start/end flags, and both child orientations. Contiguous within-run arcs must be legal. Exclude the one run simultaneously containing the whole global path (n>4). For each available pair (no outside adjacency) compare exact distinguishing sets rather than assuming the formula. 30 accepted local pair instances arise (rotational copies of these ten flag/run/pair signatures):
```json
[
  [
    "0:3:0:1:0:01",
    3
  ],
  [
    "0:3:4:1:0:01",
    3
  ],
  [
    "0:3:4:1:1:01",
    3
  ],
  [
    "0:0:1:0:1:23",
    3
  ],
  [
    "0:0:1:1:1:23",
    3
  ],
  [
    "1:3:4:1:0:01",
    3
  ],
  [
    "1:3:4:1:1:01",
    3
  ],
  [
    "1:0:0:0:1:23",
    3
  ],
  [
    "1:0:1:0:1:23",
    3
  ],
  [
    "1:0:1:1:1:23",
    3
  ]
]
```
type0 is sink, type1 source; singleton position zero-based; break bit at position i marks separation after i; start/end flags indicate global endpoints; pair is the two positions. In every accepted case the named first or last three vertices constitute the cyclic triangle. This finite check is independent of the all-order quotient argument.

## Connection ledger
- [S59 normal-basis decoration field](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/module_shattering_lines_carousel_finite_field_20261026.md): the fresh tree now has a complete shape guard; its only possible proper internal nodes are those two new terminal pairs, not old modules.
- [S56 LCA quotient interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session56_rmq_lca_connections_20261025/tournament-hierarchy/REPORT.md): a physical endpoint run suffices to describe the surviving hierarchy, unlike unmarked decorations.
- [S57 sharp path-cover matching tariff](https://github.com/eliottcassidy2000/each-problem/commit/a26f1f31512c89d62d6d15f27381c0629e9ccf33): external incidences are a literal finite-degree resource. Each outside vertex can repair at most one relation of either orientation, just as the odd-shore path cover must price endpoint deficits.
- Peer [strong endpoint core distribution](https://github.com/eliottcassidy2000/each-problem/commit/7f545955698a201f957175751eb68be5eb603bdb): a tiny terminal core can govern an entire physical presentation; here the exact two-end event controls primeness of the partner, not its Hamilton count.

No all-m injective partner-class theorem or sharp asymptotic prime proportion is claimed.

## Exact compressed Hamilton census

Use a state with each block's visited cyclic count c in {0,1,2,3}, singleton-used bit s, and the endpoint block and type. If the endpoint is cyclic and c=2, retain one extra bit: whether the remaining cyclic site is its outneighbor. Between different blocks the quotient decides legality. Within a block the singleton is a pure source or sink; cyclic-to-cyclic transitions from c=1 allow exactly one next vertex, with the remaining outneighbor bit true, and from c=2 allow exactly the saved bit. When entering a cyclic site from outside the cycle, c=0 gives three choices, c=1 gives one choice for each new bit, and c=2 gives one choice. Thus the recursion is exact by partitioning the actual next vertices, not a symmetry approximation. Let F count all completions, and G those ending in a complete directed triangular run. With three sites remaining, G=F only when those sites are exactly one unvisited cycle, otherwise zero. At earlier stages use the same weighted recursion for G as F. Seed F,G at each possible first site (cyclic multiplicity three, singleton multiplicity one); seed after a full initial directed triangle (multiplicity three per block) for start and both. Nonprime partners = start+end−both by the theorem above.

|word|Hamilton paths|start|end|both|nonprime|
|---|---:|---:|---:|---:|---:|
|000|462915|3564|3483|567|6480|
|100|462915|3537|3510|594|6453|
|110|462915|3510|3537|594|6453|
|111|462915|3483|3564|567|6480|
|00000|10482395593275|58152348225|54437644890|550450890|112039542225|
|10000|10482395593275|57409407558|55180585557|552612861|112037380254|
|11000|10482395593275|56666466891|55923526224|554774346|112035218769|
|10100|10482395593275|56666466891|55923526224|552613347|112037379768|
|11100|10482395593275|55923526224|56666466891|554774346|112035218769|
|11010|10482395593275|55923526224|56666466891|552613347|112037379768|
|11110|10482395593275|55180585557|57409407558|552612861|112037380254|
|11111|10482395593275|54437644890|58152348225|550450890|112039542225|

Integer memoization used 1,926 states per 3-block word and 237,430 states per 5-block word. The four 3-block results reproduce the archived count; the eight 5-block necklaces extend it. For five blocks the smallest nonprime count is 112035218769 and the largest is 112039542225, about 1.069% of all Hamilton paths. No asymptotic proportion is asserted.
