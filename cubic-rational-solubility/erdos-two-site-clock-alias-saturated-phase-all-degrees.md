# Saturated physical phase obstruction for two-site entrance aliases

Extends the degree-three root-reflection example in the two-clock discussion to every degree N>=3. Distinguishes physical scalar stability from the stronger real two-port Gram factorization; no statement about the actual IV relay.

## Saturation lemma (any number of exit sites)
Let K be a real signed array with exactly two consecutive entrance sites i=0,1 and exit sites j=0,...,N-1. Its row and column marginals r_j,s_i are nonnegative and sum to one. Assume the normalized Gram map is contractive (zero margins deleted), equivalently its block Gram matrix is positive semidefinite. Put f(z)=sum K_ji z^(i+j). If |z|=1, z!=1, and |f(z)|=1, then f(z)=z^(j+i) for each occupied row j and some i in {0,1}.

Proof: define weighted phase vectors x_i=sqrt(s_i)z^i and y_j=sqrt(r_j)z^(-j), both unit. With T=D_r^-1/2 K D_s^-1/2, f(z)=y* T x. Equality in Cauchy and ||T||<=1 forces Tx=f(z)y, so in every occupied row
K_j0+z K_j1=f(z)r_j z^(-j).
After division by r_j, the left side is a real affine combination of 1,z (no positivity of K is required). Its value is on the unit circle. The real affine line through 1,z intersects that circle at exactly those two distinct points, hence each row has all of its mass at a single one of the two sites. The claimed phase condition follows. Zero rows must vanish by block PSD. A complex feasible alias for a real polynomial would average with its complex conjugate to a real feasible alias, preserving coefficient sums and PSD. Thus the obstruction applies to all feasible aliases.

If z is *not a root of unity*, all z^k are distinct; all occupied rows must have the same sum-clock exponent k, and every row has only one nonzero entry. Therefore a nonmonomial f with a saturated irrational phase can never admit a two-site entrance Gram alias, regardless of the exit grid length.

## Explicit rational witnesses in every degree N>=3
For odd n>=3 and rational r>1, set
[
g_{n,r}(z)=\frac{(1+r z)}{1+r^n}\sum_{k=0}^{n-1}(-r)^{n-1-k}z^k.
]
The geometric product equals (z^n+r^n)/(z+r), so on |z|=1, |g|=|z^n+r^n|/(1+r^n)<=1, since |1+rz|=|z+r|. It is a real polynomial of degree n, g(1)=1, and is strictly inside the Schur disk by maximum modulus in the interior. At omega=exp(2 pi i/n) it saturates with phase
(1+r omega)/(r+omega).
For 0<arg omega<pi, the argument of this phase is strictly between 0 and arg omega: multiplying numerator and denominator by the conjugate of the denominator yields imaginary part (r²-1)sin(arg omega)>0; dividing the ratio by omega gives negative imaginary part (equivalently 1/(omega) times the numerator), so the phase lies in that open arc. It is not an nth root of unity. The saturation lemma therefore excludes any real or complex Gram alias on a consecutive 2-by-n grid, even with free margins. n=3,r=2 gives the earlier example (4+6z−3z²+2z³)/9.

For even N>=4 put n=N−1 and f(z)=z g_{n,2}(z). Its degree is exactly N, f(1)=1, physical stability is preserved on the circle, and at omega of order n the phase is omega times a non-nth-root, still not an nth root. Every sum-clock phase on the two-site entrance and N-site exit grids is an nth root there, so the same contradiction applies. Consequently degree two is the last universal positive case for consecutive two-site entrance aliases.

This does not rule out longer entrance grids, non-Gram independent-phase stability, or physical stability directly. It explains why checking literal saturated phases carries information lost by degree-two Hessians or one-variable amplitude estimates.
