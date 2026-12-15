# The terminal Pascal check is the cycle matroid of a planar series–parallel graph

**Scope.** This is the marked second-tier binary bank, with known incoming carry. It does not assert a stochastic law for primes or construct an integer carry. Inputs: the [colored terminal erasure law](two-tier-birthday-colored-erasure-law.md), the [four-column correction](https://github.com/eliottcassidy2000/math/blob/32827e6489efb9535cc50f9097938c49ee80d4b6/research/gilbreath-moving-erasure-seam-first-four-column-correction.md), [Euler's circuit recursion](https://app.slack.com/archives/C0CR5PHT4LR/p1797360954284259), and the [atlas's physical versus scalar distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/ea74bfa468ca33c2b99dadeaa8da3ad458b14b86/abstract-concepts/petersen-fifteen-rule90-physical-versus-scalar.md).

## Exact marked graph and same-label dual

Let n be a power of two and 0≤r≤n. Define P(n,r) on labeled ages 0,…,n−1 by the columns z^j modulo (1+z)^r over F₂. Start with a single loop for (1,0), or a single link for (1,1). Put m=n/2:
- If r≤m, take the graph at (m,r) and replace each edge j by parallel edges j,j+m.
- If r>m, take the graph at (m,r−m) and subdivide each edge j once, labeling the two segments j,j+m.

The cycle matroid of this graph, on the *original physical labels*, is P(n,r). Below the cut the columns are equal in each pair, so a selected pair is dependent and all other dependence is read after contraction of the labels. Above the cut, reduction modulo (1+z)^m forces each binary relation to use both or neither of every pair. The sum of the pair is (1+z)^m z^j and dividing by that factor gives the lower relation. These are exactly the parity constraints for graph cycles under uniform parallel replacement or uniform subdivision. At r=0 both sides are loops, so the conclusion also includes the degenerate case.

Moreover **P(n,r)* = P(n,n−r) with no permutation of ages**. The dual kernel is the orthogonal complement for the standard dot product. In R=F₂[z]/(z^n−1), the checking kernel is the ideal ((1+z)^r). The dot product is the coefficient of 1 in f(z)g(z^−1); (1+z)^r and (1+z^−1)^(n−r) multiply to zero in R, and the dimensions sum to n. This proves equality, including perfect seams and the rank-zero limit. In graph language this is the cycle/cut dual after swapping the roles of parallel and series, not a cyclic shift of the source addresses.

For any deterministic loss set S, the rank deficit in that loss set is the cycle rank of the retained edges of G(n,r). Equivalently S is recoverable iff its **surviving complement** spans G(n,n−r). This is exact even for dependent losses. For example r=1 gives n parallel edges (two losses fail), while r=n−1 gives one n-cycle (all n losses are needed). The two charts are exact labeled duals, not interchangeable at the same r.

## Arbitrary reliabilities and optimal repair

For independent loss rates p,q on two parallel replacements, the immediate failure probability is pq. Conditional on avoiding it, the merged loss probability is (p+q−2pq)/(1−pq); multiply the survival factor 1−pq into the answer. If pq=1, recovery is zero. For two series segments the cycle carrier is active with probability pq, with no immediate failure factor. Iterating gives a linear-time weighted recovery calculation, including repeated labels and nonuniform physical probabilities. The dual version uses independent complementary probabilities and tests spanning, not acyclicity.

Given a realized loss set S and unequal costs for rereading selected losses, a minimum-price exact repair is to keep a maximum-weight forest of the lost edges and reread all other losses. This is ordinary Kruskal on the labeled graph; the weights are saved reread costs. Thus arbitrary deterministic repair is graphic even when symmetric Marked-Poisson tests give different answers at the same total rate. With a budget on all losses rather than a given S, the minimum cost *harmful* loss is the shortest weighted circuit (equivalently the minimum weighted bond of the complementary graph). No rule on loss assignment across inequivalent colors is implied.

## Replay

Exhausted all 1,116,512 (n,r,subset) cases for n=1,2,4,8,16, comparing Pascal rank, graph rank, and the same-label dual rank of the complement. To replay, form Pascal column j with bit k set when (j & k)==k for k<r, then XOR-eliminate the selected columns. For the graph, iteratively union endpoints of the selected edges, counting successful unions. Check rank_(n−r)(S)=|S|−r+rank_r(E\S). Independently checked the circuit-size counts for all 525,333 nonempty subsets on minimal clocks through n=16. For (n,r)=(64,43), the exact distinct-age circuit counts at sizes 4,8,16 are 16,64,4096, with none at other sizes. For (64,63), the sole circuit uses all 64 ages.
