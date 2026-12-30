# S82: automorphism-even graph Walsh equivalence and odd stabilizer product

Source session https://github.com/eliottcassidy2000/math/commit/3d96ffb086092bdaaa62b86fd8d51fa4404759b0 correctly distinguishes even-degree graphs from Andersson's orientation-sign-even graphs. Primary equinumerosity theorem: Royle, Praeger, Glasby, Freedman, Devillers, https://arxiv.org/abs/2204.01947v2. The following integral linear equivalence refines their count. It is not a set-theoretic natural bijection.

Let m=binom(n,2). Fix reference orientations of the m edges of the complete labeled graph. Tournaments are sign vectors x in {+1,-1}^m. For an edge subset G, the Walsh character is chi_G(x)=product of x_e for e in G. Vertex permutation acts on the edge coordinate by permutation and possible sign reversal. Thus the Walsh matrix W conjugates the tournament permutation module to the signed edge-subset permutation module: the action on a basis G multiplies by the product of reversal signs on its selected edges. This sign, restricted to Aut(G), is exactly the Andersson character.

A signed orbit has a nonzero invariant over Z iff its stabilizer sign is trivial (over any field of odd characteristic the same statement holds); in that case an invariant basis vector is the signed orbit sum with coefficients +/-1, uniquely up to overall sign. Thus the unsigned tournament orbit sums and the signed even-graph orbit sums are integral invariant-lattice bases. The ordinary equinumerosity follows because W^T W=2^m I and W intertwines both actions, yielding an isomorphism over Z[1/2].

## New refinements

Converse on tournaments is x->-x. On chi_G it acts by (-1)^|G|. Hence if E_even and E_odd count automorphism-even graph classes with even and odd edge cardinalities, respectively, T the tournament count and SC the self-converse tournament count, then
    T=E_even+E_odd,
    SC=E_even-E_odd.
In particular the number of unordered pairs of non-self-converse tournament classes is exactly E_odd. The graded dimensions also give precisely the adjacency eigenvalue m-2k multiplicity on the invariant (weighted) arc-flip cube quotient, as the number of automorphism-even graphs with k edges, not the even-degree graph count.

More strongly, let t_i be the size of tournament orbit i and g_j the size of even-graph orbit j, with a=T classes. In the integral invariant bases let M be the restriction matrix for W. Coefficients are integers: W sends a signed orbit sum to a function constant on tournament orbits. Likewise W^T maps the reverse integral invariant lattice, and the product of the two restricted matrices is 2^m I_a. Therefore det(M) is a signed power of two, and the restricted Smith factors are all powers of two. Ordinary Walsh orthogonality gives
    M^T diag(t_i) M = 2^m diag(g_j).
Taking determinants and substituting orbit sizes,
    det(M)^2 = 2^(ma) product_i |Aut(T_i)| / product_j |Aut(G_j)|.
Taking odd parts yields the exact product identity
    product_i |Aut(T_i)| = product_j oddpart(|Aut(G_j)|),
since tournament automorphism groups have odd order (an involution would swap two vertices and reverse their connecting edge). This is a global stabilizer constraint despite the lack of an automorphism-preserving bijection. The determinant exponent is [ma-sum_j v2(|Aut(G_j)|)]/2, an integer. For arbitrary vertex permutation subgroups the same argument gives equality of odd parts, even when the groups are not full symmetric groups. It also identifies the obstruction to an integral or characteristic-two Walsh isomorphism.

## Replay

Enumerate graph subsets and tournament orientation masks at orders 2,...,6. Adjacent vertex transpositions generate every orbit. On graph subsets retain the signed traversal: if two paths to the same mask give opposite signs, the orbit is odd; otherwise record its orbit size and edge count. On tournament masks the same permutation includes the additional reversal XOR; test whether the complement mask lies in its orbit. Products use integer orbit stabilizer sizes n!/orbit_size. Results (n,T,E_even,E_odd,SC,odd-stabilizer-product):
2,1,1,0,1,1
3,2,2,0,2,3
4,4,3,1,2,9
5,12,10,2,8,405
6,56,34,22,12,119574225.
Every identity holds. The proofs are all-order and do not use this census as induction. The Smith exponent identity does not identify every individual elementary divisor. The original paper's natural bijection question remains open.
