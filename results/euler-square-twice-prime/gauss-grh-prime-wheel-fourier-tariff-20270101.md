# Conditional prime witnesses for square-signature wheels: exact Fourier tariff

2027-01-01. Source integration: OpenAI arithmetic tensor curve VII, Theorem "The grand Riemann hypothesis", GL_1 over Q (actual paper.tex lines ~180--220, not an independent verification). The following implication is conditional on ordinary Dirichlet GRH; it does not need higher rank reciprocity.

Let W be odd squarefree, N fixed, and consider prime roots a with gcd(a,W)=1 and a^2 != N modulo every p|W. Let k count the primes p|W for which N is a nonzero square modulo p. Assume no such prime is 3, since then both units are forbidden and the unit wheel is empty. (If 3 is active, a prime root must equal 3 itself; this is a genuine local obstruction.) Primes dividing N or at which N is a nonsquare are inactive.

Let U=(Z/WZ)^*, f the indicator of surviving roots, alpha its uniform mean. Then
 alpha = product_{active p} (1-2/(p-1)),
 ||fhat||_1 = 2^k alpha.
This is exact with normalized Fourier coefficients. For an active p, the two forbidden roots ±r are one coset of the subgroup {±1} of U_p. On U_p/{±1}, of size d=(p-1)/2, the selector is the complement of one point. Its Fourier coefficient at 1 is alpha_p=1-1/d; each of the d-1 nontrivial coefficients has magnitude 1/d. All characters nontrivial on {±1} vanish. Therefore its l1 norm is 2alpha_p. Inactive factors have norm and mean one. CRT tensorization multiplies both quantities. The exact tariff remains 2 per active coordinate, not the naive 3 for deleting two residues independently.

## Conditional bound

Under Dirichlet GRH there is an absolute effective C such that a surviving prime root exists with
 a <= C 4^k log^2(2W).
Indeed the smoothed prime sum over any real f on U obeys
 sum_{prime a<=x, gcd(a,W)=1} f(a)(1-a/x) log a
 = alpha x/2 + O(sqrt(x) log(2W) ||fhat||_1),   x>=2.
For completeness, the standard smoothed explicit formula for primitive chi of conductor q has a nontrivial zero contribution -sum_rho x^rho/[rho(rho+1)]. GRH and the zero count N_chi(T+1)-N_chi(T)=O(log(q(T+2))) show the absolute sum is O(sqrt(x) log(2q)); the pole of the principal character gives x/2. The residues from zero and trivial zeros are O(log(qx)), absorbed here. Removing imprimitive prime factors costs O(log W log x), also absorbed by sqrt(x) log(2W). Prime powers of exponent >=2 contribute O(sqrt(x)) by the elementary Chebyshev bound. Fourier expansion and triangle inequality give the displayed sum. Taking x sufficiently large compared with (||fhat||_1/alpha)^2 log^2(2W) proves positivity. No uniform deep zero estimate for quadratic polynomials is being assumed.

More generally any nonempty selected subset of a finite abelian quotient of U has the same conditional estimate with its own exact Fourier l1/mean ratio. A single prescribed quotient cell of index d has ratio d, whereas a complement of a point has ratio 2 (d>1). Hence target selection and target avoidance have genuinely different prime-search tariffs. Combining named constraints in an actual joint quotient is essential; treating each separately can understate the required exclusions.

## Relation to Euler N=8n+3

The condition a^2!=N modulo p is exactly absence of the forbidden local divisor p of (N-a^2)/2 for odd p and integer a. Assuming a is odd, p=2 has already been handled. This theorem gives prime a surviving a prescribed wheel, not primality of (N-a^2)/2. Even if the bound on a is < sqrt(N), the candidate can still be composite with prime factors outside W. The active p=3 exception also explains why imposing prime a is not universally legitimate: some targets force a divisible by 3 unless the candidate itself is 3. This conditional technique is a wheel-selection extension, not the all-N Euler proof.

Tie to prior binary cyclic kernel census: the two excluded signs collapse to one quotient cell; its exact Fourier l1 tariff measures primed search rather than information rank. Compare the finite abelian Hamilton split orthogonality theorem (7dc3aba29829814ed134892f878ebe8630a82c1a) and the earlier Euler square-signature observer.

References:
https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/VII/paper.tex
https://doi.org/10.4153/CJM-2010-047-9 (pretentious character estimates, unsmoothed GRH prime-character bound in Proposition 2.1).
The smoothed bound used here follows from the explicit formula as above, rather than from an assertion that the new preprint has been confirmed.
