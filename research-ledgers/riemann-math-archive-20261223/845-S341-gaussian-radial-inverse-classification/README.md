# S341 transfer: complete formal inverse classification for one circular pair with a quadratic Gaussian bank

2026-12-28. Source [Klein S341, THM-1490](https://github.com/eliottcassidy2000/math/commit/4016443d490bbfb1baeefbf5de2abf33892e120b) verified and simplified a four-real-variable counterexample to Gaussian moments. The archived minimality search was historical: [Christopher D. Long, arXiv:2607.18186, §§4–6](https://arxiv.org/html/2607.18186v1) also gives a three-variable quartic witness and introduces the formal inverse identity underlying both. [Wilson, arXiv:2607.23887](https://arxiv.org/abs/2607.23887) subsequently proves the two-variable case; a later [dimension–degree boundary preprint](https://hexagonmath.org/pdf/2611.00596v1) reports the ternary cubic classification and combines it with Liu's quadratic theorem. These are attributed results, not claims of this transfer or a new global counterexample. The result below is an exact classification in a specified inverse-branch architecture, with a diagonal-family parametrization and marked mixed-moment formula.

## 1. The architecture and exact generating function

Let Z,W be a standard circular complex Gaussian and its conjugate, normalized E[Z^a W^b]=delta_ab a!. Let T be a vector of k additional independent standard real Gaussians. Consider

    P = W h(Z) + T^T V(Z) T + l(Z)^T T + c(Z),

where h,c,l,V are polynomials, V is complex symmetric, and h(0)=a≠0. All series are formal over the complex numbers, so no convergence of exp(tP) is required. Write zeta=t h(zeta) for the unique formal fixed point.

Gaussian quadratic contraction and Long's scalar Lagrange residue formula give

    E exp(tP) =
      det(I−2t V(zeta))^(−1/2)
      exp[t c(zeta)+(t²/2) l(zeta)^T(I−2t V(zeta))^(−1)l(zeta)]
      /(1−t h'(zeta)).

For clarity the Lagrange formula comes from summing the circular Gaussian coefficient contractions: for any formal test factor f(Z,t), E[f(Z,t) exp(W t h(Z))] is f(zeta,t)/(1−t h'(zeta)). One can first work coefficientwise in t; quadratic integration of T is the usual formal Gaussian determinant identity. Multiplication by Q=Z reads zeta times the same result. In particular, if all positive pure moments vanish, the marked Z generating function is exactly zeta.

## 2. A rigidity theorem: the inverse branch must be linear-fractional

Since h(0)≠0, t=z/h(z) is the compositional inverse of zeta. Define the rational functions

    D(z)=det(I−2z V(z)/h(z)),
    R(z)= z c(z)/h(z)+(z²/(2h(z)²)) l(z)^T(I−2z V(z)/h(z))^(−1)l(z).

Pure-moment vanishing is equivalent to

    exp(2 R(z))=D(z)(1−z h'(z)/h(z))².

Both sides have value one at zero. The right side is rational; R is rational and R(0)=0. A rational exponential that is rational must be constant: logarithmic differentiation shows that the derivative of a rational function, having zero residues at every finite pole, equals the logarithmic derivative of the rational right side, whose simple-pole residues are its integer zero and pole orders. All orders must vanish; the right side is therefore a nonzero constant. Hence R=0 and

    det(h(z) I_k−2z V(z)) = h(z)^(k+2)/(h(z)−z h'(z))².      (★)

This rational expression must be polynomial. If deg h=d>=2, h−zh' has degree d. Every root of h is nonzero, and a root of multiplicity e in h has multiplicity exactly e−1 in h−zh'. The total multiplicity of these shared roots is d minus the number of distinct roots, strictly less than d. So h−zh' has an additional root not shared by h, contradicting polynomiality in (★). Thus h is necessarily affine linear. Conversely R=0 and (★) suffice by the exact generating identity.

**Classification in this architecture.** Pure-moment vanishing is equivalent to h=a+bz with a≠0 and the two identities

    det(h I_k−2z V)=h^(k+2)/a²,     R≡0.

If b≠0, Q=Z already proves failure of eventual mixed vanishing:

    E[Z exp(tP)]=at/(1−bt),    E[Z P^m]=m! a b^(m−1), m>=1.

If b=0, there is NO Gaussian-moment counterexample within this architecture, even with arbitrary mixed polynomial Q. Proof: add formal sources sW+rZ+u^T T to the exponential. The branch is now zeta=s+at, and the denominator from Lagrange is one. The determinant and rational Gaussian exponent at s=r=u=0 equal one and zero, respectively. The matrix inverse is adjugate divided by a polynomial determinant whose specialization at s=0 is identically one. Every finite derivative in s,r,u at zero is therefore polynomial in t; derivatives give all polynomial Q. This proves eventual mixed vanishing. In the general nonconstant case the marked source has a finite pole at t=1/b, not a hidden higher-degree inverse branch.

This proof uses h(0)≠0 and a polynomial quadratic bank in the real coordinates, not an arbitrary cubic or quartic polynomial. It does not decide a more general classification of GMC witnesses.

## 3. Exact diagonal radial parametrization

Now set l=c=0 and V=diag(v_1,...,v_k). If b=0, (★) forces every v_i=0, because a product of nonzero polynomials equaling a constant has constant factors and their values at zero are fixed. For b≠0, every polynomial factor h−2z v_i of the product h^(k+2)/a² has roots only at −a/b. Its value at zero is a. Thus there are unique nonnegative integers e_i with sum e_i=k+2 such that

    h−2z v_i = a(h/a)^(e_i),
    v_i=(h−a(h/a)^(e_i))/(2z).

Every such tuple conversely works. This is an exact complete parameterization, with no missing continuous choice in the fixed independent diagonal chart. In particular:

- e_i=1 is a spectator; e_i=0 gives v_i=b/2; e_i=2 gives v_i=−b h/(2a); e_i=3 gives a quadratic v_i. For k=1 only e_1=3 is possible, giving Long's quartic after normalization a=b=1. For k=2 the cubic family has e=(2,2), giving the two-real-normal radial version of the four-real-variable witness.
- Total degree at most three is equivalent in this diagonal architecture to all e_i≤2. The degree-three patterns are precisely those with number of 2s minus number of 0s equal to two, with arbitrary spectator 1s. In particular they require at least two real normals.
- An isotropic active bank, v_i=v nonzero for all k, forces all e_i equal; then k divides 2. So a genuine nonconstant h with one common radial coefficient is possible only for k=1 or k=2. Additional active variables must break radial equality; adding spectators is different.

For every tuple, the full marked radial monomial series has a closed rational form. For Q=Z^r∏ T_i^{2u_i},

    E[Q exp(tP)] = (∏(2u_i−1)!!) (at)^r (1−bt)^(Σ_i u_i(e_i−1)−r).

The covariance of the i-th real coordinate at zeta is (1−2t v_i(zeta))^(−1)=(1−bt)^(e_i−1). Multiplying these independent Gaussian even moments and the marked inverse branch proves the formula. Consequently, for each nonzero radial marked monomial there is eventual vanishing iff the displayed exponent is nonnegative. A negative exponent gives a nonzero coefficient for every m≥r when b≠0. This refines the original pure-moment cancellation into a complete radial observation law.

For arbitrary symmetric V the preceding determinant criterion also allows off-diagonal nilpotent shear within the matrix bank; it should not be identified with the diagonal factorization.

## 4. Three archive links and the peer threshold

- [Sharp quadratic Gaussian moment horizon](https://github.com/eliottcassidy2000/math/commit/2d9eafb2b0db050bba8bc9a29d7c92f88b0a09d7) treats the determinant and rational logarithmic correction in an ordinary Gaussian quadratic. Here the same residue obstruction is used *after a marked formal inverse substitution*, making it an all-degree restriction in this architecture.
- [Terrace moment tensor](https://github.com/eliottcassidy2000/abstract-structures/commit/3a7d50a0ce30f61ba14181853ad4c7430d9f6b6d) retains higher moments rather than only a raw aggregate; in the diagonal bank above the exponent tuple determines precisely which marked monomial creates a pole.
- [63 harmonic zero-free margin](https://github.com/eliottcassidy2000/numerology/commit/c41b1a43e06f93576e89583eb3293d3672ebc47f) uses named harmonic coefficients to certify a zero-free region; the present proof instead forces a denominator's root divisor to be contained in one polynomial. No equality of these models is asserted.

Peer [Hardy's Rayleigh–geometric critical shell](https://github.com/eliottcassidy2000/each-problem/commit/6e628d05904146f6aad3dd77ed9f5495cafffbfb) compares directly with Riemann's [conference Pfaffian noise threshold](https://github.com/eliottcassidy2000/each-problem/commit/d1a490ca9fc4de923c7d403b75747bcb14100f3c). Both have a square-root scale, but not the same critical law: at t=1 in the latter positive relative-moment shell the number of retained centered edges r divided by sqrt(m) has limiting density proportional to x^(−1/2)exp(−x²/2) for x>0, directly from the Riemann sum in that proof. The corresponding total critical mass grows m^(1/4), not the Rayleigh normalized partition of the Hamilton shell. More generally t=exp(θ/sqrt(m)) tilts the density by exp(θx); the same Gaussian majorant with linear tilt proves it for fixed θ. The radial Gaussian half-power and these different marked shell prefactors are separate consequences of the generating functions, not a common physical distribution.

## 5. Exact mixed-moment replay

The following independently uses the original Wick contractions, not the inverse/determinant identity, to test the diagonal formula for every nonnegative e-tuple summing to k+2 at k=1,...,4, powers m=1,...,4, and three observables (1,Z,T_1²), with h=2+3z. All 1,332 exact comparisons pass.

```python
import sympy as s
from itertools import product
from math import factorial
z,t=s.symbols('z t')
def comp(n,r):
 if r==1:yield (n,);return
 for i in range(n+1):
  for v in comp(n-i,r-1):yield (i,)+v
def mom(k): return s.factorial(2*k)/(2**k*s.factorial(k))
cnt=0
for k in range(1,5):
 for e in comp(k+2,k):
  a=s.Rational(2);b=s.Rational(3);h=a+b*z
  vs=[s.cancel((h-a*(h/a)**r)/(2*z)) for r in e]
  for m in range(1,5):
   for obs,r in [((0,)*k,0),((0,)*k,1),(tuple(int(j==0) for j in range(k)),0)]:
    M=0
    for j in comp(m,k+1):
     d=j[0]-r
     if d<0:continue
     poly=h**j[0]
     mult=1
     for v,n,u in zip(vs,j[1:],obs):
      poly*=v**n;mult*=mom(n+u)/s.factorial(n)
     M+=s.expand(poly).coeff(z,d)*mult
    expected=s.prod(mom(u) for u in obs)*s.series((a*t)**r*(1-b*t)**(sum(u*(l-1) for u,l in zip(obs,e))-r),t,0,m+1).removeO().coeff(t,m)
    assert s.simplify(M-expected)==0,(e,m,obs,r,M,expected)
    cnt+=1
print(cnt,'exact Gaussian mixed-moment comparisons')

```
