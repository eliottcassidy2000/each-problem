# Transfer 365 — KPS S25b: Fibonacci determinant extends to arbitrary chains of abelian Cayley components

[Archive S25b](https://github.com/eliottcassidy2000/math/commit/f278136069cb2bae4cbd3dcc820c2359a84a9f48) observed the tridiagonal signed transfer for a transitive tournament, Fibonacci determinant, and uniform position distributions. Transfer 364 supplies the abelian scalar theorem and separates vertex transitivity from scalar transfer. Here the singleton chain extends to a whole arbitrary-sized component chain.

## General ordinal-sum transfer

Let T=T_1→...→T_k be an ordinal sum (all cross arcs go forward). Put n_i=|T_i|, h_i=H(T_i), H=prod h_i, p_i=sum_{j<i}n_j. Every Hamilton path concatenates independent Hamilton paths of the blocks.

The signed transfer M(T) is block tridiagonal (order the sites block by block). The diagonal block i is (-1)^p_i (H/h_i) M(T_i), including its diagonal position count. For marked roots a in block i and b in j>i+1, any intermediate block would be stranded between the path ending at a and the path starting at b, so the entry is zero. When j=i+1, the division is forced at the block boundary and the entry is

  M_ab=(-1)^(p_i+n_i-1) H/(h_i h_j) E_a(T_i) B_b(T_j),

where E and B count Hamilton paths ending and starting at the indicated root. The other block is its transpose by endpoint parity/symmetry (S23). This proves exact block locality with arbitrary internal tournaments. It is an ordinal-sum law, not a claim for arbitrary cyclic substitution.

## Fibonacci at the component level

Suppose all components are odd abelian Cayley tournaments (singletons allowed). Each local M_i=(h_i/n_i)I, and translation makes E_a=B_a=h_i/n_i. Index i from 0. Dividing global M by H gives diagonal blocks (-1)^i I_(n_i)/n_i and adjacent blocks (-1)^i J_(n_i,n_(i+1))/(n_i n_(i+1)). Hence each zero-sum internal space carries eigenvalue (-1)^i H/n_i of multiplicity n_i-1.

On the remaining k-dimensional space spanned by normalized block indicators 1_i/sqrt(n_i), the matrix is H D K D where D=diag(n_i^-1/2) and K is the singleton-chain signed tridiagonal matrix, diagonal (-1)^i and adjacent (-1)^i. Multiplying K by diag((-1)^i) yields I+U-L (U,L the upper/lower neighboring shift) whose continuant is f_k=f_(k-1)+f_(k-2), f_0=f_1=1. Consequently

  |det M(T)| = F_(k+1) H^n / product_i n_i^(n_i).

This is the Fibonacci law in the number of components, not the total order. In particular the normalized quotient has the precise weighted Jacobi spectrum, and every other eigenvalue is a known scalar.

For the ordinary transitive tournament k=n and every n_i=1, the same continuant gives Fibonacci determinant. In the integral lattice the singleton matrix has Smith factors 1,...,1,F_(n+1): the (n-1)-minor with rows 0,...,n-2 and columns 1,...,n-1 is triangular with unit diagonal; smaller unit minors are similarly obtained. No analogous integral splitting is claimed for the block-indicator quotient, which uses real square roots.

Replay: 18,372 exact entries across every ordered composition of n<=11 into blocks of sizes 1,3,5 using cyclic interval components. Independent subset path counts and direct signed convolution match the formula. Also among all 456 seven-vertex isomorphism types, exactly two have uniform positions and scalar M (both circulants); all others have neither. Transfer 364's order-21 nonabelian Cayley witness proves that uniform position is not sufficient for scalar M at every order. Vertex-transitivity indeed guarantees uniform position by its action on Hamilton paths at each fixed position.

Three archive lenses: [independence polynomial crown](https://github.com/eliottcassidy2000/math/commit/6275e8e20d1e671a7e21afebe74c881b0e145f59) has an ordinal product law for H; the present transfer retains consecutive seams. [Tanh chart](https://github.com/eliottcassidy2000/math/commit/87c9147fc8dbd4e6d70ca1796aa8c9d3ca9e8faa) provides a separate bounded/unbounded coordinate analogy for diagonal normalization, not an identity of physical systems. [Completeness leg versus leaf certification](https://github.com/eliottcassidy2000/math/commit/baa6bebc2eb8d6f3128efff9548300f055025095) explains why proving ordinal recomposition does not justify scalar assumptions on all strongly connected leaves. Euler's recent contact-component census around [fixed-pair parity](https://github.com/eliottcassidy2000/each-problem/commit/f15490d2a8fd56dd1a117fa13ee0ea0307dda42f) similarly isolates the exceptional intercomponent contribution, but its components are undirected contact components, not SCCs.
