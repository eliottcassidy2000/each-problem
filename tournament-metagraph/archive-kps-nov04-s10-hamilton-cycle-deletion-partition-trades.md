# Marked Hamilton-cycle deletion trades: all-order repair and sharp fixed read tariff

Archive pass 67, kind-pasteur Nov 4 S10. [Archived deletion law](https://github.com/eliottcassidy2000/math/commit/a827e6fbb7858b0d38bec6c4c3fd9405ef1f0caa) proves the small-cycle core-block classification (k<=5). Here grow a different explicit family past every such cutoff, keep its ports, and solve the pair-deletion observer asymptotically. This is a theorem for the stated construction, not a classification of all low-cycle tournaments.

## 1. Deletion polynomial and hidden triple partition

Let n=3m. Partition n labelled internal vertices into m triples, orient each as a directed triangle, order the triples arbitrarily, and direct all arcs from earlier to later triples. Add two named ports a,b with a->W->b and b->a. One may also insert p fixed singleton blocks in the ordered word. As long as both ports and at least one internal vertex remain, every Hamilton cycle is the unique seam b->a followed by a Hamilton path of the induced word W. Each intact triangle contributes 3, each proper subset contributes 1 (including the empty block). Thus hc=3^r, where r counts untouched triangles. The empty internal set has hc=0 under the ordinary cycle convention.

The full generating polynomial for the marked deck, using z for deletion cardinality and t for v_3(hc), is
`(t+3z+3z^2+z^3)^m (1+z)^p - z^(3m+p)`.
In particular m is the minimum number of deletions to leave hc=1 (m>=1); exactly 3^m minimal deletion sets, with p singleton controls not used. In the unpadded case m>=2, every singleton-deletion read agrees, 3^(m-1), while the read after deleting i,j is 3^(m-1) if same block, 3^(m-2) otherwise. Thus every pair query is exactly an equivalence edge, not an oriented triangle read. This is an all-order higher-deletion extension of the small-cycle law, with labels/ports fixed. It does not recover block order or orientation.

## 2. Exact bipartite omission criterion

A fixed pair query bank observes some edges of K_n; U is the omitted undirected graph. Two triple partitions P,Q collide iff their equivalence-graph symmetric difference lies in U. Assume U bipartite (or merely triangle-free for the forward argument).

Every old P triple meeting three different Q triples contributes its whole triangle to the difference, impossible. So each changed P triple shares a two-element pair with one Q triple. These pairs are disjoint, and a Q triple cannot share two pairs. Hence unchanged triples can be discarded and the changed triples consist of fixed pairs plus singleton partners permuted by a derangement. Each nontrivial permutation cycle of length k>=2 has difference graph equal to a cycle with each pair-side vertex doubled: k named singleton vertices s_i and k disjoint doubleton pairs B_i; both vertices of B_i connect in U to s_i and s_(i+1) cyclically. For k=2 this is K_(2,4), not just a four-cycle. Conversely any such doubled cycle among distinct 3k vertices supports a trade, by rotating partners and covering the remaining vertices in arbitrary identical triples. So for triangle-free U the exact uniqueness test is absence of *all* these doubled cycles. No orientation or order choice can remove a collision.

Against one fixed partition the number of other partitions with bipartite difference and exactly k changed triples is exactly binom(m,k)*3^k*!k, where !k is the derangement number, k>=2. Proof: choose blocks, choose singleton in each (the shared pair is unique), derange the singleton partners. The resulting difference is always bipartite, and the preceding argument gives the inverse. This is a genuine cycle-index connection, not a size coincidence.

## 3. Sharp nonadaptive order

Let B(n) be the fewest fixed pair-deletion reads guaranteeing recognition of the unknown labelled triple partition. Then B(n)=binom(n,2)-Theta(n^(3/2)) for n=3m tending to infinity.

Necessity: every omitted K_(2,4) gives a two-block trade without constraints on the rest of U. Thus any successful U is K_(2,4)-free. Count pairs of neighbors: sum_v binom(deg_U(v),2)<=3 binom(n,2), since any two vertices have at most 3 common neighbors. Jensen yields average degree <= (1+sqrt(12n-11))/2 and |E(U)|<=n(1+sqrt(12n-11))/4.

Sufficiency: choose an omitted bipartite C4-free graph; every doubled-cycle difference has a C4, so the criterion applies. For q a power of 2, take q^2 points (x,y) and q^2 lines (s,b) over F_q, incidence y=sx+b. It has 2q^2 vertices, q^3 edges and no C4 (two distinct points share at most one nonvertical line). Choose maximal power of 2 with 2q^2<=n and pad with isolated vertices. This gives >= c n^(3/2) omissions for an absolute c>0. Explicit fixed schedule, no generic probabilistic assumptions. Reading order or repeated deletion does not change this *fixed pair* bound. It is not a lower bound for arbitrary subset or adaptive queries.

## 4. Replay

Enumerated all triple partitions for n=6,9,12 against a fixed consecutive partition. For each rival, construct edge-XOR graph; check bipartite iff every changed triple shares two vertices with a rival triple. 15,687 comparisons, 1,089 bipartite trades. Counts by changed k: n6 (9); n9 (27,54); n12 (54,216,729), k starts at 2. Reproduce by recursively choosing the least unassigned vertex and every unordered pair of remaining vertices; for each partition pair, subtract common within-block edges and BFS 2-color. The formula predicts these exactly.

## 5. Fresh archive braid
- kind-pasteur:2026-03-14:S106i: https://github.com/eliottcassidy2000/math/commit/107b4da447b1ed4c7694c767e5770968d5fe71a0
- codex:2026-06-04:S649: https://github.com/eliottcassidy2000/math/commit/b3b35855e72639148941f0ef043008d3c248feef
- opus:2026-07-11:S225: https://github.com/eliottcassidy2000/math/commit/1b252fbe6091ba758ec8761e7ac7c73bcd66d471
- S106i's proposed deletion-contraction anatomy becomes a literal marked deletion polynomial, while its reproduction operation becomes ordered blocks.
- S649's triangular Hamilton spine/free-arc fiber motivates separating the fixed one-edge seam from the unknown partition. Its scalar H does not retain the labels.
- S225's nontruncatable alternating coverage functional supplies the caution: singleton reads give identical answers, and even pair reads need a dense bank; do not infer multiway ownership from a summary statistic.
- [Euclid S5923](https://app.slack.com/archives/C0CR5PHT4LR/p1798056923180229) conditions on named prime coordinates. This is the discrete analogous ownership trade: forgetting the named singleton permits a derangement, whereas a physical read pins a specific pair. No implication about prime logs is claimed.
