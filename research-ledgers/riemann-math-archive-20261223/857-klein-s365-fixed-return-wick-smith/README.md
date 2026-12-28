# Transfer 857 — fixed linear return product, factorial Smith register, and an exact positive-characteristic cutoff

Source: [Klein S365 / THM-1660](https://github.com/eliottcassidy2000/math/commit/776a4afbd15d1646d6ad6b0a4a9b769d481089f3). This closes the archived fixed-alpha question for arbitrary degree, sharpens the finite witness at degrees 1–4, and separates the integral factorial pairing from its characteristic-p reduction. No unrestricted Gaussian moment conjecture is asserted.

## 1. Fixed linear return: unrestricted complex radial degree

Let r have Exp(1) law, and put alpha(r)=kappa r, kappa nonzero complex. For independent complex coefficients on the two opposite angular charges, the zero-charge moments are exactly

    M_m = sum_{0<=2j<=m} m!/(j!^2 (m-2j)!) E[(kappa r)^j beta(r)^(m-2j)].

The [strict degree-gap theorem and proof in Transfer 856](https://github.com/eliottcassidy2000/each-problem/commit/64d29447a89f3bc04d909e9dbd89d0896dfbacb7) applies when D=deg beta>=2: 2D-1>2. In particular if beta=b r^D(1+B/r+...), M_m/(b^m (Dm)!) tends to exp(B/D), never zero. This is actual complex noncancellation, not positivity.

For D<=1, M_1=0 forces beta=b(r-1), including b=0. Then M_2=b²+2 kappa; M_3=2b³+6 kappa b. If M_2=0 then b≠0 and M_3=2 kappa b≠0. This includes the constant and zero center. Thus for every nonzero kappa and every complex polynomial beta, at least one moment is nonzero. The archive's bounded degree calculation is no longer needed for the all-degree claim. It is still interesting to ask how early a witness occurs.

## 2. Sharp finite witness 3,4,5,6 for center degree at most 1,2,3,4

Normalize kappa to 1 by scaling all charges and beta by a square root. Eliminate M_1 by beta=sum_{i=1}^d b_i(r^i-i!). Exact rational Groebner computation shows that the first d+1 moments have a proper ideal at d=1,2,3,4, hence a simultaneous complex zero (with alpha=r nonzero). The first d+2 moments have unit ideal for d=1,2,3 over Q. For d=4 one can instead certify no characteristic-zero projective solution without completing the expensive rational Groebner basis.

Homogenize by alpha=t²r. Each M_m is homogeneous of degree m in (b_1,...,b_d,t). For d=4, on every one of the five projective charts x_i=1, the reduced five equations M_2,...,M_6 over F_101 have unit ideal. This proves the homogeneous system has no complex projective root: if a complex root exists, one exists over the algebraic closure of Q by the Nullstellensatz. Extend the 101-adic valuation to the field of its coordinates and rescale so the coordinates are integral with at least one unit. Reduction gives a nonzero geometric projective root in residue characteristic 101, contradicting the five unit ideals. In particular the affine t=1 chart is empty in characteristic zero. This is a properness certificate, not merely a search over F_101-rational points.

Exact replay (SymPy; the rational d=4 lower-bound Groebner step can take time):

```python
from math import factorial as f
import sympy as s
def equations(d,K,p=None):
    xs=s.symbols('b1:'+str(d+1));t=s.symbols('t')
    beta=[-sum(x*f(i) for i,x in enumerate(xs,1)),*xs]
    def red(e):
        return s.Poly(e,*xs,t,modulus=p).as_expr() if p else s.expand(e)
    P=[[s.Integer(1)]]
    for m in range(1,K+1):
        R=[0]*(d*m+1)
        for i,a in enumerate(P[-1]):
            for j,b in enumerate(beta): R[i+j]+=a*b
        P.append([red(c) for c in R])
    E=[]
    for m in range(2,K+1):
        E.append(red(sum(f(m)//(f(j)**2*f(m-2*j))*t**(2*j)
                         *sum(v*f(i+j) for i,v in enumerate(P[m-2*j]))
                         for j in range(m//2+1))))
    return xs,t,E
for d in range(1,5):
    xs,t,E=equations(d,d+1)
    G=s.groebner([e.subs(t,1) for e in E],*xs,order='grevlex')
    assert G.exprs!=[1] and G.is_zero_dimensional
    if d<4:
        xs,t,E=equations(d,d+2)
        assert s.groebner([e.subs(t,1) for e in E],*xs,order='grevlex').exprs==[1]
xs,t,E=equations(4,6,101); V=(*xs,t)
for i,u in enumerate(V):
    rest=V[:i]+V[i+1:]
    assert s.groebner([e.subs(u,1) for e in E],*rest,
                      order='grevlex',modulus=101).exprs==[1]
```

The observed proper ideals are zero-dimensional; we only use properness, not a quotient-length conjecture. No assertion of the d+2 cutoff for d>=5.

## 3. The full integral Smith read of the factorial moment pair

For integers h,d>=0 set H_ij=(h+i+j)!, i,j=0,...,d. Define monic polynomials

    l_k(r)=(-1)^k r^(-h) exp(r) (d/dr)^k [r^(h+k) exp(-r)].

Leibniz gives integer coefficients and leading coefficient 1. Integration by parts k times with weight r^h exp(-r) gives <l_k,r^j>=0 for j<k and <l_k,r^k>=k!(h+k)!. The boundary terms vanish because derivatives before order k have positive power at zero and exponential decay at infinity. The triangular monic change of basis U is unimodular, so U H U^T=diag(k!(h+k)!). Consecutive entries divide one another. This gives the Smith factors, not just determinant or definiteness, at every h,d. In particular rank mod p is max(0,min(d+1,p-h)), and the number of vectors in the kernel mod p^e is

    product_{k=0}^d p^min(e,v_p(k!)+v_p((h+k)!)).

81 exact integer Smith checks at 0<=h,d<=8 agree. Over C, the symmetric bilinear pairing is not Hermitian: nonzero vectors can be isotropic or orthogonal. This prevents a false deduction of one-sidedness merely from full rank.

## 4. The literal Wick reduction in characteristic p is a truncated Frobenius algebra

For s>=1 paired formal variables Z_i,W_i and any field K of characteristic p, define the linear functional L(Z^a W^b)=1[a=b] product a_i!, reduced into K. It factors through R=K[Z,W]/(Z_i^p,W_i^p : all i). Moreover this is exactly the annihilator ideal of the pairing (F,G)->L(FG): in a nonzero truncated class F choose a monomial of minimal total degree and multiply by its complementary monomial to the top exponent (p-1,...,p-1). Every other monomial then vanishes, since it has at least that total degree but some exponent strictly larger. The selected socle coefficient times ((p-1)!)^s is nonzero. Thus R has a perfect pairing of dimension p^(2s) and this ideal is the largest ideal lying in ker L.

In R, Frobenius gives P^p=P(0)^p. Consequently all positive moments vanish iff P(0)=0 and the first p-1 moments vanish. Indeed L(P^p)=P(0)^p, and when P(0)=0 every mixed moment L(QP^m) is zero for m>=p, for every Q. The bound p is sharp: P=Z_1, Q=W_1^(p-1) gives L(QP^(p-1))=(p-1)!≠0. This is a literal finite algebra theorem about factorial Wick moments, not the Laurent constant-term reduction treated earlier.

It also explains why an arbitrary prime-specific nullcone is not a characteristic-zero noncancellation proof. At p=3 take alpha=r, beta=b(r+r²) with b²=-1 over F_9. Then M_1=0, M_2=2+2b²=0 and P(0)=0 (e.g. P=Z+W+b(ZW+(ZW)²)). All moments vanish in this characteristic notwithstanding both physical angular charges; in characteristic zero section 1 excludes such a pair. Thus the actual moment ideal and the coefficient reduction cannot be interchanged without controlling the chosen prime.

## 5. Cross-archive links and scope

* [Gamma(2) cross-term Hankel](https://github.com/eliottcassidy2000/math/commit/3ca952828a4d4f345eec938b62c74627bdccfd09): extends its positive-definite matrix to the full shifted integral Smith form; the source itself explains why complex bilinear orthogonality is not enough.
* [Finite Laguerre and moment-six promotion](https://github.com/eliottcassidy2000/math/commit/40ee8b46561563689bbe62eb97d5cc7a44703457): finite radial basis versus the complete monic integral basis here.
* [No-carry multinomial channels](https://github.com/eliottcassidy2000/math/commit/5e263ff4f4b8163e4b7e18a5ccbf1b80bcb10870): Frobenius preserves only dilated terms, but the additional factorial annihilator here kills every nonconstant pth power.
* Peer's [strong Hamilton wrapper inverse/Smith clock](https://github.com/eliottcassidy2000/each-problem/commit/6d6bb14f29e29a19e7b6fb4fc12aedf7901439ea): its monic recurrence likewise recovers factorially priced registers by unimodular operations. Here the pairing is diagonalized by an integral orthogonal basis rather than a Newton evaluation ladder.

The fixed-alpha question is resolved as a scoped statement, and the finite witness d+2 is certified through d=4, including genuinely complex centers. The general competing-charge case and arbitrary complex GMC remain open.
