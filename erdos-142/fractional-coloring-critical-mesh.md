# Quantitative fractional-coloring transfer near a power-log profile

For the interval k-AP hypergraph put F(n)=log(n/r_k(n)) and G(n)=log chi_f([n]). The [clipped-translate bound](https://github.com/eliottcassidy2000/each-problem/commit/fbd45353a246265114807ed52cc1fa87e3b70e61) is
`F(n) <= G(n) <= F(M)+log(1+(n-1)/M)` for all positive integers n,M.
Indeed, translate an extremizer in [M] through all shifts intersecting [n], restrict to [n], and give each translate weight 1/r_k(M). The uniform fractional dual gives the first inequality.

Let H(L)=C L^t-d log L+B, where C>0 and 0<t<1, and put s(L)=Ct L^(t-1). For L=log n sufficiently large let M_+=ceil(n/s(L)) and M_-=floor(n s(L)). Then
```
0 <= G(n)-F(n)
G(n) <= F(M_+) + s(L) + O(s(L)^2)
F(n) >= G(M_-) - s(L) + O(s(L)^2).
```
The last bound uses the clipped-translate inequality with source n and target M_-. Floors incur O(1/(n s(L))) in logarithmic scale. Taylor's theorem gives
`H(log M_±)-H(L)= ±s(L)log(1/s(L)) + o(s(L))`.
Indeed, on the intervening interval H'(L)=s(L)-d/L, and H''=O(s(L)/L); both the contribution of d/L and the quadratic remainder are o(s(L)). Hence either uniform estimate F(n)=H(log n)+O(E(log n)) or the same estimate for G implies it for the other with error O(E(L)+s(L)log(1/s(L))), provided E is positive and increases by at most a bounded factor over O(log L) shifts in either direction. In particular, additive errors o(1) transfer. This does not assert that the profile holds.

The mesh criterion can be phrased directly in the predicted observable. Let L_j tend increasingly to infinity with H(L_{j+1})-H(L_j)=o(1). If G(floor(exp L_j))-H(L_j) tends to zero, monotonicity sandwiches G between its two adjacent mesh values; the endpoint transfer above then yields the full asymptotic for r_k. The two bounding certificates may even be checked on different meshes, each with this spacing. For the upper bound use the next upper-certificate node; for the lower bound use the previous lower-certificate node.

For example, L_j=(j/log j)^(1/t) works: the main term increments are O(1/log j), and the log term changes by O(1/j). The number of nodes up to X is O((log X)^t log log X), including the near-quadratic log mesh for t=1/2. The naive critical mesh L_j=j^(1/t) is not enough by monotonicity alone: the monotone staircase equal to H(L_j) on [L_j,L_{j+1}) has exact mesh values but error approaching -C just below the next node. No claim that such a staircase can be realized by an interval fractional coloring.

For the [dossier's relative asymptotic](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), o(1) is the relevant additive precision. The estimates above change which certificates and scales suffice, but do not produce the certificates or establish either signed mean.
