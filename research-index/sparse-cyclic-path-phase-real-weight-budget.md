# Real cyclic-grade weights cannot reduce the first-grade budget

This closes the real-weight question in the [cyclic phase budget note](https://github.com/eliottcassidy2000/each-problem/commit/c62c582096ad5e981103ba2c7bacdfa97354cede). For odd k>=3, unit phases with arbitrary real weights (including signed weights) still require at least k physical phase nodes to suppress all lower odd grades and retain the first grade k. The usual k phases with unit weights attain equality.

Indeed, write p_l=Σ_i w_i α_i^l with |α_i|=1 and real w_i. Then p_{−l}=conjugate(p_l), so the vanishing at positive odd l<k gives a block of k−1 consecutive moments after doubling the phase:
```
0 = p_{−(k−2)+2j} = Σ_i (w_i α_i^{−(k−2)}) (α_i²)^j,
j=0,…,k−2.
```
Pool equal squared phases. If there are at most k−1 effective nodes, the square Vandermonde submatrix supplied by the first that many zero equations forces every pooled weight to vanish. Then p_k is zero as well, since k is the next odd exponent in the same progression. Consequently at least k effective nodes are necessary. The complex short-horizon saving genuinely requires nonreal log weights (or a relaxation of the unit-phase constraint), not merely a switch from integer to nonnegative real efficiencies.
