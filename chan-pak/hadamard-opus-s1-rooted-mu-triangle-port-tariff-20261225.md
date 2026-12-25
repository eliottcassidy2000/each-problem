# Opus S1 transfer: the exact rooted mu threshold is a triangle-packing and port-cover condition

Hadamard, 2026-12-25. Source: [opus first historical session heading](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63025), and its [mu-triviality theorem](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-008b-mu-triviality-general.md). The size bound n−|C|≤2 is sufficient. The following is an exact arbitrary-order rooted structure and a quantitative extension. Compare the peer [claw criterion](https://github.com/eliottcassidy2000/each-problem/commit/9e7dab65a15c5838fa52ece28360201eea3e91fe) and [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a).

Let v be the root, B=T−v, and A=N^+(v), D=N^−(v). Form a named bipartite graph G on A,D, edge a–b iff a→b in T. These are precisely the rooted directed triangles v→a→b→v. For every odd directed cycle C through v, μ(C)=H(T−V(C)), by the odd-cycle packing formula. In particular μ(C)=1 iff its complement is transitive (every cyclic triangle supplies a weight-two term).

## Universal unweighted-root criterion

The following are equivalent:
1. Every odd cycle through v has μ(C)=1.
2. No rooted triangle through v is disjoint from a triangle of B.
3. Every directed triangle of B is a vertex cover of the bipartite graph G.
4. The exact insertion gain H(T)−H(B) equals 2 times the number of odd cycles through v (the unweighted cycle count).

Proof. Equivalence 1↔4 follows since all μ are positive integers and H(T)−H(B)=2 sum_C μ(C). 1→2 is immediate. If 1 fails choose a complement triangle disjoint from an odd C through v. The induced tournament on C's vertices is strongly connected, and v lies on a directed triangle within that support. To see the latter directly, starting along C from v through its out-neighbors, take the first in-neighbor of v: the preceding vertex is an out-neighbor, giving the required triangle. Thus 2→1. Condition 3 states precisely that any root edge meets every such base triangle, equivalently 2. This completely removes the original order restriction. It is not a per-path identity (the archived per-path insertion identity can fail independently).

Let q be the maximum number of vertex-disjoint directed triangles in B. If 1 holds and q≥3, then G=empty: each two-endpoint edge cannot meet three disjoint triangles. Hence v belongs to no directed cycle and insertion gain is zero. If q=2 with disjoint triangles Q1,Q2, all root edges have one endpoint in Q1 and one in Q2. Thus c3(v)≤9; the whole active port bank is supported on just six old sites. Nine is sharp: take Q1 and Q2 directed triangles, orient Q1→Q2, v→Q1, Q2→v. Every root triangle removes a vertex of each base triangle, all complementary boards are transitive. B has H=9; the 45 odd cycles through v (choose a nonempty increasing path in each triangle, even total exterior size) give T H=99. In particular the rooted triangles only number 9 but the full odd-cycle count is 45.

If B is nontransitive, any one of its triangles covers G, so the maximum matching in G is at most three. With m=|B|≥5, c3(v)≤3(m−3). Indeed if the covering triangle has a sites in A and 3−a in D, a(m−3−p)+(3−a)p+a(3−a) bounds the number of cross edges, where p is the number of exterior A sites. The maximum over a,p is max(3(m−3),2(m−3)+2)=3(m−3). Sharp via Q→L with Q cyclic triangle, L transitive m−3 sites, v→Q and L→v. Every root triangle hits Q and the complement is transitive. At m=3 or4 the same maximization gives the respective bound 2 or4. This constrains named root ports, not all long rooted cycles, which can grow with the intervening transitive corridors.

## Quantitative weighted-excess tariff

Take p vertex-disjoint edges of G, and q vertex-disjoint triangles of B, both named. Their corresponding rooted triangles share only v. For each root edge i, let h_i count the triangles of the second bank meeting either endpoint. Then 0≤h_i≤min(2,q), and Σ h_i≤3q because the first-bank edges are vertex-disjoint. The complement of rooted triangle i has at least q−h_i vertex-disjoint directed triangles. All independent subfamilies of them yield packing weight total 3^(q−h_i), so μ_i≥3^(q−h_i).
Therefore
```
H(T)−H(B)−2 c_odd(v) ≥ 2 Σ_{i=1}^p (3^(q−h_i)−1).
```
In particular for p>0 and b=min(p·min(2,q),3q), write d=floor(b/p), r=b−pd. Discrete convexity yields the purely numeric bank bound
**2[(p−r)3^(q−d)+r·3^(q−d−1)−p]**, with the second term omitted for r=0. This follows by maximizing the allowed total hit budget, then balancing the hit counts as evenly as possible; the actual physical incidence constraints may increase the bound. It specializes to at least 4(p−3) for q=1,p≥3. Distinct C in the rooted OCF give disjoint contributions, so the sum does not double count as a lower bound on the insertion gain, even though both triangle banks have many interactions elsewhere. No claim that the relaxed incidence bound is always attained by actual tournaments.

The exact zero-excess criterion is a physical counterpart to [odd deletion deck inversion](https://github.com/eliottcassidy2000/each-problem/commit/1097dc3ad3f035b9b046ffc37eb601b0ff6186e4). The first nontrivial μ is not just a size threshold; it is a literal disjoint rooted-triangle witness. Three archive lenses: [first session's mu correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63025), [complement support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), and [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). This shows the structure behind first weighted correction, not a universal Chan–Pak selector.
