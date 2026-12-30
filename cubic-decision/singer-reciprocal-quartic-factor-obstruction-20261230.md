# Singer reciprocal quartics are irreducible on the reciprocal quadric

2026-12-30. Follow-up to [Euler's exact reciprocal trace constraints](https://github.com/eliottcassidy2000/each-problem/commit/b4ba9ad29becb2e857064c2b5c8e5f120007f7b2), [the synchronized rank-one seam](https://github.com/eliottcassidy2000/each-problem/commit/67e6608916f91a3372daec693bf1fe995bb96910), and the [global cyclic cubic bank](https://github.com/eliottcassidy2000/each-problem/commit/baeede793341a360d885e08ee1b8f65f4b7c5409). The direct proposal of factoring the two reciprocal quartics into quadratic constraints fails under the actual smooth-contact hypotheses. This is a nonexistence of that particular factorization, not a nonexistence of a rational point on the parent.

## 1. The reciprocal quadric has every off-diagonal coefficient nonzero

Over the splitting field use the five independent singular axes of one bank as coordinates z_0,...,z_4. Every vertex is singular, so the cubic restriction is squarefree:
    F_W(z)=sum_(i<j<k) c_ijk z_i z_j z_k.
Every triple of axes lies in at least one physical smooth contact: take the missing-node contact for either of the two remaining axes. The three selected nodes lie on that contact's singular RNC4; in its chordal determinant model they are rank-one symmetric matrices from three distinct base points of the nonsingular conic. Those three base points are linearly independent (no line meets a nonsingular conic in three points). The determinant restricted to the span of their rank-one matrices is a nonzero constant times the product of the three coordinates, by congruence with the invertible three-column basis matrix. Therefore c_ijk !=0 for EVERY triple. No genericity assumption is needed.

Under reciprocal coordinates w_i=1/z_i the quadratic factor is
    Q(w)=sum_(i<j) q_ij w_i w_j,  q_ij=c_complement(ij) !=0.
It has no diagonal terms. Every three-coordinate principal submatrix has nonzero determinant (proportional to the product of its three off-diagonal coefficients), so every restriction to three coordinates is a nonsingular conic. Q itself is integral (rank>=3), and each coordinate hyperplane restriction Q_i=Q|_(w_i=0) is integral (rank>=3).

## 2. The exact trace-cofactor quartic cannot be factored over the closure modulo Q

Take any nonzero linear cut in the actual quintic field chart, hence a functional Tr(a z) for a!=0. All five coefficients a_i in the split embedding chart are nonzero; this is also true for every nonzero K-linear combination of the two cuts. Its inverse equation is
    R_a(w)=sum_i a_i product_(j!=i) w_j =0.
In the graded domain R=bar(K)[w_0,...,w_4]/(Q), this quartic is nonzero, because on w_i=0 it restricts to the nonzero product a_i ∏_(j!=i) w_j on the integral quadric surface Q_i. It cannot be a multiple of Q.

Suppose it factors nontrivially in this graded domain. The factors are homogeneous (take their lowest and highest nonzero graded terms in a domain). Write R_a=A B with degrees d,4-d, 0<d<4. For each i, on Q_i the divisor of R_a is the sum of the FOUR irreducible reduced conics C_ij=V(Q,w_i,w_j) for j!=i. The conics are distinct and nonsingular, and each is a hyperplane-section divisor in Q_i. The restriction of A is nonzero and cuts a divisor of degree 2d on this integral quadric surface. It must use exactly d of those four conics, with multiplicity one. The restriction of B takes their complement.

Assign edge ij of K5 to A iff C_ij belongs to A. This assignment is symmetric: vanishing identically on C_ij is intrinsic, independent of the chosen surface Q_i or Q_j. Therefore the assigned graph is d-regular on five vertices. Handshake parity forces d even. Only d=2 is possible, hence the graph is a five-cycle.

Choose an actual quadratic polynomial representative A. For each assigned edge ij, on the complementary three-coordinate plane, A vanishes on the nonsingular conic defined by Q there. Thus A restricted to that plane is a scalar lambda_ij times Q restricted there (the conic's degree-two ideal is its one-dimensional defining line). Adjacent assigned edges share a vertex: their complementary triples share two coordinates, whose Q cross coefficient is nonzero. Therefore their lambdas coincide. All five lambdas are equal since the cycle is connected.

Every coordinate belongs to a complementary triple, so A has no diagonal entries. Every pair of distinct coordinates belongs to a complementary triple as well: the other three indices contain an edge of the five-cycle, since its independence number is two. Hence every off-diagonal coefficient of A is lambda times the corresponding coefficient of Q. Consequently A=lambda Q, zero in R, contradiction.

This proves absolute irreducibility AS A HOMOGENEOUS ELEMENT of the quadric coordinate domain. The argument also proves that no nonzero K-linear combination of the two cofactor cuts factors in that ring when the combined cut is nonzero. This does not assert that every zero divisor scheme cut by an irreducible element is itself integral on the possibly nonfactorial quadric; it is precisely the polynomial-factor test needed for the proposed shortcut. The two cuts could be dependent only if their original linear trace forms were dependent (inversion is an isomorphism on the torus; equivalently no nonzero cofactor combination can vanish identically modulo Q).

## 3. Scope and next route

The synchronized rank-one seam can still force a rational point, or provide a separate non-factorization-based reduction. It cannot make one of these literal reciprocal quartics vanish modulo Q or split into homogeneous quadratic factors, even after algebraic extension. The dense reciprocal quadric and its ten boundary conics remember the K5 graph; the odd five-cycle is exactly the obstruction at the second stage. The remaining arithmetic must respect the original rational common plane/three-space, or construct a different actual line.

Archive crosswalk:
- The prior [five-cone symmetric-square star kernel](https://github.com/eliottcassidy2000/each-problem/commit/9ba1f59f84a7871214eae67df450cd8d49fccbb3) also uses ten named pairs, but here their boundary divisor degrees force an even regular graph rather than a tensor relation.
- The [named theta-core incidence law](https://github.com/eliottcassidy2000/each-problem/commit/607511b86fe604bca2a65c7dcd8ea91f470dc81b) contrasts actual branch/site incidence with aggregate shape counts; here the factors are constrained by named pairs of coordinates.
