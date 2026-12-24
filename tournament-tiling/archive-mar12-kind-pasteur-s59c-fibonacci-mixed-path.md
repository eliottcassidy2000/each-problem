# The carousel's reciprocal spectrum is a mixed-boundary path Laplacian

[March 12 S59c](https://github.com/eliottcassidy2000/math/commit/8b73fd950c1442dc91cfdda4413718d46d084087) observed the Fibonacci product and spectral discriminant at small primes. Both follow from a single integral matrix, and neither requires the order to be prime.

For n=2m+1 let Q be the m squared nontrivial adjacency radii of the interval tournament, one per conjugate pair. Their reciprocals are precisely the eigenvalues of the tridiagonal matrix L with off-diagonals −1 and diagonal (2,…,2,1). For m=1 this means L=[1]. In fact the geometric-sum formula gives Q, with multiplicity, as 1/[4sin²((2j−1)π/(2n))], j=1,…,m. To see the indexing, pair k with n−k and keep the odd representative 1,3,…,2m−1. The reciprocal eigenvalues 2−2cos θ_j with θ_j=(2j−1)π/n come from the sine eigenvector v_i=sin(iθ_j), i=1,…,m, with the left endpoint v_0=0 and right endpoint v_(m+1)=v_m. The angle condition is exactly cos(nθ/2)=0. Thus the difference between the two ends is a literal Dirichlet/Neumann seam.

## All coefficients and Fibonacci at once

The determinant B_m(x)=det(L+xI) satisfies B_0=1, B_1=1+x, B_m=(2+x)B_(m−1)−B_(m−2), by expansion at the first endpoint. In particular det L=1, so B_m(x)=∏(1+xQ_j). The generating function in m is

    Σ_m B_m(x)z^m = (1−z)/((1−z)^2−xz)
                  = Σ_(j≥0) (xz)^j/(1−z)^(2j+1).

Therefore e_j(Q)=binom(m+j,2j). Evaluating at x=1 gives B_m(1)=F_(2m+1) since the odd-index Fibonacci numbers obey the same recurrence with multiplier 3 and initial values 1,2. Also ∏Q_j=1 and Σ1/Q_j=2m−1. This is an exact integral transfer, not just equality of two real spectra.

## Discriminant in every odd order

The monic polynomial for x_j=2cos θ_j is
P_m(x)=U_m(x/2)−U_(m−1)(x/2), with U the Chebyshev polynomials of the second kind. At x=2cos θ it equals cos(nθ/2)/cos(θ/2). Thus

    |P_m'(x_j)| = n/[4 sin θ_j cos(θ_j/2)].

Both products ∏sin θ_j and ∏cos(θ_j/2) equal √n/2^m. For the first, the odd residues j'=1,3,…,2m−1 represent the sign pairs of nonzero residues mod n. For the second, cos(θ_j/2)=sin((n−(2j−1))π/(2n)), giving the positive residues 1,…,m in reverse order. The common sine product follows by evaluating (x^n−1)/(x−1) at x=1 and pairing roots of unity with their conjugates. Multiplying derivatives now gives n^(m−1). Translation and sign preserve the discriminant for the reciprocal eigenvalues L, and inverting them contributes (∏eig(L))^(−2(m−1))=1. Hence disc(Q)=n^(m−1), including composite n.

Archive roots: S56b's phase-resolved inverse, the golden/Fibonacci matrix register, and the marked-lattice determinant budget. The mixed path boundary gives the integer polynomial, product and discriminant from one chart. No extremal Hamiltonian count follows solely from this determinant.