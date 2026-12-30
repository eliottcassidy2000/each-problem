# Transfer 433 (logical 2715): masked CRT Gauss degree and square-shell primitive frequency law

Source [KPS 2026-07-01 S23](https://github.com/eliottcassidy2000/math/commit/cff7daa5fff813c76d3312aed0a9b69055bc41c9), actual reflection, simulation and backlog. The product g_3*g_7=-sqrt(21), and the primitive character Gauss sum g_21=+sqrt(21), follow from the CRT product law. This is a correct scalar identity; it is not a combined LRC certificate. The archived inference that sqrt(21) lies in Q(sqrt(8463)) is false as proved in Transfer 431. The new question is what happens when the factors carry *actual marks*. This also gives an exact answer to Hardy's [square-shell class-number mean](https://github.com/eliottcassidy2000/each-problem/commit/10e976ac8ea492a56aaa016e18a093c33d815fd9) nonzero-frequency question, using the same conductor separation.

## 1. Product mask degree, exactly

Let p_i be distinct primes 3 mod 4, i=1..r, E_i nonempty symmetric masks on the nonzero residues, and d_i the minimal binary period on the (p_i-1)/2 opposite pairs as in Transfer 431. Let N=prod p_i, E the CRT product of the E_i. Write
 T(E)=sum_(a in E) (prod chi_(p_i)(a)) e(a/N), e(x)=exp(2pi i x).
CRT writes this as prod G_i, where G_i is the appropriate unit-frequency conjugate of each local twisted masked sum. Each G_i nonzero, of degree 2d_i. The Galois group of Q(zeta_N) is the product of the local cyclotomic Galois groups. Then **[Q(T(E)):Q]=2 prod d_i**, and the value is real for even r, imaginary for odd r.

Proof: the local fields Q(zeta_(p_i)) are linearly disjoint, with any one intersecting the product of the others in Q. If a product automorphism fixes T, each ratio sigma_i(G_i)/G_i belongs to the i-th field and equals the inverse of the product of all other ratios, hence is rational. Since sigma_i has finite order the ratio is +1 or -1. The local stabilizer has size (p_i-1)/(2d_i); the negative coset has the same size since complex conjugation sends G_i to -G_i. The sign vector must have product +1: exactly 2^(r-1) possibilities. Orbit-stabilizer gives the formula. Full masks give d_i=1, recovering the quadratic Gauss product. But on 21, a full mod-3 mask times a proper nonempty mod-7 mask has degree SIX, not two. At least one genuine local support change breaks the scalar quadratic simplification. This is a statement about product masks, not arbitrary CRT masks which may also correlate across primes.

## 2. All squarefree-wheel frequencies as explicit nested conductor terms

Use Hardy's definitions C_D(x)=#units in [1,x]-alpha_D*x, alpha_D=phi(D)/D, G_D(n)=C_D(n²)-C_D(n), for squarefree D. His shell error is Delta G_D(n). Let normalized Fourier coefficients be hat F(k)=D^-1 sum_n F(n)e(-kn/D). Put
 c_f(a)= -1/[f(1-e(-a/f))]  (a a unit mod f, f>1),
 B_f(n)=sum_(a unit f)c_f(a)(e(a n²/f)-e(a n/f)).
Then
 **G_D(n)=-sum_(f|D,f>1) mu(f) alpha_(D/f) B_f(n).**
Proof: the Fourier coefficient of {x/d} at nonzero b mod d is -1/[d(1-e(-b/d))], by a finite geometric sum derivative. Reduce b/d=a/f: its coefficient is (f/d)c_f(a). In C_D(x)=-sum_(d|D)mu(d){x/d}, interchange divisors and use sum_(d:f|d|D)mu(d)f/d=mu(f)alpha_(D/f). The constants cancel. There is also exact integer evaluation without roots of unity:
 f B_f(n)=sum_(d|f)mu(f/d)(n² mod d - n mod d),
 by ordinary divisor inversion of the sawtooth difference. Thus the decomposition itself has a reproducible exact integer test.

For a frequency k/D=a/e in lowest terms with e>1, only f multiples of e contribute. Define normalized quadratic sum
 Q_f(b,h)=f^-1 sum_(n mod f)e((b n²-hn)/f).
Then
 hat G_D(k)=mu(e)alpha_(D/e)c_e(a)
       - sum_(e|f|D)mu(f)alpha_(D/f) sum_(b unit f)c_f(b) Q_f(b,a f/e).
This is an exact conductor-resolved nonzero-mode formula. CRT splits each Q into local quadratic sums with the inverse-modulus factors in the phases. For each odd prime dividing f the absolute local value is p^-1/2: complete the square, and square the modulus by the invertible (x-y,x+y) substitution. For the prime 2 the local sum is 1 when the linear argument is odd and 0 when even, since b is odd. Therefore |Q_f| is either 0 (when 2|f and 2 does not divide e) or (f/gcd(f,2))^-1/2. The product square-root bound is exact, not an independence assumption.

## 3. Uniform primitive estimate and binary decoupling

Set H_m=sum_(j=1)^m 1/j and f_odd=f/gcd(f,2).
 sum_(b unit f)|c_f(b)| <= (1/2) H_floor(f/2),
 since |1-e(-b/f)|=2sin(pi min(b,f-b)/f)>=4min(b,f-b)/f.
Thus the error from the named linear mode in the preceding expression is bounded by
 (1/2) sum_(e|f|D, 2|f => 2|e) alpha_(D/f) H_floor(f/2)/sqrt(f_odd).
In particular for full conductor (k,D)=1:
 |hat G_D(k)-mu(D)c_D(k)| <= H_floor(D/2)/(2sqrt(D_odd)).
At k=1 the linear mode has modulus ->1/(2pi) as D tends to infinity along squarefree values; hence the primitive potential does NOT uniformly tend to zero even though the quadratic correction does. The shell takes a first difference:
 |hat(Delta G_D)(k)+mu(D)e(k/D)/D| <= |e(k/D)-1| H_floor(D/2)/(2sqrt(D_odd)),
 because (e(k/D)-1)c_D(k)=-e(k/D)/D. This suppresses the named low-frequency linear mode exactly. Bounds per frequency alone still do not imply pointwise positivity for a growing wheel; summing over all frequencies is not free.

There is an all-depth binary identity for every odd squarefree D:
 (G_(2D)(n)+G_(2D)(n+D))/2 = G_D(n)/2.
Indeed the average on the left keeps precisely the odd-conductor modes. Even f contributions to the quadratic term at these frequencies vanish by the prime-2 local factor, and the linear term can only have f=e odd. The remaining alpha factor supplies 1/2. The zero mode follows by the same argument with local h=0 (even f terms vanish because b odd); the linear B_f term has zero average. Thus the class-number mean halving is just the zero-mode instance of a whole function identity. The centered shell inherits it by differentiation.

Exact integer replay: 48,232 n,D pairs for squarefree D<=400 matched the divisor expression for D*G_D; 8,025 n,D pairs for odd squarefree D<=200 matched the binary averaging identity. The analytic local-Gauss proof supplies the all-D frequency formula and bound; no finite floating-point claim is used. This responds to the actual joint-conductor question, not the unproved pointwise Legendre or Hardy estimates.

## Three fresh roots and peer bridge

- [Primitive Fourier corrections to Collatz comparison counts](https://github.com/eliottcassidy2000/math/commit/184f86e03a5820437e6e3b7ee74a87e1b36c1200) marks the exact highest-bit conductor rather than a global spectrum. Here the prime-2 averaging removes exactly the even-conductor bank.
- [Higher integral Fourier CRT seams](https://github.com/eliottcassidy2000/math/commit/80acda8ac8d7a767eadf1a80534ab675d6613537) distinguishes factorization over a local field from independent integral coordinates; our product-mask field degree accounts for common sign stabilizers, not an integral Smith claim.
- [Scalar characters at common-depth vs product limits](https://github.com/eliottcassidy2000/math/commit/94d91d88447db1384d73de8128af4ce307730251) explains why an apparently complete local bank may discard common information; the finite analogue here is the product sign constraint.
- Hardy's [class-number wheel potential](https://github.com/eliottcassidy2000/each-problem/commit/10e976ac8ea492a56aaa016e18a093c33d815fd9) provides the physical endpoint identity. The exact conductor decomposition refines his zero-frequency mean into a named spectral bank, and identifies a nonvanishing primitive low mode. Parmenides's physical lower-conductor mask image provides a complementary warning: local count symmetry, not a source-independent Gauss product, governs the actual field complexity.

The S23 backlog's three external leads (LTC left-right squares, strategic circular coverage, formal tiling proof pipeline) are recorded proposals, not used as premises here. The next named session S24 addresses the first. No unrestricted open problem resolved.
