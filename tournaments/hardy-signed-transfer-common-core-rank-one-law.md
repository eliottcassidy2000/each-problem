# Signed transfer symmetry lifts to rank one on a common core

Archive rotation index 75: [Opus S19b](https://github.com/eliottcassidy2000/math/commit/e74850474cdb206bf3365ca333c353bacf51f5ad), which verified the T^op transfer equivalence only at small orders. This is a common-core generating-series proof, related to the earlier [squarefree row-sum identity](https://github.com/eliottcassidy2000/each-problem/commit/16e0a7369d503bd61da42e7dd9bae61440c9cb68).

## Common core

Let U be any tournament core, A its zero-diagonal adjacency matrix, and R=Z[x_i:i in U]/(x_i²). X=diag(x_i), v=X(I−AX)^(-1)1, h=1+1^T v. A marked outside vertex a has incidence vector p_a=(1[a->i]) and q_a=1−p_a. Define B_a(x) and E_a(x) as path-series respectively starting and ending at a, with all other vertices confined to U, including the empty core path. Precisely B_a=1+p_a^T v. For E_a(-x) backwards paths are taken in the converse:
```
E_a(-x)=1−q_a^T X(I+A^T X)^(-1)1.
```
Since A^T=J−I−A, write I+A^T X=D+11^T X with D=I−AX−X. In the squarefree ring X D^(-1)=X(I−AX)^(-1), by expanding both finite geometric series: each extra X creates a self-step with repeated variable (also when the self-step is first, due to the initial X). Thus the rank-one inverse identity gives X(I+A^T X)^(-1)1=v/h. Consequently
```
E_a(-x)=1−q_a^T v/h=B_a(x)/h.
M_ab(x)=E_a(-x) B_b(x)=B_a(x)B_b(x)/h.
```
All inverses have constant term one and are integral finite polynomials in R. No division by an integer is needed.

For any subset W of U, [x_W]M_ab is the alternating transfer sum over splits S subset W of an a-ending and a b-starting Hamilton path through their respective core parts. In particular for U=V minus {a,b}, the archived M_ab is symmetric at every order. Reversal changes each split to its complementary split, so M^op_ab=(-1)^|U| M_ba=(-1)^|U| M_ab. This follows for EVERY subset, not only full U.

## Additional common-core consequence

For a bank of marked external vertices attached to the same U, the matrix of formal M_ab has every two-by-two minor zero, integrally over any coefficient ring, indeed M_ab M_cd=M_ac M_bd. Diagonal entries correspond to two formal copies of a, not an additional arc from a to itself. All entries are units in R, so one marked row and its diagonal reconstruct the entire bank via M_ab=M_ao M_bo/M_oo. The rank-one identity is a convolution identity for coefficient arrays: extracting a single full-core coefficient first does NOT preserve rank one. A varying core formed by deleting each different pair is likewise not this common-core matrix. These scope distinctions are the substantive extension beyond the old scalar symmetry.

## Exact replay
64 sampled tournament boards per size 3..8, two fixed distinct ports, enumerate all directed simple paths out of and into each port. For every subset W, independently sum (-1)^|S| E_a(S)B_b(W minus S) and its swapped partner. 8,064 exact equalities; this finite check is separate from the ring proof.

## Archive lenses
[Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) motivates reconstructing a whole bank from a row. [Two-root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) distinguishes a common carrier from separately projected observables. [Five-site junction weights](https://github.com/eliottcassidy2000/each-problem/commit/41119d882728bd6ad8379f96e2c734b4341890c7) retain named endpoints. [Variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b) cautions against treating coefficient extraction as a multiplicative homomorphism.

Next: test how much information is lost extracting only fixed-degree edge coefficients of this common rank-one bank; the underlying matrix product is exact but the observed numeric matrix need not have rank one.
