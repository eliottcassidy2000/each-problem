# Three marked vertices: critical linking gives the directed triangle circulation

Companion to [arc-sign shear](https://github.com/eliottcassidy2000/each-problem/commit/54b37fa5c9b92e952525667c42e75f97b6cae001) and the [independent split calculation](https://github.com/eliottcassidy2000/each-problem/commit/7b4f647a21a7c9ca3609acdd6862f4aad294d8fa). Use row-Laplacian convention and h as there. For an ordered pair of distinct marks write alpha_ij=4A_ji-2=-2S_ij, where S_ij=+1 if i->j. Let delta_ij=e_j-e_i.

For three distinct marks i,j,k, compare b_k-b_i directly or via j using the two transition laws. Since the K projections add, the first-line discrepancy is exactly the critical pairing:
 
 nh² <[delta_ij]_{K(L^T)},[delta_jk]_{K(L)}>_K
 = alpha_ik-alpha_ij-alpha_jk
 = 2(S_ij+S_jk+S_ki) mod n.

This follows simply by substituting iota_j(h delta_jk)=iota_i(h delta_jk)+nh²<delta_ij,delta_jk> a. The coefficient is in Z/n: h kills the m-primary part. The right side is +6 or -6 for directed cyclic triangles (the sign records their orientation relative to the ordered triples), and +2 or -2 for transitive triples. For every n=3 mod4, these two sets are disjoint mod n, since any equality would require n dividing 4 or 8. At n=3 the cyclic pair collapses to 0, while the transitive values would remain nonzero. Therefore **the marked critical-group linking data alone recover which triples are cyclic**, even though an individual critical difference class alone cannot recover an edge.

For n>=7 the signed triangle circulation also distinguishes +6 from -6 (except no n>=7, n=3 mod4 divides12), and +2 from -2. The formula is a three-projection compatibility constraint, not three independent pair reads. An explicit alternate check uses L^-1=L^T/(nm): the scalar is (h²/m) delta_ij^T L^T delta_jk, which reduces modulo n to 2(S_ij+S_jk+S_ki). This sign convention matches the first-line transition above. It supplies a genuine linking interpretation of triangle shape, not a Hamilton extremizer claim.

The earlier [triangular exponent projection capacity](https://github.com/eliottcassidy2000/each-problem/commit/b002ef6bcf39588411fee6f5d357e8dc86117be2) likewise detects a joint constraint beyond independent pair directions, while the actual objects here are integral boundary lines. Archive parallels [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e), [cyclic seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122).
