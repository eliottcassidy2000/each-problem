# Exact leaf-arrival extremizers for rooted forests on a path

Archive S125 [rooted forest numeration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session125_rooted_forest_numeration_20261031/README.md) retains the named Green matrix, with endpoint versus middle arrival on P3 giving 21 vs20. We classify single and two-leaf arrival positions on every path, and all concentrated-minimum configurations for arbitrarily many new leaves. This is an exact rooted-forest enumeration, not a square-sum Hamiltonicity theorem.

Write T(G)=det(I+L_G), the rooted spanning-forest count (one root per component). On P_n, n≥2, T=F_(2n), where F is Fibonacci with F_0=0,F_1=1. Let C_i be the principal cofactor of I+L at vertex i. The endpoint diagonal is 2, interior diagonal3 and adjacent off-diagonal −1. Cutting at i yields two end-tridiagonal blocks whose determinant sequence is 1,2,5,13,..., hence

    C_i=F_(2i−1) F_(2(n−i)+1)
       =[L_(2n)+L_(2(2i−n−1))]/5,

where L_r is Lucas, with L_(-2r)=L_(2r). This last identity follows from Binet or the Fibonacci product identity. The even-index Lucas sequence strictly increases with nonnegative index. Therefore C_i is largest at endpoints, smallest exactly at central vertex or central pair, and strictly decreases from either endpoint toward the middle (with the symmetric tie when n even).

## One leaf

A new pendant leaf at i gives determinant 2T+C_i by the Schur complement of its diagonal2. Thus endpoint birth uniquely maximizes up to reflection, giving the next path count F_(2n+2). The minimum is 2F_(2n)+(L_(2n)+L_ε)/5 with ε=0 for odd n and ε=2 for even n. For P3 the old 21 vs20 is the first strict instance. The worst/best ratios to T tend respectively to 2+1/√5 and (3+√5)/2.

## Any number of leaves: minimum for every base graph

Let m_i≥0 be the number of fresh leaves attached to old vertex i, sum_i m_i=k. Every such leaf attaches directly to an old vertex, and none attaches to a different fresh leaf. On any finite nonempty graph G, put M=I+L_G. The enlarged determinant is

    2^k det(M+diag(m_i)/2)
      =2^k Σ_{S subset V} det M[V\S] ∏_{i∈S}(m_i/2).

This follows by eliminating the k diagonal2 leaf entries, then multilinear expansion in the diagonal perturbation. Every principal minor is strictly positive because M is positive definite, including the empty minor. Consequently the minimum over all placements with k fixed is

    2^k[T(G)+(k/2) min_i C_i].

It is attained exactly by placing all leaves at one minimizing-cofactor old vertex (for k≥1; the k=0 case is trivial). If two attachment sites have positive multiplicity, their positive quadratic term makes the inequality strict. Thus on a path the central vertex/vertices are the unique minimum sites, regardless of how many arrivals; total rooted count does not determine the minimizing registration on arbitrary graphs without the named cofactor data.

## Exactly two leaves: maximum on a path

For two distinct sites i<j, the two-site principal cofactor is

    C_ij=F_(2i−1) F_(2(j−i)) F_(2(n−j)+1).

The middle tridiagonal block has all diagonal3, length j−i−1, determinant F_(2(j−i)). The Fibonacci identity F_(a+b−1)=F_a F_b+F_(a−1)F_(b−1), for positive a,b, shows that C_ij≤F_(2n−2): merge the left odd factor into the middle even factor, then merge the right odd factor. Equality requires both odd end indices equal1, i.e. i=1,j=n.

The determinant for the two sites is 4T+2(C_i+C_j)+C_ij, whereas two leaves at the same old vertex give 4T+4C_i with no quadratic term. Since both individual cofactors attain their maximum at the endpoints and the two-site cofactor is also maximized precisely by the two different endpoints, the maximum is uniquely attained by attaching one leaf to each endpoint. This produces P_(n+2), count F_(2n+4). For n=2 the two endpoints are distinct and the positivity argument still excludes stacking both leaves at one. For n=1 there is only one old site and no positional comparison.

Three archive joints: S90 rooted arborescence counting, S124 square-sum prefix extension's exact named port, and S122 biased binary capacity profile illustrate count versus physical state. Here the even-Fibonacci sequence has an actual path-forest carrier, while the Lucas cofactor quantifies the penalty of selecting its middle instead of its end. This is independent of the numeral's ordinary successor and of Hamiltonian edge requirements.
