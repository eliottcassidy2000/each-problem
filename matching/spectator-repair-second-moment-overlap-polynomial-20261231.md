# Exact spectator-repair second moment

Following [Shannon's Polya length law](https://github.com/eliottcassidy2000/each-problem/commit/5deca244ebac6a1e3b25c4bcd3bf3e1ee02b9ba4), write k coarse edges, h spectators, A=k+1/2, n_i extras. Let R,S be two minimum repair sets of the same cardinality r, intersecting in j named edges. Their physical lift multiplicities are products L_i=1+n_i. The product for the two repairs has r+r-2j singly occurring factors L_i and j squared factors L_i². In the falling-factorial basis in n,
L=1+(n)_1, L²=1+3(n)_1+(n)_2.
The joint Dirichlet-multinomial factorial moment for specified indices of orders d_i is (h)_(sum d_i) prod d_i! / A^overline(sum d_i). Therefore
E[prod_R L_i prod_S L_i] = sum_{d=0}^{2r} [z^d] (1+z)^{2r-2j}(1+3z+2z²)^j · (h)_d/A^overline d.
This is an exact polynomial determined by the intersection j, not by the individual coarse graph once the optimal pair is marked. In particular the total second moment is obtained by multiplying these kernels by the ordered-pair overlap histogram N_j; subtract the squared first moment for the variance. It shows why the first moment is universal at given (k,r), but the second retains coarse overlap.

Because 1+3z+2z²=(1+z)(1+2z), the kernel strictly increases with j for h>=1. In the large-h limit normalized by h^(2r), the leading coefficient is 2^j/A^overline(2r). Thus opposite repair pairs with identical cardinality have a factor-two per shared old edge in the limiting second moment. These are integrated correlations of an actual common spectator urn, not independent path lengths.
