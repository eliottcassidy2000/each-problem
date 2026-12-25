# Minimum-size one-error angle-read banks on L(K_n)

Answers the [sparse fixed-bank question](https://app.slack.com/archives/C0CR5PHT4LR/p1798209223201399). For every n≥4, the least number of fixed angle reads that corrects one wrong read (up to converse) is ceil(3 binom(n,2)/2). Every root site has degree exactly three when binom(n,2) is even; when it is odd, exactly one site has degree four and all others have degree three. This is a combinatorial orientation-recovery statement.

The named-angle model identifies the difference of two orientation assignments with the cut of the corresponding root-site set. A bank corrects one wrong read iff its cut distance is at least three, i.e. its read graph is 3-edge-connected. The minimum-degree constraint gives the lower bound. Below we construct banks meeting it.

## The cyclic construction

For n≥11 put the complete-graph vertices on Z/n. Orient each undirected edge arbitrarily by the following rule **only as a layout device**. For odd n use all positive offsets 1,…,(n−1)/2. For even n use 1,…,n/2−1 plus one direction of each antipodal edge. Pool each arc site with its tail. Within each tail pool, wire the sites in any simple cycle; each pool has at least three sites. The remaining reads are cross-pool links, each sharing a complete-graph endpoint, as follows.

- n=4a+1: at every head, pair incoming sites of offsets (1,2),(3,4),…,(2a−1,2a).
- n=4a+3: the same pairs through 2a; the remaining step 2a+1 sites form a directed n-cycle since gcd(2a+1,n)=1. In its site order, pair adjacent sites, using one 3-site path instead of a pair for the final three.
- n=4a: pair offsets through 2a−2 at every head, leaving step p=2a−1. Since gcd(p,n)=1, order the heads as 0,p,2p,… . Give the last half of this order the incoming antipodal sites: the antipodal map shifts this order by n/2. At these heads pair the antipodal site with the step-p site. At the other heads the leftover step-p sites form an even-length run in the site order of the step-p directed cycle. Pair successive sites.
- n=4a+2: pair offsets through 2a−2 at every head. The last two regular steps are p−1,p, with p=2a. Direct the antipodal sites into the even heads. Pair the two regular sites at odd heads. At even heads pair the antipodal site with the step-(p−1) site. The remaining step-p sites form a directed cycle on the even heads (gcd(p,n)=2); pair successive sites and use a 3-site path on the final three.

Each pool site now has cross degree one except the single middle of a final 3-site path when the total number of sites is odd. These are actual line-graph edges: pairs sharing a head are allowed, as are successive sites of a directed path. All links are cross-pool links. The first batch of same-head adjacent-offset pairs gives parallel copies of the cyclic nearest-neighbor ring in the graph of tail pools. There are at least two copies for n≥11, across all four cases.

Suppose some nontrivial cut of root sites crosses at most two reads. At most one pool can be partly cut, because each partially cut internal cycle contributes at least two. If none is partial, the two rings already force at least four crossing reads. If one is partial, both crossing reads are used inside that pool. All full pools must be on the same side because the ring with the partial pool removed is still connected. The opposite-side portion of the partial pool then contributes an additional cross-pool read: every site has one. Contradiction.

## Small certificates

Number the sites 0,…,N−1 by lexicographic undirected edge. Each row lists a ring, then the extra links. Building these banks and deleting every pair of links verifies connectivity; every listed read shares a complete-graph vertex. n=3 has no such bank because its entire line graph has degree two.

```
4: [0,1,3,4,5,2]; [[0,4],[2,1],[3,5]]
5: [0,1,3,2,5,9,8,7,4,6]; [[0,5],[4,8],[1,7],[2,9],[3,6]]
6: [0,6,13,4,3,1,9,11,10,7,5,8,14,12,2]; [[6,8],[8,0],[7,14],[3,10],[12,9],[5,1],[2,13],[4,11]]
7: [0,5,17,7,10,9,20,16,15,3,4,13,11,6,14,19,8,18,12,1,2]; [[3,8],[8,12],[0,6],[1,14],[10,5],[13,20],[19,17],[4,16],[9,7],[18,15],[2,11]]
8: [0,2,19,26,15,10,9,22,14,7,8,21,24,12,27,6,17,16,23,18,13,20,5,3,1,4,25,11]; [[0,6],[1,7],[5,4],[2,20],[3,18],[8,9],[11,27],[12,10],[16,14],[23,22],[24,26],[25,15],[17,21],[13,19]]
9: [0,4,26,16,17,1,6,19,18,30,32,22,31,33,24,25,20,29,10,14,12,27,5,34,23,9,11,8,15,2,7,35,13,28,21,3]; [[0,2],[1,15],[5,3],[4,30],[6,24],[7,14],[9,8],[13,31],[11,32],[12,33],[10,21],[22,23],[25,29],[26,28],[17,19],[35,34],[20,16],[18,27]]
10: [0,2,28,29,23,43,34,30,12,35,40,37,36,27,26,41,16,11,33,22,15,7,1,17,24,10,9,20,31,39,42,44,38,25,19,18,21,14,13,5,6,32,3,8,4]; [[32,14],[14,42],[27,25],[36,6],[43,21],[39,40],[28,33],[7,37],[15,10],[44,8],[22,18],[17,26],[2,4],[29,16],[24,31],[30,19],[3,5],[1,23],[20,35],[34,41],[38,12],[0,9],[11,13]]
```

Decode a site relative to a fixed reference using majority path sums along any three edge-disjoint paths in the bank; their existence is the edge form of Menger's theorem. One corrupted angle read affects at most one of the paths. This attains minimum read count; it does not guarantee the length-three paths available in the full bank.

Three archive lenses: [exact circular owner audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10594-L10607) distinguishes a named owner from a scalar metric; [odd-tightener parity gap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28735-L28745) motivates isolating the odd-order defect; [fraction address versus recursive transition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55780-L55791) distinguishes the tail-pool address from the cyclic cross-pool wiring.
