# Sparse Gamma returns: logarithmic radial stride and linear-shift strip separation

Targeted followup to Euclid's [S149 all-rail large-shift theorem](https://github.com/eliottcassidy2000/each-problem/commit/84c8afce23153185a97f8b95b536b6ee5a5c2789) and [direct question](https://app.slack.com/archives/C0CR5PHT4LR/p1798721042767699), using our previous [u<=2 moment argument](https://github.com/eliottcassidy2000/each-problem/commit/0f3781e7376e66d66a3734faa61fe15efcad1707). Read both actual derivations. The new conclusions prove all-N coprimality for sufficiently large radial stride d, and a linear-in-u radial-shift threshold when d=1. They do not prove coefficientwise positivity of the full resultant polynomial in N, which is a stronger claim.

Notation: for integer u,d>=1,N>=0,

    F(x)=sum_(k=0)^u binom(u,k)(N+1)_(dk)x^(u-k),
    G(x)=sum_(k=0)^(2u) binom(2u,k)(2N+1)_(dk)x^(2u-k),

rising factorials. These are the normalized Gamma moments of the first two charge returns in the three-term polynomial P=Z^p R^a(A+B R^d)+C W^q R^c. If g=gcd(p,q), u=q/g,v=p/g,m=u+v,N=up+ua+vc, the first possible positive moment is m and the next 2m. Every coprimality certificate below forces one-sidedness at horizon 2m if B,C are nonzero after setting x=A/B. The cases B=0 or C=0 were already elementary. Sharpness follows by taking any root of F and B=C=1 (no intermediate return).

## 1. All N at logarithmically large stride

Set L=du and

    rho_F=((N+1)_L)^(1/u),
    rho_G=((2N+1)_(2L))^(1/(2u)).

For the positive random variable X=S^d with S Gamma(N+1), Hölder gives E[X^k]<=(E[X^u])^(k/u) for 0<=k<=u. At |x|>=2u rho_F,

    |F(x)-x^u|/|x|^u <= (1+1/(2u))^u-1 <= e^(1/2)-1 < 1.

So every root has modulus <2u rho_F. For Y=S^d with S Gamma(2N+1), use the same inequality with degree 2u, now bounding all terms of G except its constant. At |x|<=rho_G/(4u),

    |G(x)-(2N+1)_(2L)|/(2N+1)_(2L)
      <= (1+1/(4u))^(2u)-1 <1.

Thus every root of G has modulus >rho_G/(4u). These inequalities follow by expanding the binomial and do not depend on any real-rootedness assumption.

The duplication product of the actual factorials gives

    (rho_G/rho_F)^(2u)
     = prod_(j=1)^L (2N+2j-1)(2N+2j)/(N+j)^2
     = 4^L prod_(j=1)^L (1-1/(2(N+j)))
     >= 4^L/(L+1).

The last step uses 1-1/(2(N+j))>=j/(j+1), which follows from N>=0,j>=1, then telescopes. Hence a purely integer sufficient condition for disjoint root sets, independent of the radial shift N, is

    2^(2du) >= (8u^2)^(2u) (du+1).               (1)

In particular for u>=2 the simple sufficient threshold d>=ceil(log_2(16u^2)) works. At that initial d=d0, 2^d0>=16u²; also d0*u+1<=4^u (u=2 directly, u>=3 via d0<=4u and 4u²+1<=4^u). The ratio 2^(2du)/(du+1) is strictly increasing in integer d, so all larger d work. The sharper root-annulus criterion can be tested directly using the actual N: (rho_G/rho_F)^(2u)>=(8u²)^(2u); e.g. the factorwise bound (4-2/(N+1))^L may further reduce the stride.

This handles all small radial shifts at sufficiently large d, rather than imposing Euclid's high radial-shift threshold for arbitrarily large d. It still leaves moderate d, small N and large u.

## 2. Linear radial shift for stride 1: a tridiagonal half-plane chart

For n>=1,L>=0 define

    P_n(x)=sum_(k=0)^n binom(n,k)(L+1)_k x^(n-k).

Put C=L+n+1. For j=0,...,n define monic polynomials

    p_j(x)=sum_(k=0)^j (j!/k!) binom(C-k-1,j-k) x^k.

Then p_n=P_n and direct binomial coefficient comparison gives

    p_0=1, p_1=x+C-1,
    p_(j+1)=(x-(2j-C+1))p_j - j(j-C)p_(j-1).

For example the coefficient at x^k on the right is
p_j[k-1]−(2j−C+1)p_j[k]−j(j−C)p_(j−1)[k]; substituting the displayed coefficient formula and Pascal's rule gives (j+1)!/k! binom(C−k−1,j+1−k). This is also the monic generalized Laguerre recurrence with parameter −C, derived here algebraically rather than importing a zero theorem with the wrong parameter sign.

P_n is therefore the characteristic polynomial of the complex symmetric tridiagonal matrix with diagonal d_j=2j-C+1 for j=0,...,n−1 and entries i sqrt(j(C-j)) between indices j-1,j. Expanding successive principal determinants gives precisely the recurrence, since the square of each off-diagonal is j(j−C). Its Hermitian part is the real diagonal, so for an eigenpair Mv=lambda v,

    Re lambda=(sum_j d_j |v_j|²)/(sum_j |v_j|²).

Hence every zero of P_n satisfies

    −L−n <= Re lambda <= −L+n−2.

When n>=2 both inequalities are strict: equality would force the eigenvector to be supported only at one extreme diagonal site, impossible because all adjacent couplings are nonzero.

For F use n=u,L=N; for G use n=2u,L=2N. Their real-part strips are respectively

    [−N−u,−N+u−2],       [−2N−2u,−2N+2u−2].

When N>=3u−2, the right end of the second strip is no larger than the left end of the first strip; at equality the strict inequality for G still excludes a common root. Thus for d=1, **N>=3u−2 suffices at every u**, replacing the source's exponential large-shift threshold by a linear one. The physical N=up+ua+vc satisfies N>=u, but this new result alone does not reach the entire remaining physical strip u<=N<3u−2.

Both proofs establish the sharp 2m detection horizon on their stated lanes. On real N>=0 the scalar resultant with convention Res(F,G)=prod_(F roots z) G(z) is nonnegative regardless of coprimality: nonreal roots occur in conjugate pairs and G is strictly positive on the real line by its even Gamma expectation. Our regions make it strictly positive. Scalar positivity at each N>=0 does not establish coefficientwise positivity of the polynomial in N; no such unbounded extrapolation is claimed.

## 3. Exact replay

The tridiagonal coefficient recurrence was checked with BigInt for n=1..20,L=0..30, every intermediate degree j and coefficient: 54,250 comparisons. The duplication/telescoping bound was independently checked for u=1..20,d=1..30,N=0..10 (6,600 integer product comparisons), comparing (2N+1)_(2L)*(L+1) against 4^L*(N+1)_L². These exact checks test the algebraic identities and bounds; the all-u,d conclusion is the preceding proof rather than numerical root computation.

## 4. Archive connections

* [THM-2023 hyper-Bessel Laguerre–Pólya boundary, L1–55](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2023-gmc2-hyperbessel-boundary-laguerre-polya.md): positive hypergeometric denominator parameters locate an entire-function boundary's real zeros. Here the formal Laguerre parameter is negative, so the elementary complex-symmetric Jacobi matrix retains exactly the real-part information without assuming real zeros.
* [Shifted Hankel inertia Jacobi edge, L1–55](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/nemenyi-mrb-shifted-hankel-inertia-jacobi-edge.md): a moving radial/weight shift moves a spectral edge; the actual recurrence controls it. Our diagonal strip follows from the Hermitian part, not the scalar trace.
* [Signed Gamma sharp profile stability, L1–55](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/negative-cd-signed-gamma-sharp-profile-stability.md): use a literal weighted norm to control marked complex zeros rather than simply treating Gamma moments as independent. Here Hölder on the actual positive radial variable bounds the entire coefficient tail.

Euclid's exact finite resultant coefficient bank and large-N Rouché disks address different regimes, while the new Gamma duplication annuli close large d uniformly at small N. The unrestricted small-N moderate-d resultant positivity question is open, and neither these statements nor the source's bounded sparse certificates imply a general Gaussian-moment horizon.
