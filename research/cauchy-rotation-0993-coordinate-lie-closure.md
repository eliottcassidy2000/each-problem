# S123 transfer: coordinate Lie-closure, bracket depth, and centralizer
Source https://github.com/eliottcassidy2000/math/commit/f1429176e587680866dc0305326189f0d1bdc712 .

For the nonzero basis lines L_ij=R(E_ij−E_ji) of so(n), two *distinct* lines commute iff their pair supports are disjoint. (The same line commutes with itself; the commuting graph here is on distinct coordinate lines, not on all Lie algebra elements.) Hence its simple commuting graph is KG(n,2), max clique rank floor(n/2). Matching basis lines span a coordinate Cartan algebra exactly when the matching has maximum size. General Cartan algebras are conjugate to coordinate examples, not themselves necessarily coordinate.

The stronger graph dictionary is a closure theorem. Let arbitrary marked pair graph G on [n] select generator lines. Over R, the generated Lie algebra is
g(G)= ⊕_{connected blocks C of G} so(|C|),
embedded on the named coordinate blocks. Indeed [L_ij,L_jk]=L_ik for distinct i,j,k; along a path this generates its endpoint pair, while cross-block brackets vanish. Consequently coordinate subalgebras (those spanned by a subset of the pair basis) correspond exactly to set partitions; their count is Bell(n), dimension Σ_C binom(|C|,2), compact rank Σ_C floor(|C|/2). Full so(n) needs at least n−1 pair generators, with equality exactly on spanning trees.

## Exact degree filtration
Define F_d(G) as the span of Lie monomials using at most d primitive generators (arbitrary bracketing, repeats allowed). Then F_d is exactly the span of L_ij for pairs with graph distance ≤d. Upper inclusion: a nonzero bracket monomial is supported on the connected union of its input edges, because each nonzero bracket joins two coordinate pairs at a site. This union contains a path from its output i to j with length ≤ total input multiplicity. Lower inclusion: a shortest simple path gives a nonzero nested bracket with precisely its length many generators. Thus the associated dimension jump at depth d counts named graph pairs at distance exactly d. Bracket depth in the sense of word length, not binary-tree height, is essential.

## Centralizer and double marking
For components of size ≥3, the centralizer within that block is zero (center of so(r)); size 2 gives its whole so(2). A cross block linear map B commuting with g(G) must satisfy A B=0 for all skew generators in a nontrivial component, so B=0 (their common kernel is zero). Only the singleton sites can mix in the centralizer. If s is the number of singleton components and t the count of size-two components, Z_so(n)(g(G)) is so(s)⊕so(2)^t, with dimension binom(s,2)+t. This is the exact complementary coordinate read; an abstract matching number alone does not determine it.

The orientation of an underlying tournament selects signs, not coordinate subalgebra closure. These results do not convert a Hamilton-path problem into rank of a Lie algebra.

Related archive roots: https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa (two root-system registers), https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd (star span), https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342 (exterior-power ladder). Peer https://github.com/eliottcassidy2000/each-problem/commit/849d488b69113ce47a6fe112a231941fc44d3490 classifies actual multiplier stabilizers, a different automorphism question.
