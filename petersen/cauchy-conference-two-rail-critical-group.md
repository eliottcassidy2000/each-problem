# Complementary rails: exact critical group, not only spanning-tree count

Let G be a graph on q sites, G' its complement, with Laplacians L,L'. Join the two rails by matching corresponding sites (one edge per site). Call the resulting connected graph P(G). The block Laplacian is
[
\mathcal L=\begin{pmatrix}L+I&-I\\-I&L'+I\end{pmatrix}.
]

**Theorem (integral elimination, arbitrary complementary rails).** The Smith cokernel of the block Laplacian is exactly the cokernel of
[
M=L'L+L+L'=L'L+qI-J.
]
Indeed from the presentation, relations on the first set of rail generators identify the second set with (L+I) times the first; the remaining relations are precisely ((L'+I)(L+I)−I). This eliminates q unit pivots over the integers with a reversible presentation change; no rational inverse or Smith approximation is used. Since L'=qI−J−L, it also gives the literal matrix polynomial M=qI−J+qL−L².

**Corollary (conference graph rails).** Suppose q=4h+1 and G is a conference graph, in particular a Paley graph of order q a prime power congruent to 1 mod4. Its two nontrivial Laplacian eigenvalues are (q±√q)/2, their product qh. On the zero-sum subspace L+L'=qI and LL'=qhI; both vanish on the constant direction. Thus LL'=h(qI−J) as an exact integral identity. Therefore
[
K(P(G))\cong \mathbb Z/(h+1)\oplus (\mathbb Z/[q(h+1)])^{q-2}.
]
For proof of this last Smith law, qI−J on q generators has Smith factors 1,q repeated q−2 times,0 (subtract one row from the others and pivot a unit). Multiplication by h+1 multiplies every nonzero Smith factor. The free line is the constant component of the full cokernel, omitted in the critical group.

Hence the tree count is (h+1)·[q(h+1)]^(q−2)=q^(q−2)(h+1)^(q−1), but the group has more precise information than this numerical product. At q=5 this is C2⊕C10³ (Petersen); at q=9 it is C3⊕C27^7 and the count is 3^22; at q=13 it is C4⊕C52^11; at q=17 it is C5⊕C85^15. In particular the q=9 ternary factor does not split from the K9 critical group as a direct product of its naive count factors: the 3-primary extensions have order 27. When gcd(q,h+1)=1, the Chinese remainder splitting does give K(K_q)⊕(C_(h+1))^(q−1); otherwise not. For prime-power q the only overlap occurs when its characteristic is 3 since 4(h+1)=q+3, so q=9,81,... display genuine mixed elementary divisors.

The integral presentation identification commutes with common relabelings preserving both rails, because M is a polynomial in the two commuting Laplacians. It is not a tree-bijection identification equivariant under every label permutation; compare the [Petersen full symmetry obstruction](https://github.com/eliottcassidy2000/each-problem/commit/454e797e80700ff1d2ec568480db57db5eba665a) and the [fivefold compatible surgery](https://github.com/eliottcassidy2000/each-problem/commit/4c19d0a001327f18b81ad5993017eceaa76d4136).

Archive lenses: [half-trace Petersen gluing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/half_trace_pythagorean_petersen_gluing_20261209.md), [Bott clock integral obstruction](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fermat_bott_doubling_gaussian_petersen_spin_20261209.md), [Frobenius primary returns](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/ramanujan_lucas_primitive_return_packets_and_crt_smith_20261212.md). The peer's [cyclic doublet Gram Smith law](https://github.com/eliottcassidy2000/each-problem/commit/f2a361e8dea44ede562a4a055118b4fbc32229ac) similarly distinguishes an integral extension from a scalar count. No Moore57 or Fermat-prime closure follows.
