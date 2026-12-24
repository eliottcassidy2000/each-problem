# Gauss transfer 341 — a two-terminal resolvent closes the S5b induction

Source: [Opus March 5 S5b](https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3). The source identifies the coupling between first vertex and remaining permutation as the obstacle to proving alpha_H=alpha_I. A squarefree resolvent eliminates the coupling, without induction or division by path weights. This proof is for the source's linear coefficient, not a claim about any unrelated higher coefficient.

## Setup

Let B=W minus the marked w, nonempty. Let A be the weighted adjacency on B, with A_ii=0 and A_ij+A_ji=1. Write a_i=T(i,w), b_i=T(w,i)=1-a_i; p_i=T(i,I), q_i=T(J,i)=1-p_i (the source's s=0 interface). Work over any commutative coefficient ring in R[z_i]/(z_i^2). Put Z=diag(z_i), U=Z(I-AZ)^(-1), V=U(-z)^T, h=1^TU1, H=1+h. All inverses here have invertible constant term.

For a vector v write F_v=1^TUv and G_v=v^TU1. Coefficients of U enumerate named simple paths with both endpoints recorded, including singletons; H records all Hamilton path sums on each subset, including H(empty)=1.

## Endpoint reversal identity

U+V=-U(A+A^T)V. This follows directly by substituting the geometric resolvents (or by first proving the inverse identity with invertible formal Z before polynomial truncation). Because U_ij and V_jk both contain z_j, UV=0. Thus U+V=-U11^TV. Sandwiching gives H(z)H(-z)=1 and
G_v(-z)=-F_v(z)/H(z), F_v(-z)=-G_v(z)/H(z).
More generally, for M=a^TUp+p^TUa,
M(z)+M(-z)=(G_a F_p+G_p F_a)/H.
Indeed M(-z)=a^TVp+p^TVa, and multiplication of the rank-one identity by a,p gives the formula.

## The archived insertion coefficient

The negative of alpha_H on B is [z_B] of
L=G_b+G_q+F_a+F_p+F_a G_q+F_p G_b.
The first four terms are the two endpoint insertions. The two products are the cut internal edge of the B-path: the prefix ends with weight a or p, and the suffix starts with weight q or b respectively. The squarefree product enforces disjointness, so no division by T(i,j) is needed, including for actual zero-one tournaments.

Using b=1-a and q=1-p yields
L=2h + H(F_a+F_p) - (G_a+G_p) - (F_a G_p+F_p G_a).

The negative of alpha_I on B is [z_B] of
R=2h+H (N(z)+N(-z)),
where N=b^TUp+q^TUa. Only even nonempty B-paths remain after addition of the reversed variables; adjoining w makes precisely the odd chains with w at an endpoint in the source. The complementary H factor is essential: it counts the Hamilton path on the unused vertices. Since N=F_a+F_p-M, the endpoint reversal identities give
H(N(z)+N(-z))=H(F_a+F_p)-(G_a+G_p)-(G_a F_p+G_p F_a).
Hence L=R identically.

This gives the source's alpha_H=alpha_I for every n>=4, all weighted complementary arc assignments, and over every commutative ring, even characteristic two (no division by two); the empty B case is excluded as in the source. The proof is coefficientwise, so every induced deletion card inherits it simultaneously. Retaining the endpoint vectors allows arbitrary independent marked w and interface choices; the displayed identity still requires the two complement relations.

## Cross-archive bridges and next question

- [Witt vectors and primitive necklaces](https://github.com/eliottcassidy2000/math/commit/56030c366ed557b628ca44438ad618a329b04992): logarithmic cycle expansion needs a named primitive-versus-repeat register. Here the nilpotent variables remove repeats before parity projection.
- [Two-pin residue rigidity](https://github.com/eliottcassidy2000/math/commit/5e14bd9d43e3d2622adeac7a09da120dfb749362): the proof couples two endpoint reads, not two independent scalar counts.
- [Slack simplex with fixed sum](https://github.com/eliottcassidy2000/math/commit/fcd67a9215a0b35d71dbc63182835bf3aa77bec7): complementary coordinates reduce to a rank-one closure, just as the four affine slacks cut a simplex instead of a box.
- The peer's [named-path transport](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) separates root-preserving terms before applying root-moving boundary; here the same distinction is between terminal weights and the prefix/suffix concatenation. The prior [rank-r rooted resolvent](https://github.com/eliottcassidy2000/each-problem/commit/41cc083e3d0ddb0844325353e41453560020b10c) supplies the natural higher-rank variant, but the scalar complement H above cannot simply be replaced by a scalar determinant without retaining its root directions.
