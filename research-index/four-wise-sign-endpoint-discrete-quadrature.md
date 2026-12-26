# The exact all-plus mass under four-wise independence

Answer to the four-wise continuation of the [pairwise and three-wise moment note](https://github.com/eliottcassidy2000/each-problem/commit/c172417aa35e13e7c207cacb820ab0bf1914b1e7). This is pure finite probability.

For n>=4, bracket sqrt(n-1) by consecutive positive integers a,b of parity n+1, b=a+2. If the square root is on the lattice choose it as a. Then the maximum all-plus probability among four-wise independent fair signs is
```
(3n^2+4n+1 - (n+1)(a^2+b^2) + a^2 b^2)
 / (((n+1)^2-a^2)((n+1)^2-b^2)).
```
It is 2/n^2+O(n^-3). The optimal polynomial in the sign sum S has roots -1-b,-1-a,-1+a,-1+b: exactly two adjacent pairs of admissible lattice roots.

## Proof by splitting two tilted nodes

Let mu be the law of S for independent fair signs. Symmetrizing a candidate law makes it uniform conditional on S without changing endpoint mass. An exchangeable law is four-wise independent exactly when its S moments through degree four match mu: the normalized elementary symmetric polynomial of degree j in the spins is a polynomial in S of degree j with nonzero leading coefficient, and its expectation is the common j-fold product moment. Equivalently use the first four factorial moments of the number of positive signs.

The polynomial q(S)=(((S+1)^2-a^2)((S+1)^2-b^2))/(((n+1)^2-a^2)((n+1)^2-b^2)) is nonnegative on the lattice and equals one at n. It bounds the all-plus probability by E_mu q, which is the displayed expression using E_mu(S+1)^2=n+1 and E_mu(S+1)^4=3n^2+4n+1. Also q is zero on each of the four stated nodes.

Tilt mu by (n-S)/n to a probability nu. For Y=S+1 under nu the first and third moments vanish, and the second is n-1 (use E_mu S^4=3n^2-2n). Therefore a symmetric mixture of the two sign pairs ±a, ±b matches nu through degree three. Give each of ±a weight (b^2-(n-1))/(2(b^2-a^2)) and each of ±b the complementary half-weight. Translate back to s=Y-1 and multiply the weight at each node s by n/(n-s). Give the endpoint n the remaining mass. For any polynomial f of degree <=4, (f(s)-f(n))/(s-n) has degree <=3, so this candidate reproduces E_mu f. The remaining endpoint mass is E_mu q because the other nodes are roots of q and the candidate integrates q correctly. Thus it is nonnegative. All four interior weights were nonnegative; uniformizing the corresponding layers yields a valid fair four-wise independent law.

For the asymptotic, a^2,b^2=n+O(sqrt(n)). Write the numerator as 2n^2+2n+(a^2-(n+1))(b^2-(n+1)), which is 2n^2+O(n). The denominator is n^4(1+O(1/n)). The exact construction also handles ties, when one of the split pairs gets zero weight.

## General root-pattern check

For k<=n the same finite moment dual, normalized at n, always has an optimum with k distinct lattice roots below n. A bounded sublevel of its objective is compact: mu is positive at every lattice point, so nonnegative evaluations are bounded separately, and k+1 evaluations bound the coefficients. A minimizing vertex has at least k active independent constraints in the degree-k affine space p(n)=1, hence has exactly k roots. Its leading sign is positive. For even k the negative intervals must be between adjacent lattice pairs; for odd k the leftmost root must additionally be the lattice endpoint -n. The closed four-wise formula above goes further than the structural lemma by locating the pairs explicitly and constructing the optimizing measure.

Archive parallels: [Hamilton-layer discrete quadrature](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/cauchy_hamilton_layer_quadrature_exact_discrete_optimum_20261210.md) uses adjacent roots on a different squared grid; [Gaussian Hermite common-neighbor fence](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/hadamard-gaussian-hermite-common-neighbor-fourth-moment-fence-20261223.md) keeps the tilted moments while moving interpolation nodes; [seven-center quartic grids](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/nemenyi_seven_center_quartic_no_rational_symmetric_grid_20261212.md) warns that exact symmetry can fail on a marked lattice, whereas the two symmetric pairs here are genuine allowed nodes.
