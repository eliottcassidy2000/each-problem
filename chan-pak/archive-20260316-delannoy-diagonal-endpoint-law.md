# The diagonal Delannoy read has an exact endpoint law

Source: [S114](https://github.com/eliottcassidy2000/math/commit/5e91f5afadc19fa7654c5ac0fe219328d2e924a2). The archived spectral ratio on prime-indexed samples is not a primality criterion. For a separate exact check on the archived Delannoy weights, write D(i,j) for the number of lattice paths with steps east, north, and diagonal, and d_n=D(n,n). The last-step partition and symmetry give d_n=2D(n,n−1)+d_(n−1). Thus the Cayley coefficient A_n=[z^n]((1+z)/(1−z))^n=D(n,n)−D(n,n−1) is precisely (d_n+d_(n−1))/2 for n≥1. As a fraction of all diagonal paths this equals the probability that the final step is either one specified axial step or the diagonal step.

The bivariate rational generating function of D is 1/(1−x−y−xy). Substitute y=t/x and take the constant term in x to get
`Σ d_n t^n = ((1−t)^2−4t)^(-1/2)=(1−6t+t²)^(-1/2).`
Indeed the degree 2j term in the geometric expansion of (x+t/x)/(1−t) has constant coefficient binom(2j,j)t^j/(1−t)^(2j). The two singularities are 3±2√2; extracting the nearest square-root singularity gives d_n asymptotic to (3+2√2)^n / sqrt(π n (1−(3−2√2)^2)). Therefore the probability of the diagonal final step tends to 3−2√2, and A_n/d_n tends to 2−√2. The same limits hold on the primes or on any unbounded subsequence. They come from the lattice endpoint recurrence, not from any prime-specific distinction.

Equivalently A_n itself obeys a direct diagonal generating function: 1+Σ_(n≥1) A_n t^n=(1+(1+t)/sqrt(1−6t+t²))/2. This provides an exact cross-check separate from the weighted Hamilton permutation sequence.
