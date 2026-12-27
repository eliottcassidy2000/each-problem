# One pinned spectrum recovers rational weighted paths and cycles

For an endpoint-marked path with positive rational conductances, the spectrum of L+sqrt(2) e_0 e_0^T determines the entire ordered path. For a cycle with named adjacent vertices 0,1 and positive rational conductances, the single spectrum of
    L + sqrt(2) e_0 e_0^T + sqrt(3) e_1 e_1^T
determines the entire oriented weight word. These are finite physical diagonal pins with prescribed strengths, not endpoint deletion. They need no knowledge of the unknown conductances.

## Decoding the exact spectrum

For a path the pinned characteristic polynomial is P-sqrt(2)Q_0, where P=det(lambda I-L) and Q_0 is its root-deleted principal polynomial. The coefficientwise decomposition over Q in basis 1,sqrt(2) gives both. Their quotient Q_0/P is the root diagonal resolvent. Its moments recover the path by the first out-and-back trip reaching each next edge: the first changing moment has coefficient equal to the square of the preceding conductance product. The same idea explains why the hard-grounded spectrum alone need not suffice.

For the cycle the rank-two determinant expansion is
    P - sqrt(2) Q_0 - sqrt(3) Q_1 + sqrt(6) Q_01,
where Q_S deletes precisely the named root set S. The four basis elements are linearly independent over Q (apply the independent conjugations). Thus the pinned spectrum gives all four polynomials. If G=(lambda I-L)^(-1), the two diagonal entries are Q_i/P and the determinant of their two-root block is Q_01/P, by the principal-minor identity for an inverse. Consequently G_01^2=Q_0 Q_1/P^2-Q_01/P. Its leading term is w_0^2/lambda^4, so positivity recovers the shared conductance. Now [adjacent-root peeling](./two-root-cycle-recovery-and-dilated-moment-alias.md) recovers the entire word, with no binary alphabet assumption.

## Rational pins on bounded integer resistance alphabets

Suppose each resistance is an integer in [1,R] and there are m edges, on a path or on a cycle. Let B=2 R^(2m) 7^(m+1), and choose any integer q>B. For a path use the single rational pin 1+q^(-1); for a cycle use the ordered pins 1+q^(-1), 1+q^(-2). Both choices are uniformly injective on the stated finite class.

To see this, first center each pin at 1. The characteristic polynomial with the additional small pins is the same principal-minor expansion of the centered matrix, with exponents 0 and -1 in the one-pin case and 0,-1,-2,-3 in the two-pin case. For a candidate word with resistances a_i the product D=prod a_i clears denominators of every centered principal polynomial: each edge contributes a rank-one Laplacian term, so every such determinant is multiaffine in the edge conductances. For comparing two words clear denominators with D D'. The centered positive semidefinite matrix and its principal submatrices have spectrum in [0,6] by the row sum norm (in fact [0,5] suffices for distinct pins on a path or cycle). Each polynomial has coefficient absolute sum prod(1+lambda_i)<=7^(m+1). Thus after clearing denominators every coefficient difference is an integer of modulus <=B. Multiply equality by q^3 in the two-pin case and reduce modulo q: the last digit vanishes because its absolute value is less than q. Repeat to see that all digits vanish. The one-pin proof uses the same step once. Undo the shift by 1 to recover the unpinned polynomials as above.

This gives an exact spectral discriminator with rational pin denominators of bit length O(m log(R+1)). If two spectra differ, at least one polynomial coefficient is separated by at least 1/(q^3 R^(2m)) on the cycle (1/(q R^(2m)) on the path), simply by their rational grids. This is a coefficient-resolution bound, not a sharp conditioning statement in the ordered eigenvalues. A hard ground and this adjustable finite diagonal pin are different measurements.
