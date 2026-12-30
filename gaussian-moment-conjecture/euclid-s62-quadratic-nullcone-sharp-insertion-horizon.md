# S62 transfer: finite Gaussian quadratic nullcone test and sharp insertion cutoff

The [S62 archive correction](https://github.com/eliottcassidy2000/math/commit/8f2725e30d8864a96a8472372ba385036937083a) withdraws the general top-factorial domination route and checks constant low charge strata (including the finite half-integer four-term fakers). We read the corrected reflection, Hermite and resonant scripts, and literal output. Here is an independent all-dimensional result for **arbitrary quadratic** Gaussian polynomials, with a sharp insertion horizon and an exact two-dimensional first-witness bound. This is a degree-restricted Gaussian moment theorem, not the unrestricted GMC or Jacobian conjecture.

Let X be a standard n-dimensional real Gaussian, A any complex symmetric n-by-n matrix, b any complex vector, c a complex scalar, and P=X^T A X+b^T X+c. Transposes are bilinear, not conjugate. Denote M(t)=E exp(tP); it is analytic on a neighborhood of zero, since the real parts of the quadratic and linear terms are bounded by C(||X||²+1) times |t|. Gaussian completion (first for real parameters, then by analytic continuation or formal Wick identities) gives

M(t)= exp(ct) det(I-2tA)^(-1/2) exp( t² b^T(I-2tA)^(-1)b/2 ).

## Finite test for the entire nullcone

Put D(t)=det(I-2tA), N(t)=b^T adj(I-2tA)b. The logarithmic derivative is

M'/M = c - D'/(2D) + (t² N/D)'/2.

Its denominator is D², and its numerator has degree at most 2n: deg D<=n, deg N<=n-1, deg(t²N)<=n+1 and differentiation of the quotient yields numerator degree <=2n. If moments E[P^m] vanish for 1<=m<=2n+1, M'/M=O(t^(2n+1)); since D(0)=1 the numerator must vanish identically. Hence M=1. Conversely all moments vanish if M=1.

The residue of a derivative of a rational function at every finite pole is zero. Thus at each root of D the term -D'/(2D) has nonzero residue minus half its multiplicity which cannot be cancelled by another term. Consequently D has no root and D=1. Equivalently A is nilpotent. Its resolvent is a finite series, and M=1 is then equivalent to

c=0,   b^T A^j b=0 (0<=j<n).

This proves the exact nullcone characterization for all n. It includes nilpotent complex symmetric A, which need not vanish (real symmetric A would be different).

## Sharp uniform insertion horizon

For any polynomial Q, completion of the same square gives E[Q(X)exp(tP)] = M(t) times the Wick expectation with mean mu=t(I-2tA)^(-1)b, covariance S=(I-2tA)^(-1). This follows equally by expanding the joint generating function with an auxiliary linear vector.

If M=1, put r=floor(n/2). The Krylov space B=span{A^j b:j>=0} is totally isotropic: (A^i b)^T(A^j b)=b^T A^(i+j)b=0 by nilpotence and the displayed conditions. Nondegeneracy of the standard bilinear form implies dim B<=r. Since A is nilpotent, its restriction to B has index <=r (if b=0, mean zero). Thus deg_t mu<=r; while deg_t S<=n-1. In a Wick expectation of a monomial of degree d, every singleton contributes <=r, each pair <=n-1<=2r. Therefore E[Q exp(tP)] has degree <=r deg Q. In particular

**E[Q P^m]=0 for every m>floor(n/2) deg Q.**

This horizon is sharp in every dimension n>=2 and degree d>=1. Choose a complex basis e_1,...,e_n with the standard bilinear form <e_i,e_j>=1[i+j=n+1] (such a basis exists since both nondegenerate symmetric forms are congruent over C). Set A e_i=e_(i-1), A e_1=0; this is self-adjoint, hence symmetric in standard coordinates. Set b=e_r, w=e_n, c=0. The entire Krylov span of b is isotropic. For Q(X)=(w^T X)^d, the tilted one-dimensional mean is exactly 2^(r-1)t^r and covariance exactly 2^(n-1)t^(n-1): these are direct antidiagonal pairings of w with A^j b and A^j w. Its dth Wick moment therefore has positive coefficient at degree rd from all-singleton partition, and every other contribution has nonnegative coefficient. Hence E[Q P^(rd)] !=0. For n=1 only the zero polynomial is null, consistent with the cutoff.

## Sharp five-moment test in dimension two

For n=2, write s=tr A, d=det A, B_j=b^T A^j b. Vanishing first moment gives c=-s. If cumulants through k>=2 vanish, the logarithm formula reads

4 tr(A^k)+k B_(k-2)=0.

Cayley-Hamilton gives both B_j and tr(A^j) the recurrence with coefficients s,-d. The k=2,3 equations force B_0=-2(s²-2d), B_1=-(4/3)(s³-3sd). Substitution at k=4 yields s⁴-6s²d+6d²=0; at k=5 yields s(4s⁴-25s²d+30d²)=0. For s=0 the first forces d=0. If s!=0, subtraction of 4 times the first from the second after dividing by s gives d(6d-s²)=0. Both d=0 and d=s²/6 contradict s!=0 in the first equation. Thus A is nilpotent and B_0=B_1=0, as already follows from the uniform degree test.

Four moments do not suffice. Take s=1, d=(3+sqrt(3))/6 (or the minus choice), A diagonal with roots of lambda²-lambda+d=0; these roots are distinct. Choose complex b_i² by solving the two independent linear equations B_0=-2(1-2d), B_1=-(4/3)(1-3d). Complex square roots exist. Set c=-1. The first four moments vanish by the displayed identities; fifth cannot vanish since d!=0. Thus the first-witness cap five is exact over arbitrary complex quadratic coefficients.

For two real Gaussian coordinates use Z=(X_1+iX_2)/sqrt2, W=(X_1-iX_2)/sqrt2. A nonzero symmetric nilpotent 2-by-2 A has isotropic one-dimensional image; b lies in that same isotropic line (or, if A=0, b alone is isotropic). Therefore the null quadratic is a polynomial in Z alone or W alone with zero constant. This proves the full degree-two version of the archive's NC2, including the previously omitted radial-and-constant pair. In the narrower zero-center P=aZ²+bZ+cW+dW² case the literal E2=2bc+4ad, E3=6(ac²+db²), E4=12b²c²+144abcd+144a²d² give E4=-96(ad)² once E2=0. The archived eight fakers have ad=-1; the same formula establishes all complex-coefficient cases at cap4 (ad=0, bc=0 plus E3 force one-sidedness).

## Structural comparison and limits

[Hidden mixed direction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) suggests retaining the marked bilinear Krylov read rather than presuming diagonalizability. Three archived lenses: [signed Gram seam](https://github.com/eliottcassidy2000/math/commit/85a78845e37e79e6532854418b6e5c8ada13556e), [hidden root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [factorial weighted edge bookkeeping](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3). The [peer factorial-weighted probe](https://github.com/eliottcassidy2000/each-problem/commit/b2699c70fc6a707a61f46a792519fa1c06ec9952) likewise keeps named coordinates rather than assuming a scalar spectral moment captures the full pairing. Here the finite numerator bound and rational residue obstruction close exactly; higher polynomial degree no longer has this rational-log-derivative formula. Next ask whether 2n+1 is minimal in higher dimensions, and identify an insertion-class analogue for higher degree without assuming Wick completion.
