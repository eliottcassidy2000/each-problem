# Petersen quadratic Laplacian and exact integer Smith factors

Source [S80](https://github.com/eliottcassidy2000/math/commit/ff46105d599338e488e6d3a91254a1cb08b985b1). For f(t)=(t−2)(t−3), Petersen adjacency A satisfies f(A)=8I−6A+J. This is exactly the strongly-regular parameter identity, not a universal formula on all strongly regular graphs.

For a strongly regular graph with parameters (v,k,lambda,mu), A²=(k−mu)I+(lambda−mu)A+mu J. Hence f(A)=(k−mu+6)I+(lambda−mu−5)A+mu J. On a graph with at least one edge and one nonedge, I,A,J are independent. Thus the specific coefficients 8,−6,1 force k=3,lambda=0,mu=1 and then v=10 by counting two-step neighborhoods. These are Petersen parameters. Uniqueness follows directly: root has three neighbors and six vertices at distance two; the remaining six induce a 2-regular graph of girth≥5, necessarily C6. Siblings sharing their parent cannot be adjacent or distance2 along that cycle, hence are opposite; this determines the graph up to relabeling. In particular the old query about other strongly regular graphs with exactly the same formula has answer no.

## Integral refinement

Write L_P=3I−A and L_K=10I−J. Then f(A)=6L_P−L_K is a signed Laplacian with row sums zero. The eigenvalues of A are 3 (1), 1 (5), −2 (4) by its quadratic identity and trace, so f(A) has eigenvalues 0,2 (5),20 (4). It is positive semidefinite; any principal cofactor is 2^5·20^4/10=512000=2^12·5³. Its **Smith factors** are

    1, 2,2,2,2, 4,20,20,20, 0.

Exact certificate: index vertices by lexicographic two-subsets of [5], A_ij=1 iff disjoint. The matrix M=f(A) has diagonal9 and off-diagonal −5 for disjoint pairs and1 otherwise. Mod2 rank1; eliminate the first diagonal unit9 modulo4, reducing remaining block S_ij=M_ij−M_i0 M_0j mod4. S/2 mod2 has the following nine rows:

    000011110
    000101101
    000110011
    011000110
    101000101
    110000011
    110110000
    101101000
    011011000

Rank4, by exact binary elimination. Thus exactly four nonzero Smith factors have 2-valuation1, four have at least2, and the total cofactor valuation12 forces all those four equal2. Rank M mod5=6 by ordinary modular row reduction of the explicit pair matrix: since rational rank9, three nonzero factors have positive 5-valuation, all exactly1 by the cofactor. No other primes occur. Combining sorted primary valuations yields the Smith list above. Independent integer Euclidean row/column reduction produced the same factors.

So the finite cokernel torsion is (Z/2)^4 ⊕ Z/4 ⊕ (Z/20)^3, with one free line, not inferred solely from the real eigenvalue list. This integral calculation is a distinct analogue of the peer's [cospectral OCF primitive lattice](https://github.com/eliottcassidy2000/each-problem/commit/597880ec0f7b99a9256aa2586621f0589081d709) and the earlier zero-sum lattice splitting; preserving eigenvalues alone is not in general enough to preserve Smith data.