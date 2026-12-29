# One circular leg and a general real quadratic block: exact Gaussian nullcone and mixed-moment dichotomy

Transfer 918, opus S410. The source's open GMC(3) is historical, not current: [Christopher D. Long, arXiv:2607.18186](https://arxiv.org/html/2607.18186v1), Theorem 5.1, supplies the three-real-variable quartic, and [Wilson, arXiv:2607.23887](https://arxiv.org/abs/2607.23887) proves GMC(2). The following is a classification for a particular but substantially larger class than Long's single-square ansatz.

## The result

Let Z be standard circular complex Gaussian with W=conjugate Z, E[Z^i W^j]=delta_ij i!. Let X be r independent standard real Gaussians, independent of Z. Consider arbitrary polynomials A,C, a polynomial symmetric complex r-by-r matrix B, and a polynomial column D:

    P = A(Z) W + C(Z) + X^T B(Z) X + D(Z)^T X.

All positive moments of P vanish exactly in the cases below. Moreover, within this ansatz, failure of eventual mixed moment vanishing occurs **if and only if A=a+bz with ab nonzero**, and Q=Z already detects it at every positive m.

(A) A(0)=0 (including identically zero). Necessary and sufficient:
    
    A'(0)=0,
    B(0) nilpotent,
    C(0)=0,
    D(0)^T B(0)^k D(0)=0 for all k=0,...,r-1.

All fixed polynomial mixed moment series are polynomials in t; thus eventual vanishing holds.

(B) A(0)=a != 0. Then necessarily A=a+bz with b arbitrary (no nonlinear A). Put

    M(z)=A(z) I - 2z B(z).
    det M(z) = A(z)^(r+2)/a^2,
    C(z) = -z/2 D(z)^T M(z)^(-1) D(z).

These two rational identities are necessary and sufficient. In particular the right side of the second identity must be polynomial. Empty matrices have determinant one when r=0. If b=0 all fixed polynomial mixed series are polynomials. If b!=0,

    E[ Z exp(tP) ] = a t/(1-bt)
    E[ Z P^m ] = m! a b^(m-1)    (m>=1).

The result classifies the inverse branch and exactly characterizes the matrix block; it does not assert all polynomial symmetric determinant representations are diagonal-congruent.

## Formal proof

All exponential series here are FORMAL exponential generating functions of moments; no claim of ordinary integrability of a cubic/quartic exponential is needed. Let w solve w=t A(w), uniquely with w(0)=0. Put J=1-tA'(w), K=I-2tB(w). Complete the real Gaussian square formally (the usual Wick identity, valid coefficientwise because K has constant I). Then circular contraction and the formal Lagrange residue give

    E[exp(tP)] = exp(R) / (J sqrt(det K)),
    R=tC(w)+(t^2/2) D(w)^T K^(-1) D(w).

The formal branch of the square root is 1 at zero. The same identity with extra factors Z^k, exp(s W), exp(h^T X) has the numerator w^k and w solving w=s+tA(w); replace the vector tD by tD+h in the quadratic exponential. To see the formal Lagrange step, for any resulting holomorphic coefficient f(z) use E[W^j Z^k]=delta_jk j!, then sum [z^j] f(z)(s+tA(z))^j. Its constant-term geometric series is the residue of f(z)/(z-s-tA(z)) at the unique small formal root; the derivative of the denominator supplies J. This proves the formula including all named polynomial marks by differentiation in s,h.

If A(0)=0, w=0. Both R and J^2 det K are rational functions of t. If A(0)!=0, w can be used as a formal local coordinate, substituting t=z/A(z); they are rational functions of z. In either case pure nullity forces exp(2R)=J^2 det K. A rational function R regular at the origin whose exponential is rational is constant: its derivative is a logarithmic derivative of a rational function up to a scalar; any finite pole of R would give a pole of order >=2 on the left, whereas logarithmic derivatives have only simple poles. Without finite poles R is polynomial; its derivative cannot be a nonzero polynomial and decay at infinity. Here R(0)=0. Thus nullity is exactly R=0, J^2 det K=1.

In case A(0)=0, the latter is an identity of polynomials in t,

    (1-t A'(0))^2 det(I-2tB(0)) = 1.

Both factors must be constant 1. Hence A'(0)=0 and B(0) is nilpotent. Expanding finite K^{-1} gives R=0 precisely at the listed linear-mark constraints (C(0)=0 and D^T B^k D=0). Cayley–Hamilton bounds k<r. This includes non-diagonal complex nilpotent real blocks.

In case A(0)!=0 write H=A-zA'. The determinant equation becomes

    H^2 det M = A^(r+2).

If A has degree d>=2 with s distinct roots alpha_i of multiplicities e_i, all alpha_i !=0. Factor H by product (z-alpha_i)^(e_i-1). The residual polynomial has degree s (since the top coefficient of H is (1-d) times that of A), and at each alpha_i its value is nonzero (the surviving derivative term is -alpha_i e_i times a nonzero factor). So H has a root outside the root set of A, contradicting the determinant equation. Consequently A=a+bz; H=a. R=0 simplifies to the stated identity for C, and the determinant equation to the stated det M. Conversely these equations force the original EGF to equal one.

To classify the marked series, in the zero-root case w(0,t)=0, J=1 and det K=1 on the unmarked branch. In the constant-A case w(0,t)=a t, also J=1 and det K=1 there. In both cases w evaluated at s=0 is polynomial in t; its successive s derivatives are polynomials in t by implicit differentiation (the only denominators are powers of J). Every derivative of the marked formula in s,h, evaluated at zero, is a polynomial in t: all denominators are powers of J and det K, both 1 on the branch, and the unmarked exponential is 1. Multiplication by Z^k adds only w^k. Every polynomial Q is a linear combination of such marks. When b !=0 the branch is w=a t/(1-bt); Q=Z multiplies the pure EGF 1 by w and proves the explicit failure.

## Diagonal blocks, degree and integer exponents

Suppose b!=0 and B is diagonal with entries B_j. Each polynomial M_j=A-2zB_j has constant a, and its only possible root is the root of A. Necessarily

    M_j = a (A/a)^(e_j), e_j nonnegative integers, sum e_j=r+2.
    B_j = (A - a(A/a)^(e_j))/(2z).

Every composition of r+2 into r parts occurs, with D=C=0, because the numerator vanishes at zero. There are binom(2r+1,r-1) ordered exponent assignments. The constant case e_j=0 is allowed and differs from e_j=1 (the unused direction). If diagonal directions are constrained to identical blocks of dimensions d_j, the budget is sum d_j(e_j-1)=2. The scalar case forces e=1+2/r, giving exactly r=1,2, as in archived S134. For all r>=2 cubic counterexamples come from two selected e_j=2 and all remaining e_j=1; for r=1 the unique exponent 3 yields quartic. This is a minimal-degree statement for diagonal scalar-block ansatz; it is consistent with, not a new proof of, the general dimension-degree boundary.

A non-diagonal family is obtained with any polynomial unimodular U(z) satisfying U(0)^T U(0)=I: set M=U^T diag(M_j) U. Its determinant is unchanged, B=(AI-M)/(2z) is polynomial, and D=Mv for any polynomial column v yields polynomial C=-z v^T Mv/2. This has true off-diagonal entries; it does not assert every such M arises from this operation.

## Exact replay

The following 441 diagonal exponent assignments through r=5 and three independent Wick moment tables (5,6,8 orders) test the expanded ansatz. In the non-diagonal case A=1+z, U=[[1,z],[0,1]], M=A²U^T U, D=M(1,0)^T, C=-z M_11/2, P has degree 5 and 20 terms in Z,W,x,y. The same U at A=1 gives a cubic with eventual mixed vanishing. The zero-root test includes the nilpotent complex quadratic and isotropic linear mark (x+i y). Tests illustrate; all-order conclusions are the preceding proof.

```python
import sympy as s
from math import factorial
z,w,x,y,t=s.symbols('z w x y t')
X=s.Matrix([x,y])
I=s.I
def moment(poly):
    ans=0
    for (a,b,c,d),v in poly.terms():
        if a==b and c%2==d%2==0:
            ans+=v*factorial(a)*s.factorial2(c-1)*s.factorial2(d-1)
    return s.expand(ans)
def check(A,M,D,C,name,expected,nmax=6):
    B=((A*s.eye(2)-M)/(2*z)).applyfunc(s.cancel)
    assert all(not s.denom(q).has(z) for q in B)
    P=s.Poly(s.expand(A*w+(X.T*B*X)[0]+(D.T*X)[0]+C),z,w,x,y)
    p=s.Poly(1,z,w,x,y)
    print(name,'terms',len(P.terms()),'degrees',P.total_degree(),flush=True)
    for n in range(1,nmax+1):
        p*=P
        assert moment(p)==0,(name,n,moment(p))
        if expected is not None:assert moment(p*s.Poly(z,z,w,x,y))==expected(n)
    print('  moments passed',nmax,flush=True)
U=s.Matrix([[1,z],[0,1]])
A=1+z
M=(A**2*U.T*U).applyfunc(s.expand)
D=M*s.Matrix([1,0]);C=-z*M[0,0]/2
check(A,M,D,C,'mixed matrix twist with linear mark',factorial,5)
A=s.Integer(1);M=U.T*U;D=M*s.Matrix([1,0]);C=-z*M[0,0]/2
check(A,M,D,C,'constant A unimodular twist',lambda n:1 if n==1 else 0)
# A0=0 with nilpotent B and isotropic D; use literal polynomial.
P=s.Poly(z*z*w+z+(x+I*y)**2+x+I*y+z*x*x,z,w,x,y);p=s.Poly(1,z,w,x,y)
for n in range(1,9):
    p*=P;assert moment(p)==0
print('zero-root nilpotent block 8 moments passed')
# diagonal exponent enumeration plus symbolic determinant for r <= 5
def comps(n,r):
    if r==1: yield (n,);return
    for j in range(n+1):
        for q in comps(n-j,r-1):yield (j,)+q
count=0
A=1+z
for r in range(1,6):
    for e in comps(r+2,r):
        assert s.prod(A**j for j in e)==A**(r+2)
        for j in e:
            b=s.cancel((A-A**j)/(2*z));assert s.denom(b).has(z)==False
        count+=1
print('diagonal exponent checks',count)

```

## Archive and peer connections

* [Source S410](https://github.com/eliottcassidy2000/math/commit/091defd04d67faff0ace3b43ef70b86ed8cfdbb2); [S134 master equation](https://github.com/eliottcassidy2000/math/commit/c462b0648af4bc8a1e3a20d1452b637b3328afb8) becomes the integer exponent budget with marked matrix directions.
* [S387 determinant/permanent crossing](https://github.com/eliottcassidy2000/math/commit/531f4f67987ed5a2da23691e55c6c81bd35216b2): the determinant here comes from exact quadratic Gaussian integration, while Wick evaluation of fixed marks still uses factorial contractions. No permanent complexity claim follows from it.
* [S393 single-character balance](https://github.com/eliottcassidy2000/math/commit/292ace8830025dc849d18f2c6b2450c7533a1000): the zero-root branch can have an isotropic mark; it is the formal branch cancellation, not mere support counting, which proves eventual vanishing here.
* [Peer's invariant triangle Smith factor](https://github.com/eliottcassidy2000/each-problem/commit/485cf520a50baf8f96e6ba1a56cf4af3fcd8a747): a determinant detects a product, not its elementary valuations. At the Gaussian root A=0 the elementary divisors of M carry a deeper question: can polynomial congruence, with M(0)=aI maintained, diagonalize every symmetric polynomial matrix of determinant a^{-2}A^{r+2}? The marked term D^T M^{-1}D tests precisely data beyond the scalar determinant.

No Collatz or universal nullcone claim. Independent review before promotion.
