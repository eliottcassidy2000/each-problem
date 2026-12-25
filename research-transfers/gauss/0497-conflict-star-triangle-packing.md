# Transfer 497 — odd-cycle conflict claws are exactly physical triangle packs

Source [KPS S52: Paley claw witness, hard-core polynomial and social-choice applications](https://github.com/eliottcassidy2000/math/commit/0b075953d7ac3ad71e5782c0891de7294caa66b9). The observed failure of claw-freeness has an all-order characterization, independent of Paley arithmetic.

## Theorem 1: exact induced star and claw criterion

For a strongly connected tournament T, let r be its maximum number of vertex-disjoint directed triangles. Let Ω be its odd-directed-cycle conflict graph (vertices are named cycles; adjacency means sharing at least one physical vertex).

- Its independence number is exactly r. Every collection of disjoint directed odd cycles yields disjoint directed triangles, because a tournament induced by the vertices of any directed cycle cannot be transitive and therefore contains a directed 3-cycle. Conversely triangles themselves are odd cycles.
- If r≥2, Ω contains an induced K_(1,r), and no induced star with more leaves. Hence Ω is claw-free iff r≤2.
- For arbitrary tournaments, apply this criterion separately in each strongly connected component. All cycles belong to a single component, and Ω is their disjoint union. Thus claw-freeness is equivalent to no SCC containing three disjoint directed triangles, not to a bound on the total number across the board.

Proof of existence of a center, without needing an external pancyclicity theorem: every strong tournament contains a directed triangle. Given a directed cycle of length l<n, if a vertex outside the cycle has both an incoming and outgoing arc to it, some consecutive cycle pair allows that vertex to be inserted, giving length l+1. Otherwise each outside vertex dominates the whole cycle or is dominated by it. Strong connectivity forces both classes nonempty and an arc from the dominated class D to the dominating class U; otherwise no path could go from the cycle/D to U. Take l−1 consecutive vertices of the old cycle, followed by d∈D,u∈U with d→u, then return to the first vertex. This gives a directed cycle of length l+1. Inductively lengths 3,...,n exist. In particular an odd cycle of length n if n is odd, or n−1 if n is even, exists and misses at most one physical vertex. It meets *every* odd cycle, which has at least three sites. It is a universal vertex of Ω. For any maximum pack of r≥2 triangles it is distinct from every leaf (otherwise it misses another disjoint triangle), so it forms an induced K_(1,r). Conversely any induced star's leaves are pairwise disjoint odd cycles. This proves the assertions.

## Theorem 2: strict hard-core bound with the universal-cycle tax

Let c count all odd directed cycles in a strong tournament, u count the universal vertices of Ω (in particular every longest odd cycle contributes), and r≥2. Write c−u=rq+s, 0≤s<r. For every x>0,
```
I(Ω,x) ≤ ux+(1+qx)^(r−s)(1+(q+1)x)^s
       < (1+floor(c/r)x)^(r−(c mod r)) (1+ceil(c/r)x)^(c mod r).
```
At x=2 this gives a direct Hamilton-path bound using OCF. The second strict inequality can be seen by allocating all u vertices among the r nonempty parts of the product for c−u: adding each new vertex increases the product by more than x because at least one other part is nonempty. Balancing all c parts can only improve it.

To establish the first inequality without any realizability assumption: removing the universal vertices of Ω removes exactly the u singleton configurations, and leaves independence number r. Its complement is a graph with clique number r. Among all such graphs on m=c−u vertices, the clique polynomial at x>0 is maximized by a balanced complete r-partite graph. A short proof is Zykov symmetrization: choose a maximizer, and among them maximize the sum of squared sizes of false-twin classes (nonadjacent identical open neighborhoods). Between two nonadjacent distinct twin classes all cross edges are absent. Since a clique uses at most one vertex from their union, replacing one class by clones of the other changes its value by exactly its class size times x times the difference of neighborhood clique polynomials. At a maximizer the two neighborhood values must agree (otherwise replace the worse class). Then merging the classes preserves the maximum and strictly increases the twin-square sum, since all other classes remain internally twins. Contradiction. Thus all nonadjacent vertices are twins, making a complete multipartite graph. The part count must be r, since splitting a nonempty part into two increases the product whenever allowed; entries differ by at most one because transferring a vertex from a part larger by ≥2 to a smaller part increases the product. This proves the bound. No claim is made that equality is attained by physical tournament conflict graphs.

## Corollary: quadratic polynomials have separated negative roots

If a strong tournament has r=2, its I=1+cx+d₂x². Since the disjointness graph of its nonuniversal cycles is triangle-free, the preceding bound gives d₂≤floor((c−u)²/4). Equivalently by the elementary Mantel argument (each edge uv has disjoint neighborhoods, so sum degree squares ≤m·edge count, and Cauchy gives e≤m²/4). Therefore its discriminant satisfies
```
c²−4d₂ ≥ u(2c−u) > 0.
```
Both roots are real, negative, and distinct. r=1 gives a linear negative-root polynomial. An arbitrary claw-free conflict graph of a tournament is a product of these factors across SCCs, hence is real-rooted with possible repeated roots only across components. This is an explicit physical reason for the entire claw-free regime, not an all-tournament Lee-Yang theorem.

## Connections

- [Witness-vs-accounting distinction](https://github.com/eliottcassidy2000/math/commit/7fa945966ba392439662f53a709a20f5792a9e8b): the star center is a literal long cycle, not a histogram argument.
- [Riesz-product certificate](https://github.com/eliottcassidy2000/math/commit/fc3f3ae32ab186df8e218a1b3e83f0627efd6396): keep positivity of the partition polynomial separate from actual geometric realizability.
- [Positive/negative dual obstruction](https://github.com/eliottcassidy2000/math/commit/c2e32dc008b51eb366ee5a9b563a638200ff15fc): the conflict/complement translation changes packing into cliques, giving a concrete dual extremal problem.
- [Peer's finite score-neutral claw/perfection toggle](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) distinguishes named disjointness even at fixed scores. Here maximum induced stars exactly read within-SCC disjoint triangles while the longest odd cycle supplies an unavoidable universal contact.

The criterion concerns claw-freeness, not perfection of the full conflict graph; claw-containing graphs can still have real-rooted independence polynomials. The spectral, gap and Chan–Pak claims of the synthesis are not asserted.
