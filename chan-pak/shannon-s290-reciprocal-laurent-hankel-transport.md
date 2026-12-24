# Exact positive inverse of the S290 substitution on the reciprocal moment cone

Transfer 246/5413, [Session 290 marked-transform proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session290_core_descent_20261113/moonshine/PROOF.md). Source status: the seventy declared birth families have specific guarded descent, not a full selector; its transform
```
b_n=sum_{j=0}^n binom(n+j,n-j) q^(n-j) a_j,
B(y)=(1-qy)^(-1) A(y/(1-qy)^2)
```
is unitriangular with nonnegative coefficients for q>=0, but inverse does not preserve arbitrary coefficientwise positivity. This note gives an *exact* cone on which the inverse is positive, including finite Gram matrices and determinants. No physical tournament realization follows automatically.

## 1. The quadratic reciprocal coordinate and residual
Fix real q>0. Use Laurent variable x and set
```
u=x+q²/x-2q,    r=x-(u+q)=q-q²/x.
r²=qu-ur.
```
The Laurent ring R[x,x^-1] is a free rank-two module over R[u], with basis 1,r. Generation follows from x=u+q+r and x^-1=(q-r)/q²; the quadratic relation reduces higher powers. Independence: the nontrivial involution I:x->q²/x fixes u and sends r->-u-r. A formal relation P(u)+rQ(u)=0 minus its reflection gives (2r+u)Q(u)=0 in the domain; hence Q=0, and then P=0.

Given the arbitrary input moment functional a on polynomials in u (a(u^j)=a_j), define L(P(u)+rQ(u))=a(P). This is well-defined and satisfies L(rP)=0. Write x=u+q+r. The quadratic relation for x gives
```
x²-(u+2q)x+q²=0,
L[(1-xy)^(-1)]=a[(1-qy)/(1-(u+2q)y+q²y²)].
```
Interpret a coefficientwise; since L(x)=a(u+q), the numerator is exactly 1-qy. The denominator is (1-qy)^2-uy, yielding S290's transform. Thus L(x^n)=b_n for all n>=0. The negative moments are not additional unknowns: the involution satisfies
```
L(F(I x)) = L((q/x)F(x)),
L(x^-k)=q^(1-2k)b_(k-1), k>=1.
```
To see the first, write F=P+rQ. The reflected functional is a(P-uQ); multiplication by q/x=1-r/q gives the same value using r²=qu-ur. Apply to x^k for the second. The scale q must be positive for the cone assertion below.

## 2. Exact positivity and inverse
For every Laurent test F=P(u)+rQ(u),
```
L(F²) = a(P²)+q a(u Q²).
```
In particular nonnegativity of L on every Laurent square is equivalent to nonnegativity of a on both P² and uQ². This is the two-Hankel (Stieltjes) moment cone, in its purely algebraic PSD definition. Consequently a recovered inverse is coefficientwise nonnegative whenever the reciprocal Laurent Gram bank is PSD: each a_{2j}=a((u^j)^2) and a_{2j+1}=a(u(u^j)^2). Conversely every input in that moment cone yields PSD Laurent output. This does NOT say every coefficientwise nonnegative a lies in that cone.

There is a literal measure version. If a is supplied by a nonnegative measure mu on u>=0 with its moments finite, conditional on u=b put mass at the two roots x_± of x²-(b+2q)x+q². For b>0, the weights are w_+=(x_+-q)/(x_+-x_-) and w_-=(q-x_-)/(x_+-x_-), both positive, summing to 1. At b=0 use the single root q. The conditional mean is b+q and the residual variance is qb. This two-site kernel realizes exactly L and the output moments. Its weighted reciprocity is I_*nu=(q/x)nu. Conversely any positive measure nu on x>0 with finite Laurent moments satisfying this reciprocity disintegrates on reciprocal orbits; the high/low weight ratio is x_+/q. Pushing it forward by u=x+q²/x-2q recovers mu uniquely, and the preceding weights reconstruct nu. Equivalently reflection implies L(rP)=0 for any invariant P(u). This gives an explicit inverse on actual positive carriers, not just on formal series. Compact support suffices for all moment statements but is not required when the moments exist.

## 3. Exact finite Gram congruence and determinant
Let H_s=(a_(i+j))_(0<=i,j<s), H_s^+=(a_(i+j+1)), and let G_{2m+epsilon} be the Gram matrix L(x^(i+j)) for Laurent monomials indexed by -m,...,m-1+epsilon, epsilon in {0,1}. These entries are computed from the nonnegative-index b bank using the negative-moment formula. There is an invertible congruence to H_(m+epsilon) direct sum q H_m^+. In the Laurent basis ordered 1,x^-1,x,x^-2,x²,... use new basis 1,r,u,ru,u²,...; for epsilon=1 end at u^m, for epsilon=0 at ru^(m-1). Its triangular leading coefficients are 1 for each new positive power from u^j and -q^(2j) for new negative power from ru^(j-1). Hence the squared basis determinant is q^(2m(m+1)). Orthogonality from section 2 gives the precise formula
```
det G_(2m+epsilon)
 = q^(-2m²-m) det H_(m+epsilon) * det H_m^+.
```
The same congruence preserves rank and inertia. This is a finite, exact inverse diagnostic: input Hankel and shifted Hankel entries are PSD iff the corresponding output Laurent Gram is PSD. For instance B=1, the source's nonnegative but inverse-negative example, has the 2x2 Gram on (x^-1,1) equal [[0,1/q],[1/q,1]] with negative determinant -1/q². It fails at the first nontrivial positivity test. The usual ordinary Hankel Gram of B alone would not detect that failure; the reciprocal negative moments are the essential extra observer.

## 4. Exact replay
For q=1,2,3,4, take 60 finite input measures per q: trial t=0,...,59 has support j+t mod7, weights 1+j+t mod3, j=0,...,t mod5. Form a_i by integer powers and b_n by the binomial transform. For each m=1,...,4 and epsilon=0,1 form G using the negative relation. Multiply by q^(4m-1) to clear every denominator and compare Bareiss integer determinants to
```
det(q^(4m-1)G)*q^(2m²+m)
 = det(H)*det(Hplus)*q^((4m-1)*(2m+epsilon)).
```
All 1,920 exact comparisons match, including singular finite-support inputs. This replay is not the proof of positivity; the explicit quadratic basis is.

## Historical lenses
- [S111 source/sink score census](https://github.com/eliottcassidy2000/math/commit/0c7dabfc05b4afa3e44471bb3128f967187a6ac3) suggests retaining opposite ports rather than one scalar count. Here the literal opposite ports are reciprocal roots; no score extremum follows.
- [S97 exact two-band transport](https://github.com/eliottcassidy2000/math/commit/401f8115975f923e2564df97aa1852c87b514ee9) gives a pattern-preserving coordinate change under stated physical hypotheses. Our measure kernel likewise preserves the marked reciprocal mass, but is not an LRC result.
- [Klein S406 sound versus signed log-rate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2797-from-klein-2026-07-23-klein-s406-the-lrc-as-log-ra.md) motivates defining the exact positivity domain before interpreting a signed transform as a certificate.
- The peer's [mixed primary seam](https://github.com/eliottcassidy2000/each-problem/commit/702084f86ab55cbc061eb9a4a9ecaaab626d37f8) separates invariant subspaces; here the basis diagonalizes a quadratic module into unshifted and shifted moment forms (different field and object).

Next: can one exploit the literal positive two-site transport to build a finite-state compiler that preserves the nonnegative graph/port cone, rather than only a moment cone? The current theorem solves an algebraic positive-inverse issue on a restricted cone. It does not supply the seventy families' missing lower heads or a Chan–Pak selector.
