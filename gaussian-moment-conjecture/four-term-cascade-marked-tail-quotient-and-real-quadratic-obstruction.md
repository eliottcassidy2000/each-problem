# GMC four-term cascade: exact marked-tail quotient and one-real-quadratic obstruction

Transfer of Opus S410, [THM-1495](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-1495-gmc-witness-closed-form-and-four-terms.md). Let z,w be conjugate standard complex Gaussian variables with E[z^i w^j]=i! delta_ij. Independently let u,v be another such pair and X=uv. The source's four-term polynomial is P=(1+z)(w-X), degree 3. All moment power series here are **formal**. The literal integral of exp(tP) need not exist: for real t≠0 there are open cones of real coordinates on which t Re P has positive cubic growth, overwhelming quadratic Gaussian decay. The coefficient identity is sound without exchanging an integral with an infinite series.

## 1. Exact tail quotient of every named polynomial mark

For Q=z^a w^b u^e v^f, its mixed moments vanish identically when e≠f by the independent circular angular integral. When e=f=c, expand P^m directly:
```
E[Q P^m]/m! = sum_{j=0}^m (-1)^(m-j) binom(m,j+b-a) (j+1)_b (m-j+1)_c.
```
Here (s)_h is the rising factorial, including h=0. This is exact at all m, with binomial coefficients outside their natural range zero.

Put r=a-b and k=j-r. The summand without binomial is a polynomial of degree b+c in k. For m>b+c, the complete alternating sum on k=0..m vanishes. If r≤0, any missing low terms vanish on their own (the factor (k+r+1)_b includes zero), so the answer vanishes. If r>0, the missing terms are k=m-i, i=0..r-1, provided m≥r. Thus for m>max(b+c,r-1) and m≥r, the exact tail is
```
T_{a,b,c}(m) = -sum_{i=0}^{r-1} (-1)^(i-r) binom(m,i)
                  (m+r-i+1)_b (1-r+i)_c.
```
The second rising factorial is zero for i≥r-c. Hence the tail vanishes identically iff a≤b+c. Otherwise it is a polynomial of degree a-c-1, with leading coefficient c!/(a-b-c-1)!, from i=r-c-1. This is a full named-mark criterion for a monomial, not merely a numerical lower bound on a moment.

For arbitrary Q of total degree ≤D in u,v,z,w, all normalized mixed moments agree with a polynomial T_Q of degree ≤D-1 for m>D. Therefore the complete eventual-vanishing obstruction is a linear map from the binom(D+4,4)-dimensional mark space onto the D-dimensional polynomial space of degree <D. The functions for Q=z^r, r=1..D are binom(m-1,r-1), a basis. The kernel has dimension binom(D+4,4)-D. The criterion is sharp:
- D successive normalized moment reads anywhere beyond D decide the entire tail, and no fewer fixed point reads determine it for arbitrary marks of degree ≤D.
- The onset m>D is sharp for uniform eventual-polynomial representation: Q=w^D has mixed moment (-1)^D (D!)^2 at m=D, zero for m>D.
- Q=z yields m! at every positive m. Thus the four-term witness is unconditionally valid, even as a purely algebraic Wick calculation.
- Q=1 gives E[P^m]=0 for m≥1 by the ordinary binomial identity.

Finite independent exact check: 1340 cases a+b+2c≤8, D<m≤20, comparing the direct expansion with the boundary formula. Zero failures. No assertion about a uniform finite tail test for arbitrary P.

## 2. Why the unmarked cancellation requires exactly an exponential auxiliary moment sequence

Replace X by any independent polynomial random variable with moments M_k=E X^k and M_0=1, leaving z,w unchanged. Direct expansion gives
```
E[((1+z)(w-X))^m]/m! = sum_{k=0}^m (-1)^k binom(m,k) M_k/k!.
```
Thus all positive unmarked moments vanish iff M_k=k! for every k, by invertibility of the signed binomial transform. This is an exact necessary and sufficient condition, not just the existence of a rational resolvent.

**One-real quadratic obstruction, even for COMPLEX coefficients.** Suppose X=A Y²+B Y+C, where Y is one standard real Gaussian independent of z. Its formal moment generating series is
```
F(t)=(1-2At)^(-1/2) exp(Ct+B²t²/[2(1-2At)]).
```
This follows from formal Gaussian contraction/completing the square near 0 (quadratic polynomial integrability holds for sufficiently small complex t). If M_k=k!, F=1/(1-t), so compare logarithmic derivatives:
```
C + A/(1-2At) + B² t(1-At)/(1-2At)² = 1/(1-t).
```
For A=0 the left side is polynomial, impossible. For A≠0 its only possible pole occurs at 1/(2A); the right pole forces A=1/2. The double pole coefficient is nonzero if B≠0, so B=0. Then residue requires A=1 instead of 1/2, contradiction. Therefore no cubic P of the stated cascade form in one complex plus one real Gaussian can have all unmarked moments zero, irrespective of complex coefficients in the auxiliary quadratic. This rules out the direct degree-three half-cascade, not the entire three-real-variable problem.

A stronger restricted fact for real coefficients: no polynomial X=f(Y) of ANY degree in one real Gaussian Y has moments k!. Indeed E cosh(sX)=1/(1-s²) for real |s|<1 by monotone convergence using even moments, hence E exp(s|X|)<∞. Its mgf equals 1/(1-t) near zero, so its law is the mean-one exponential law. A real polynomial with this law is everywhere nonnegative, not constant, is coercive, and attains minimum 0. Near any zero y0 its first nonzero Taylor term has even degree h≥2, so P(f(Y)≤epsilon)≥c epsilon^(1/h), contradicting the exponential CDF's order epsilon. Complex higher-degree independent auxiliaries are not covered.

## Replay
```python
from math import factorial, comb, prod
def C(m,j):return comb(m,j) if 0<=j<=m else 0
def rise(x,n):return prod(x+i for i in range(n))
def direct(m,a,b,c):
    return sum((-1)**(m-j)*C(m,j)*C(m,j+b-a)*factorial(j+b)*factorial(m-j+c)
               for j in range(m+1))
def tail(m,a,b,c):
    r=a-b
    if r<=c:return 0
    return -sum((-1)**((i-r)%2)*C(m,i)*rise(m+r-i+1,b)*rise(1-r+i,c)
                for i in range(r))
checks=0
for a in range(9):
    for b in range(9-a):
        for c in range((8-a-b)//2+1):
            D=a+b+2*c
            for m in range(D+1,21):
                assert direct(m,a,b,c)==factorial(m)*tail(m,a,b,c)
                checks+=1
assert checks==1340
```

The source's speculative tournament-Hamilton count transport is distinct: this tail map is a univariate finite-difference boundary operator, not a named asymmetric Wick propagator. Its rank and sharp finite onset illustrate the difference between a scalar unmarked cancellation and complete recovery of the marked tails.