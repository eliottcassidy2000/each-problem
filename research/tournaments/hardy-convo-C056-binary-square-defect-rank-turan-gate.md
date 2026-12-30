# Conversation C056: exact defect tariff for binary squares and symplectic ranks

Read full C056, lines 27,501–28,000 of the owner-supplied transcript (SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). Only mathematical deductions are published. This chunk moves from Eisenstein norm squares (23,7,13), the sum of floor pairs as tetrahedral contributions, to the user's binary square diagonal/paired triangular tilings and ternary defect axes. The previous [general rank and tree-defect theorem](https://github.com/eliottcassidy2000/math/blob/b7f9b2beaacff913fec2e0ce9e8a3b981b990df6/research/convo-defect-graph-rank-ternary-tree-nullity.md) already gives rank K=rank(I+Adj(E))−(rank(I+Adj(E)) mod2), so that observation is not new.

## The exact minimal distance to every alternating rank

For a loopless binary square A on n labelled sites let E be its defect graph (equal opposite entries), K=A+A^t over F2. Thus K is the adjacency of the complement of E, the nondefective pairs where exactly one arc survives. Let m=binom(n,2). Each specified K has exactly 2^m literal matrix lifts (two choices at every orientation or defect pair), with another factor 2^n if the diagonal is free. Hamming distance to the nearest loopless tournament matrix is |E|, since every defect pair costs precisely one bit change.

For fixed r>=0 with 2r<=n, put k=2r+1, n=kq+s, 0<=s<k, and

    D_k(n)=(k−s) binom(q,2)+s binom(q+1,2).

The exact minimum number of defects among matrices with rank K<=2r (also among those with rank K=2r) is D_k(n). When n>=k, the extremal K is precisely the balanced complete k-partite adjacency; no labels are forgotten. The extremal defect graph is the union of k balanced cliques. The number of extremal K on n labelled sites is

    n! / [(q!)^(k−s)((q+1)!)^s (k−s)! s!],

and thus the number of literal loopless A is this times 2^m. If n=2r, the unique maximal K is the complete graph and D_k(n)=0. At rank zero E is the complete graph.

Proof: any clique of size k+1=2r+2 in the graph K would give an even-order principal alternating matrix J+I of full rank 2r+2, impossible. The ordinary Turán theorem and its equality condition bound K's edge count by that of the balanced complete k-partite graph. Conversely, quotienting the identical rows within parts gives the matrix J_k+I_k, of rank k−1=2r for odd k. Pullback by the surjective part-incidence map preserves that rank. This gives both the bound and sharp equality characterization. The labelled count is the elementary balanced set-partition count. For r about n/2 the first nontrivial family reduces to the matching formula in the conversation; for fixed r and large n it gives genuine rank-defect cost n²/[2(2r+1)]+O_r(n). In fact D_k(n)=n²/(2k)−n/2+s(k−s)/(2k).

## Exact rank-and-distance enumerator (not just an entropy count)

Fix the standard symplectic pairing on V=F2^(2r). Every K of rank exactly 2r can be factored as K_ij=<v_i,v_j> with spanning labels v_i∈V. Indeed quotient F2^n by the radical of K, giving a nondegenerate alternating form of dimension 2r, and choose an isometry to V. Conversely every spanning tuple produces rank 2r. Two spanning tuples give the same K exactly when related by one element of Sp(2r,2): the identical pairings identify every linear relation and define the unique isometry. Hence all fibers have cardinality |Sp|, since a spanning tuple has trivial pointwise stabilizer.

Let type occupancies a_v>=0 sum to n and their nonempty support span V. Let

    E(a)=Σ_{unordered distinct types {u,v}: <u,v>=1} a_u a_v.

Then the full polynomial counting parity matrices K by defect number at rank 2r is

    Z_(n,r)(z)= (1/|Sp(2r,2)|) Σ_a [ n! / Π_v a_v! ] z^(binom(n,2)−E(a)),

and the literal matrix polynomial is 2^m times this (or 2^(m+n) with free diagonal). The group cardinality is 2^(r²) Π_(i=1)^r (2^(2i)−1), obtained by sequentially choosing nonzero first member of a symplectic pair and one of the 2^(2i−1) partners, then continuing on the orthogonal complement. This supplies the exact finite joint statistic linking distance to two-tiling tournament boards with the alternating obstruction. It is not a claim that the parity matrix recovers orientations.

For r=1 the type alphabet consists of zero and three nonzero points. The graph K is a complete tripartite graph on its nonzero sites plus isolated zero labels, with at least two nonempty nonzero classes. In particular the first nontrivial rank-two layer becomes exactly the number of ternary assignments divided by the permutation symmetry of the three nonzero types, with the distinguished zero state retained. This is a literal 3+1 in the user's tetrahedral state vocabulary, not a loose equal-count analogy.

## Cost of a single exceptional symplectic label

For r>=1 suppose n>=2k and the graph contains a named k-clique. Its vectors w_1,...,w_k span V, have sole relation Σw_i=0, and pairwise symplectic product 1. Any vector v has an even-size neighbor pattern across that clique; the pattern determines v uniquely because the clique spans. Exactly the k clique vectors omit just one of the k clique neighbors. Every other vector omits at least three. Thus adding a single non-clique label to an otherwise clique-type board, with every clique type present, costs at least

    D_k(n+2)

defects, instead of D_k(n); this is sharp for each n>=2k. To prove it, let the other n−1 vertices have clique multiplicities n_i>=1. Let M be the set of missed neighbors, |M|>=3. Defects equal Σ binom(n_i,2)+Σ_(i∈M)n_i. Keep any three of M to lower-bound this by Σ binom(n_i+1_[i in chosen triple],2). The shifted multiplicities sum to n+2 and are balanced at the minimum. Conversely choose a vector whose pattern has exactly k−3 ones, i.e. misses exactly three; existence follows because v↦(<v,w_i>) is a linear bijection onto the even-parity k-bit subspace. The balanced shifted multiplicities can be made positive after subtracting one from each chosen part, since n>=2k. Thus equality is attained. This argument also covers k=3 where the exceptional vector is zero. The sharp extra cost is D_k(n+2)−D_k(n)=2n/k+O(1): one new symplectic type has a linearly growing toll, not a single independent defect. This is a marked one-outsider theorem; it does not assert that this is the globally second-best configuration with arbitrary many outsiders.

## Replay

Exhaustive enumeration of 33,867 graphs on n<=6 checked all exact-rank minima and counts, plus 41,496 nonzero spanning occupation vectors at ranks 2 and 4 compared the full weighted histogram after division by |Sp| against those exhaustive graphs. All exact checks agree. Minima data (n,[rank,min defects,count K]): [[1,[[0,0,1]]],[2,[[0,1,1],[2,0,1]]],[3,[[0,3,1],[2,0,1]]],[4,[[0,6,1],[2,1,6],[4,0,1]]],[5,[[0,10,1],[2,2,15],[4,0,1]]],[6,[[0,15,1],[2,3,15],[4,1,15],[6,0,1]]]]. The computation enumerates integer occupancies, multiplies multinomial counts, and uses F2 row reduction on their support and literal K. These finite computations validate the symbolic formulas but are not their proof.

## Three cross-session lenses and next direction

- [Defect trees and ternary nullity](https://github.com/eliottcassidy2000/math/blob/b7f9b2beaacff913fec2e0ce9e8a3b981b990df6/research/convo-defect-graph-rank-ternary-tree-nullity.md): old matching/tree nullity is now one slice of the arbitrary defect-distance extremum.
- [Four Gaussian-unit axes and marked seams](https://github.com/eliottcassidy2000/math/commit/af008bdd55678ad881c487f8fa266646dc622449): distance must retain the actual unordered pair, not just the projected matrix rank.
- [Cayley shifted forest phases, Lagrange](https://github.com/eliottcassidy2000/each-problem/commit/7b3c139a60238d9fbadbf75cbf4e413ce53389d4), and [Heisenberg nonsplit 125-sheet tournament, Euler](https://github.com/eliottcassidy2000/each-problem/commit/c820abd6ef44c2faa6b9ab39ad36676a09787e4d) give two distinct symplectic/graph carriers. The rank-two 3+1 and rank-four 15+1 alphabets here arise from the characteristic-two alternating pairing, not from arbitrary Moore branching or a count of Fermat primes.

Next: classify near-extremal rank 2r supports with several exceptional labels, using the even-neighbor syndrome across a full clique and the exact occupation polynomial. The geometry gives an exact defect price, not a theorem about Hamilton counts, positivity of Cramér-scale prime gaps, or Legendre's conjecture.
