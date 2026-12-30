# Exact rank-one completion for a line in a diagonal graph plane

This is a distinct extension of the [diagonal graph plane compiler and ordinary-node guard](https://github.com/eliottcassidy2000/each-problem/commit/0793d1cbc040bc871d8e882df69a57aa92e13153). An entire graph plane is unnecessarily strong: an E-line in it already suffices by the [quintic-line descent](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c). We now eliminate all line coordinates from that gate.

In the same two norm-plane chart and for b in K*, the restricted graph cubic is

    G_b(y)=H(b) y1 y2 y3 + sum_(i!=j) C_ij(b) y_i^2 y_k,
    C_ij=b_i(A_ij+B_ij b_k), {i,j,k}={1,2,3}.

It vanishes at the three conjugate coordinate vertices. If it vanishes identically, we already have the plane. Otherwise:

**Theorem.** G_b has an E-defined linear factor iff all six C_ij are nonzero and
[
C_{12}C_{23}C_{31}=C_{13}C_{21}C_{32},\qquad
H(b)=\sum_i C_{ij}C_{ki}/C_{kj},
]
where for each i the ordered j,k are the other two indices. The summand is independent of that order when the first equality holds. This is an exact two-equation open gate in b alone.

Proof: an E-defined line through one coordinate vertex would contain all three by transitivity, which is impossible. Thus its coefficients l_i are all nonzero. The complementary E-conic, after dividing out that line, passes through every coordinate vertex, so it has equation sum_j m_j y#_j. Since the m_j are conjugate up to the common projective scaling, either all are nonzero or all vanish; the latter would make G_b zero. Thus C_ij=l_i m_j. The off-diagonal entries are products on a bipartite 6-cycle. A nonzero solution of those six multiplicative equations exists precisely when the alternating products match; this follows by propagating from l_1=1, m_2=C_12, m_3=C_13, then l_2=C_23/m_3, m_1=C_21/l_2, l_3=C_31/m_1, with the final check l_3 m_2=C_32. It is unique up to reciprocal rescaling. Each missing diagonal product is l_i m_i=C_ij C_ki/C_kj, so comparison of the norm coefficient is exactly the second displayed condition. Conversely the constructed product equals G_b; uniqueness makes the line projectively fixed by Galois, as the C entries and the omission labels transform together (equivalently, solve the rational coefficient-space descent equations). Hence the line descends to E. This proof needs no point-search in a Fano line space.

### Polynomial complexity and a negative branch

Write R_ij=A_ij+B_ij b_k. After canceling the nonzero N(b), the first condition is a scalar cubic in the three E-coordinates of b:

    R12 R23 R31 − R13 R21 R32=0.

Under the cyclic cubic action it is E-valued; under a transposition it changes sign, so in a non-Galois cubic normalize by any nonzero anti-invariant of the quadratic discriminant subfield (or keep its finite coordinate equations). The second condition can be multiplied by the three named denominator factors R_kj to get an equation of degree at most six over the splitting field, with the nonzero conditions retained. Thus in the cyclic Singer case, the line search inside diagonal graphs has become a fixed-format algebraic system in just three scalar E coordinates, without a separate line coefficient search. It is not yet an E-rational point algorithm for that system.

If exactly one entire off-diagonal orbit vanishes and the other stays nonzero, there is no E-line by the theorem. More strongly in the cyclic case there is no geometric line: the three coordinate vertices are smooth, and their tangent lines are the three coordinate axes in cyclic order. A line factor containing a vertex would then be a coordinate axis, but none divides the cubic. If the line factor avoids every vertex, the complementary conic has only its three pair monomials; the cyclic tangent requirements force, for example, the y1 y2 coefficient to be both nonzero (at vertex 1) and zero (at vertex 2). Contradiction. Hence cancellation of only one orientation orbit is not a shortcut to a line, even after algebraic closure.

The geometric full-plane success condition and the new line-factor success condition are disjoint except at the zero polynomial. An actual b satisfying either gate yields an E-linear carrier and then a primitive-recursive rational witness in the ambient cubic. We have not shown existence of b in the actual 15-node Singer chart; the two-equation search may itself be arithmetic.

Connections: the [named theta holonomy read](https://github.com/eliottcassidy2000/each-problem/commit/d914b010c3ec0b9cb6e0a1a670d8ec5832a98e68) likewise keeps multiplication along the actual cycle, [three-chart physical rank](https://github.com/eliottcassidy2000/each-problem/commit/164456042b15c749c24c78a4cac6cfd934839edc) separates geometric scaling banks from actual rational descent, and [the original second norm-plane construction](https://github.com/eliottcassidy2000/each-problem/commit/379c7bc1402586d0ec800c9d3ffdbd99b669ac1c) supplies the coordinate geometry required here.
