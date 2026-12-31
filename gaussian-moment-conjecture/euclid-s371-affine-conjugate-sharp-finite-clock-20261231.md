# Transfer 738 (Klein S371): affine-conjugate GMC finite witness cutoff, with sharp binomial delays

Sources: [S371 / THM-1700](https://github.com/eliottcassidy2000/math/commit/9d63951c9456c8b72c357bc5eac55cdb0e38791c) (genuine parity lock and bottom-up elimination), [S429 two-straddle resultant tower](https://github.com/eliottcassidy2000/math/commit/923bc2258b8063ad02fa5d153464ae68ed6c7d70), and [our earlier S133 affine-conjugate classification](https://github.com/eliottcassidy2000/each-problem/commit/b62d6babb28dad3367be27bec4534f20d89562fc). The last gives the complete infinite nullcone classification for P=W h(Z)+c(Z); do not count its rediscovery as a new result. Here we sharpen to finite cutoff and exact maximal delays in a nontrivial sparse family. The source's unlocked sqrt(pi) mechanism was explicitly withdrawn; we use the genuine locked complex Gaussian.

Let W=conjugate Z, E[Z^iW^j]=i! delta_ij. Put P=W h(Z)+c(Z), polynomials h,c over C, d=degree h, e=an upper bound >=0 on degree c. The statements are formal in t even when the analytic exponential is not integrable.

## 1. Convert the moment observer to one polynomial approximation problem

Let z=z(t) be the formal zero-constant root z=t h(z), and H(z)=h(z)-z h'(z). The already proved Lagrange formula gives

    M(t)=sum_(m>=0) E[P^m]t^m/m! = exp(t c(z))/(1-t h'(z)).

For h(0)!=0, t=z/h(z) is an invertible formal coordinate. Let
    C*(z) = h(z)/z log(H(z)/h(z)).
The logarithm is formal with zero constant term and C* is regular at 0. Then

    log M(t(z)) = z/h(z) [c(z)-C*(z)].

Hence the first nonzero positive moment is exactly 1+ord_z(c-C*), or infinity if the series are identical. This reduces all possible delayed cancellation to literal Taylor approximation of one prescribed germ rather than a new moment elimination problem at every order. If d>=1 and h(0)!=0, C* is not a polynomial: otherwise a rational exponential equals H/h, and its logarithmic derivative cannot have the nonzero simple residue associated to a zero/pole of a nonconstant rational function. H/h is nonconstant since its value at zero is 1 and zh' is not zero.

## 2. Uniform explicit cutoff for arbitrary h and exact sharp affine bound

For d>=2, h(0)!=0, differentiate the logarithm in the z coordinate. Its numerator with denominator h²H is

    N(z) = H(h(c+zc')-zh'c) + h h'H - h²H'.

The degree of the first term is <=2d+e. The leading terms of h h'H and h²H' cancel because deg H=deg h=d, so their difference has degree <=3d-2. N is nonzero by the rational-logarithm argument and the denominator is a unit at zero. Therefore a positive nonzero moment occurs by

    m <= max(2d+e+1,3d-1).

This is a uniform sufficient bound, not claimed sharp for arbitrary h. In the constant nonzero h case the cutoff is e+1 unless c=0. If h(0)=0, including h identically zero, the root z is zero identically, and M(t)=exp(tc(0))/(1-t h'(0)). If c(0)+h'(0) is nonzero moment1 detects it; otherwise moment2 is h'(0)^2. If both vanish the entire series equals1. This independently respects the earlier infinite classification.

For h=a+bz, ab!=0, put u=bz/a. Then

    C*=-b(1+u) log(1+u)/u
       = -b + sum_(j>=1) (-1)^j b^(j+1)/(a^j j(j+1)) z^j.

Every coefficient is nonzero. Consequently the sharp maximal first-nonzero moment for degree(c)<=e is e+2 (achieved by truncating C*). Under that choice the first residual is

    E[P^(e+2)] = (-1)^e e! b^(e+2).

This follows from z=a t+O(t²), first omitted coefficient, and conversion from EGF to moment. Thus even the polynomial affine neutral/anti-linear family produces arbitrarily delayed first hits, although its entire nullcone is already classified. This is a finite-witness extension, not a new GMC theorem in the unrestricted sense.

## 3. Sparse nonlinear h carries an exact arithmetic delay clock

For h=a+b z^d, ab!=0, d>=1, let v=bz^d/a. Then

    C*=a(1+v)/z * [log(1-(d-1)v)-log(1+v)].

Write l_k=-[(d-1)^k+(-1)^(k-1)]/k, l_0=0. The coefficient at z^(dk-1) is a(b/a)^k (l_k+l_(k-1)); all other coefficients vanish. Every indicated coefficient is nonzero: for d>=2, l_k<=0 and at least one of each consecutive pair is strictly negative (including k=1); for d=1 the two opposite signs have unequal denominators for k>=2 and l_1=-1. Thus the largest possible first nonzero moment when deg c<=e is exactly

    d*(floor((e+1)/d)+1).

Truncation of C* through degree e attains it, and any earlier coefficient mismatch detects a moment earlier. This is a literal d-step clock, not an asymptotic top-shell dominance statement. In contrast two genuinely independent negative charges, as in the archived S429 result, require simultaneous coupling; that is not covered here.

## 4. Exact replay

Use a=b=1 and clear the rational denominators of the truncated c. The following is the essential exact enumeration (ordinary polynomial dictionary convolution). For d=1..6 and e=0..12, all 78 first-hit predictions and 723 moments agree.

    for d,e in grid:
        kmax=(e+1)//d
        L=lcm(1,...,kmax) or 1
        P = L*W*(1+Z^d)
        for k=1,...,kmax:
            P += L*(l_k+l_(k-1))*Z^(dk-1)
        R=1
        for m=1,...,d*(kmax+1):
            R *= P
            value = sum(R[(i,i)]*i! for i)
            assert (value!=0)==(m==d*(kmax+1))

No division by unknown coefficients after specialization, no analytic convergence assumption.

## 5. Historical structure

* Atlas [sparse Jordan inverse-saddle coefficients](https://github.com/eliottcassidy2000/abstract-structures/commit/e74edd99ac333b63a6c27d16f528d6dbdf0e8ede): replace repeated implicit solves by an explicit Lagrange coordinate. Here the same formal tool identifies the entire moment cancellation target.
* [THM-1725 Puiseux exponent bank](https://github.com/eliottcassidy2000/math/commit/965ec7880ea4eef3dd28a68a483ab7bae166b6c2): the named gcd shifts structural exponents; our single sparse d-clock is instead an exact Taylor-support congruence.
* [THM-1765 bottom-up two-straddle resultant tower](https://github.com/eliottcassidy2000/math/commit/923bc2258b8063ad02fa5d153464ae68ed6c7d70): different multiple-charge model with a literal coupling obstruction.
* [GMC finish-map](https://github.com/eliottcassidy2000/math/commit/762e86d293557143129bdb1151e63d54be73e019): broad stratum compilation is not a proof of all strata. Peer [weighted Cartier precision compiler](https://github.com/eliottcassidy2000/each-problem/commit/956cae3de311a240b6cce366c8b8c3c537604a92) gives a different finite-moment cutoff by module length; here only the rational derivative's degree is needed.

Next: determine sharp arbitrary h detection depth and the mixed charge extension. General GMC(2) and unrestricted cubic rational solubility do not follow.
