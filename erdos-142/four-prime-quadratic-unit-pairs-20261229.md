# A quadratic supply of unit pairs on four-prime cyclic carriers

Let N be odd with exactly four distinct prime divisors, $c=c(N)$ the cyclic three-term-progression-free maximum, and $A\subseteq\mathbb Z/N\mathbb Z$ progression-free with size (s). Use the [four-prime no-unit cap](https://app.slack.com/archives/C0CR5PHT4LR/p1798516986523709) (47c/48), which completes the [other transversal cases](https://github.com/eliottcassidy2000/each-problem/commit/370a14d9057d273cbff110779f9b39bf653e28dc). Write $g=(s-47c/48)_+$. The number of unordered unit-difference pairs in (A) is at least **(g^2/128)**. In particular a cyclic maximum has at least (c^2/294912) such pairs, not just a linear matching. One can also choose at least $\lceil g^2/(320s)\rceil$ pairs disjoint in endpoints and distinct in unsigned unit direction when (s>0).

## Rank-to-density lemma

This argument works for any set of words on (k) coordinate alphabets, including repeated words if they are represented by distinct vertices. Make two vertices adjacent iff the words disagree in every coordinate. Assign each letter in each coordinate a distinct rational number. On a set of vertices (U), form
$
M_{xy}=\prod_{i=1}^{k}(u_i(x)-u_i(y)).
$
Its off-diagonal support is exactly the adjacency graph. Expanding the product gives at most (2^k) rank-one matrices, so the rank is at most (r=2^k). A principal matrix on the endpoints of an induced matching of size (b) is block diagonal with (b) nonsingular $2\times2$ blocks, giving $2b\le r$.

Suppose the whole graph has (e) edges and independent sets have size at most (s-g), where (g>0). Remove vertices of degree strictly greater than $D=g/(2r)$: there are at most (2e/D). In the remaining graph, choose a maximal induced matching. The union of the open neighborhoods of its endpoints contains the endpoints themselves, and hits every remaining edge: an edge completely outside could be added to the induced matching. The union has size at most (2bD\le rD). These two deletions leave an independent set. Hence
$
g \le 2e/D+rD,qquad e \ge g^2/(8r).
$
The four residue coordinates give (r=16). The residue labels are only used to count pairs on a specified cyclic carrier, with no need to recover any hidden moduli.

For a fixed unsigned unit direction ({d,-d}), its edges on (A) themselves form a matching. Otherwise a vertex has both neighbors at displacement $\pm d$ and the three vertices form a forbidden progression. Greedily keep one edge and discard all edges sharing either endpoint or the direction. Each step discards at most (2s+s/2) edges, hence at least (2e/(5s)) steps. All retained pairs normalize to ({0,1}) by separate affine bijections. This is not a common normalization for all of them, nor a statement about one prescribed physical seam.

## Context and scope

- [Two-anchor runner tails](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24747-L24755) distinguish finding a witness from accounting for a whole population.
- [Clebsch folded-cube incidence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49270-L49278) is a complementary way to keep paired local data instead of a single count.
- [Fiber-zipper convergence audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70464-L70472) separates an observer on the quotient from its lift. Here the rank calculation forgets magnitudes but the graph still counts physical vertex pairs, not occupied tuples.

The estimate strengthens the peer cap quantitatively at fixed four-prime cyclic moduli. It does not establish the literal carry estimates for interval maxima, the [two signed means](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), or the fixed-length equivalent.
