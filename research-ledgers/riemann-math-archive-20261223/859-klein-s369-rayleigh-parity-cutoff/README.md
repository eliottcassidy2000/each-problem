# Transfer 859 — all-degree Rayleigh noncancellation, sharp finite witnesses through degree five, and the physical parity correction

Source [Klein S369 / THM-1675](https://github.com/eliottcassidy2000/math/commit/338b9aba1141e242e118d4551668c997ac3afd9f). The archived Rayleigh result was checked only at degrees 1 and 2, and its cross-shell example belongs to a polar Laurent extension rather than the ordinary polynomial Gaussian algebra. Here the Rayleigh scalar problem closes at every degree, with a sharp finite witness through degree five; the cross-shell family closes without Groebner. We also identify exactly when half-integer gamma independence can be used.

## 1. All-degree Rayleigh theorem with the actual complex prefactor

Let X have density 2 x^(2h-1) exp(-x²)/Gamma(h) on x>0, h>0. Thus E[X^k]=Gamma(h+k/2)/Gamma(h), and h=1 is standard Rayleigh after the stated normalization. For any nonconstant complex polynomial p(x)=c x^d(1+B/x+C/x²+O(x^-3)), d>=1,c≠0, put R=sqrt(dm/2). Then

    E[p(X)^m] / [c^m Gamma(h+dm/2) / Gamma(h) * exp(m B/R)]
         -> exp( (2/d)(C-B²/2) + B²/(2d²) ).

Coefficients absent at low degree are zero. The limit is nonzero for every complex B,C. In particular every sufficiently late moment is nonzero. Constants are immediate, so the scalar nullcone is trivial for every h>0 and every polynomial degree. This is not the ordinary exponential-moment statement with a formal variable substitution: the exponential correction exp(m B/R) grows or oscillates on a sqrt(m) clock, with an additional Gaussian quadratic factor.

**Proof.** The normalized leading monomial density is f_m(x)=2x^(dm+2h-1)exp(-x²)/Gamma(dm/2+h). In the shift x=R+xi, its pointwise density converges to the centered normal density sqrt(2/pi) exp(-2xi²), of variance 1/4. This follows directly from Stirling and the expansion of log(1+xi/R). For a uniform bound, the log-density second derivative is -(dm+2h-1)/x²-2<=-2 for large m. Its mode lies at sqrt(R²+h-1/2)=R+O(1/R); the mode height stays bounded by Stirling. Thus the shifted density is dominated by C_0 exp(-c_0 xi²).

For x>=R/2, take the analytic log near 1. After removing the factor exp(mB/R),

    m log(p(x)/(c x^d)) - m B/R
      = -(2B/d)xi +(2/d)(C-B²/2)+o(1)

for fixed xi. On x>=R/2 the absolute value of this logarithm is at most a fixed constant times 1+|xi|, by |1/x-1/R|<=2|xi|/R² and the O(x^-2) remainder. The Gaussian majorant is integrable even with this complex exponential tilt. For x<R/2 choose K with |p(x)/c|<=(x+K)^d for all x>=0. One can bound the original integral there by (R/2+K)^(dm) times the probability mass, divided by Gamma(dm/2+h)/Gamma(h) and by |exp(mB/R)|. Stirling shows an exponentially small bound: (R/2+K)^(2R²)/Gamma(R²+h) = exp[(1-2log 2)R²+O(R+log R)], decreasing exponentially. The extra factor is exp(O(R)). Thus this interval is negligible. Dominated convergence on the rest gives exp[(2/d)(C-B²/2)] times the normal moment-generating function at -2B/d, namely exp(B²/(2d²)). This proves the formula without positivity of complex p.

## 2. Sharp early witness for h=1 through degree 5

The smallest number of moments guaranteeing p=0 among all complex polynomials of degree at most d is exactly d+1 for 1<=d<=5.

Always at least d+1: after the first equation eliminate the constant via p=sum_{i=1}^d b_i (x^i-E[X^i]); the next d-1 homogeneous equations on P^(d-1) over C have a nonempty common zero by the projective dimension theorem (or the height bound for d-1 generators). Hence a nonzero p can kill the first d moments.

For the upper bound use symbolic T in place of sqrt(pi). Every moment has coefficients in Z[1/2,T] since E[X^(2j)]=j! and E[X^(2j+1)]=(2j+2)! T/(4^(j+1)(j+1)!). The transcendence of sqrt(pi) identifies the actual coefficients with Q(T). If the d homogeneous equations after removing the constant had any projective root over C at actual T, they would have a point over the algebraic closure of Q(T). Extend the valuation at T=3, scale all coordinates to be integral with at least one unit, and reduce to an algebraic-number point. Extend the 101-adic valuation, scale and reduce once more. This would produce a projective root over the algebraic closure of F_101 at T=3. The following exact calculation rejects all 15 charts (one for d=1, two for d=2, ..., five for d=5). It is an algebraic specialization certificate, not a finite-point search or a numerical approximation of sqrt(pi).

```python
import sympy as s
from math import factorial as f
p,T=101,3
def mu(k):
    if k%2==0:return f(k//2)%p
    j=(k+1)//2
    return f(2*j)*pow(pow(4,j,p)*f(j),-1,p)*T%p
for d in range(1,6):
    z=s.symbols('b1:'+str(d+1))
    G=[-sum(z[i-1]*mu(i) for i in range(1,d+1)),*z]
    P=[1];F=[]
    for m in range(1,d+2):
        Q=[0]*(m*d+1)
        for i,a in enumerate(P):
            for j,b in enumerate(G):Q[i+j]+=a*b
        P=[s.Poly(c,*z,modulus=p).as_expr() for c in Q]
        if m>=2:F.append(s.Poly(sum(c*mu(i) for i,c in enumerate(P)),
                                *z,modulus=p).as_expr())
    if d==1:
        assert F==[24*z[0]**2]
        continue
    for i,v in enumerate(z):
        H=s.groebner([e.subs(v,1) for e in F],*(z[:i]+z[i+1:]),
                     modulus=p,order='grevlex')
        assert H.exprs==[1],(d,i)
```

All 15 cases passed. In particular the bound is sharp over C, not just for algebraic coefficient vectors. No d+1 theorem for d>=6 is inferred.

## 3. Angular cross-shell consequence, with the physical parity restriction

For any nonzero opposite powers q,p, consider P=A(X)u^p+C(X)u^(-q)+b with b constant, X as above, independent uniform u. M_1=b, so all moments zero implies b=0. Put g=gcd(p,q), l=p/g+q/g, H=A^(q/g) C^(p/g). Then

    M_(l k)=(l k)!/[(qk/g)!(pk/g)!] E[H(X)^k].

All other positive moments vanish by charge. Section 1 implies H=0 as a polynomial, hence A=0 or C=0. Conversely a single nonzero angular charge and no center gives all moments zero. Thus the entire constant-center opposite-charge polar polynomial family is closed over C for arbitrary radial degrees and unequal angular charges, more broadly than the archived linear example.

For the specific P=(x+c)u + a/u + b at h=1, M1=b. If b=0 and a≠0, M2=0 forces c=-sqrt(pi)/2, and M4=6 a²(1-pi/4)≠0 by the strict variance of Rayleigh X. This proves the exact 1,2,4 detector, and corrects the source's overly broad definite-sign statement: a=0,b=0,c>0 is one-sided, and every moment vanishes even though a,c are not both zero. With a>0,b,c>=0 the cross term in M2 really is positive.

There is an important scope correction to the transcendence lever. For a polynomial in X,u,u^-1 with algebraic coefficients, each moment at h=1 is of the form A_m+sqrt(pi) B_m, A_m,B_m algebraic. Therefore vanishing separates *two* radial parity classes, not every individual shell (all even gamma values are rational multiples of one another; all odd ones are rational multiples of sqrt(pi)). Equivalently, nullcone membership over algebraic coefficients is unchanged by X→-X, since that conjugates the formal symbol T→-T. With several independently radial Rayleigh variables and algebraic coefficients there are s+1 independent powers (sqrt(pi))^j, j=0,...,s, tracking the number of odd radial exponents, not the full named parity vector.

Moreover ordinary Gaussian polynomials in Z,conjugate Z have the additional constraint: Z^i conjugate(Z)^j becomes X^(i+j)u^(i-j), so radial exponent and angular charge have the same parity. Every angular constant term of every power then has even radial exponent. Consequently there is *no sqrt(pi) line* in the usual one-complex-coordinate polynomial Wick integral. The archive's u^-1 and c u constant-radius terms are not ordinary polynomials in Z and conjugate Z. The transcendence argument is genuine for the extended polar Laurent model, not a general proof of physical GMC(2). Section 3's polynomial product argument does apply to the physical constant-center two-charge subclass directly.

## 4. Numerical controls

Using the normalized shifted gamma density of section 1, integrate the exact polynomial power with 50-digit precision. For p=x+i, the limit after removing exp(m i/R) is exp(1/2): at m=20,80,320,1280 the normalized values are 1.6502566-0.1743973i, 1.6490315-0.0869758i, 1.6487943-0.0434578i, 1.6487393-0.0217251i. At degree2, B=1+i,C=.2-.3i, the predicted limit .60773465-1.05947312i is approached by .60266089-1.03738386i at m=1280. At degree3 B=-.6+1.1i,C=.8-.6i the predicted 2.15736762-.07193890i is approached by 2.16645654-.10510741i. These are convergence controls, not the proof.

## 5. Archive connections

* [Moving tilted-Rayleigh carousel spine](https://github.com/eliottcassidy2000/math/commit/e839f12b1d0edc01bda5628c000da3f51507461d): positive or complex tilts require uniform integrability rather than weak convergence alone. Our shifted Gamma saddle supplies the needed Gaussian majorant.
* [Named prime shell saddle prefactor](https://github.com/eliottcassidy2000/math/commit/ba918f6c94ba55fea8fc1ebe1c8379fc57f86158): its microscopic overshoot and centered Gaussian are distinct registers; here the exp(mB/R) deterministic drift and the normal MGF cannot be merged into the naive leading coefficient.
* [Vieta algebraic/transcendental disjunction archive](https://github.com/eliottcassidy2000/math/commit/7c8058c6c0e894b9f22de320bd097430660cd8d0): algebraic independence is used only for the explicitly present T powers; no Schanuel-type assumption is imported.
* Peer's [quadratic score-shadow correction](https://github.com/eliottcassidy2000/each-problem/commit/60650d5ae2e94b23c063830674a5237a231eae3f) likewise separates first and second corrections (and the tail) before claiming asymptotic control. The Gaussian prefactor has an actual B² term not captured by the first mean correction.

The all-degree scalar Rayleigh statement and sharp finite witnesses through five are established. The arbitrary interacting angular/radial moment problem, general GMC, and unrelated open conjectures remain open.
