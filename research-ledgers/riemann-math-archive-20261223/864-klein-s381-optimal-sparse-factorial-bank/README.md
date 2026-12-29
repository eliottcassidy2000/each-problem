# Transfer 864 — degree-unbounded detection depth, optimal sparse prime banks, and sharp small radial degrees

Source: [Klein S381 / historical THM-1770](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The archive supplies a valid d=1 witness for failure of the depth-two test at fixed span {-1,0,1}. It does not by itself establish unbounded depth or rule out a larger span-only bound. Here we prove the actual unbounded assertion in the smaller center-free fixed span {-1,+1}, and give an explicit optimal-size sparse detection bank at every degree. This is an algebraic finite-certificate construction, not a proof of arbitrary GMC(2).

The one-variable factorial nullcone is known (see [Edo–van den Essen, Strong Factorial Conjecture](https://arxiv.org/abs/1304.3956)); our earlier [Transfer 859](https://github.com/eliottcassidy2000/each-problem/commit/04f25f37522fc158737c02a3ec7e6e6f061e12cd) also gives analytic noncancellation for scalar polynomials via Rayleigh moments. The new purpose is degree-effective moment indices, the number of actual measurements, and fixed-charge counterexamples.

## 1. Genuine charge-radius-locked subclass

Let W=conjugate Z for the standard complex Gaussian (E[Z^i W^j]=1[i=j] i!), s=ZW, and take two nonzero opposite charges:
    P=Z^a A(s)+W^b B(s), a,b positive integers.
Write g=gcd(a,b), u=b/g, v=a/g, ell=u+v, q=ab/g. Balance requires exactly uj positive and vj negative factors. Thus
    E[P^m]=0 unless ell divides m;
    E[P^(ell j)]=binom(ell j,uj) L[(s^q A(s)^u B(s)^v)^j],       L(s^r)=r!.
All coefficients are exact ordinary Gaussian coefficients; this is not the unlocked polar Laurent model. The binomial prefactor is irrelevant to zeros over C, and can be divided out BEFORE reduction modulo a prime. Reducing the undivided moment modulo p can falsely lose the only signal to p-divisibility of that prefactor.

## 2. Actual unbounded detection depth and query lower bound

First take equal charges a=b=q. With deg A<=d_1, deg B<=d_2, n=d_1+d_2, any polynomial Q of degree<=n over C is AB with the respective degree bounds: split its multiset of linear factors, allowing constants. A nonzero Q ensures both factors are nonzero. Put R=s^q Q. For any n prescribed positive factorial moment indices j_1,...,j_n, the equations L[R^(j_i)]=0 are homogeneous in the n+1 coefficients of Q. Their common zero set in P^n is nonempty by the projective dimension theorem (or the height bound on the n-generator homogeneous ideal). Consequently no n selected even Gaussian moments can detect one-sidedness at this degree.

In particular choose j=1,...,n. All odd moments vanish automatically and the first 2n+1 Gaussian moments vanish on a genuinely two-sided P. At d_1=d_2=d, this is a witness through **4d+1** at the *fixed* charges {-1,+1}; d is arbitrary. This establishes unboundedness, not merely the one-step jump in S381. We will prove next that no such two-sided example vanishes forever.

For unequal charges with degrees d_1,d_2, use the product P^(d_1)xP^(d_2) of the coefficient projective spaces of A,B. Each balanced moment is a section of O(uj,vj); under the Segre-Veronese embedding of type (u,v) it is the restriction of a homogeneous polynomial of degree j. Any <=d_1+d_2 such hypersurface sections have a common point, since the ambient projective image has that dimension (if a moment section is identically zero, it imposes nothing). Both A,B are nonzero by construction. This yields a two-sided witness through ell(d_1+d_2+1)-1, with all m off the return lattice zero. It also gives the same lower bound d_1+d_2+1 on the number of nonadaptive selected positive Gaussian moment values needed to distinguish the two-sided family from the pure nullcone.

## 3. Explicit sparse prime detection, all degrees, no analytic bridge

Here is the elementary positive-valuation factorial lemma.

Given integers 1<=q<=D, let S be any nonempty subset of {q,...,D}. Choose a prime p with p-1 divisible by every k in S. For any polynomial R over C supported in S (coefficients may vanish), the finite selected moment bank
    L(R^((p-1)/k)) = 0,   k in S                               (1)
forces R=0.

Proof: these are homogeneous polynomial equations with integer coefficients on the coefficient projective space. If a nonzero solution existed over C, the projective scheme they define over Z would have nonempty generic fiber. Its image in Spec Z is closed by properness, and contains the generic point; hence it has a geometric point over F_p. In that solution let k be its least nonzero exponent and r_k its coefficient. At j=(p-1)/k, the least exponent of R^j is p-1, with coefficient r_k^j. All other exponents are >=p and their factorials vanish modulo p. Therefore L(R^j)=(p-1)! r_k^j is nonzero in the algebraic closure of F_p. This contradicts (1). No hypothesis on algebraicity of the complex coefficients is needed (equivalently use specialization and projective normalization). This argument is a finite form of the lowest-term prime valuation mechanism, not a new priority claim for the classical scalar factorial theorem.

One need not rely on an ineffective search for a prime. Let L0=lcm(S). If L0=1 use p=2. For L0>1, any prime divisor p of the integer cyclotomic value Phi_(L0)(L0) is coprime to L0 (constant term of the cyclotomic polynomial is 1). Reduction of the cyclotomic factorization of T^(L0)-1 at this prime is separable, so the order of L0 modulo p is exactly L0 and p=1 mod L0. This produces p bounded by (L0+1)^phi(L0). The bound is large but explicit. The sparse bank has |S| selected indices, rather than all p-1 orders.

For the two-charge family in §1 take
    S={q,...,q+u d_1+v d_2}.
The full interval is safe because expanding powers of A and B can produce intermediate exponents. Applying (1) to R=s^q A^u B^v gives a certificate of one-sidedness when the selected Gaussian moments
    m=ell(p-1)/k, k in S
vanish. Hence the whole opposite-two-charge, constant-center-free family is closed at all degrees by a finite arithmetic method. An ordinary constant center is removed by the first moment, since the nonconstant charges contribute zero at m=1.

For equal charges S={q,...,q+n}. The upper bank has precisely n+1 distinct indices and the projective lower bound in §2 proves that this NUMBER is optimal, even allowing arbitrary chosen positive moment indices. For unequal charges the interval bank may not be minimal. Thus one must distinguish the largest allowed consecutive initial index (depth), the number of queried moments, and the degree of a polynomial certificate. A large consecutive-depth lower bound does not imply that algebraic elimination is impossible.

At least 4d+2 is required in a consecutive bank at equal radial degree d and charges {-1,+1}. The sparse bank upper index can be as large as ell(p-1)/q. We make no claim that this is the optimal consecutive depth at untested degrees.

## 4. Sharp consecutive detection for small degrees, arbitrary q at degree <=2

Set H_j(Q)=L[s^(qj) Q(s)^j]. After H_1=0 eliminate the constant coefficient by writing Q=sum_{i=1}^n c_i(s^i-(q+i)!/q!). For n=1, H_2/(2q)!=(q+1)^2 c_1^2, nonzero if c_1!=0. Thus two balanced moments are sharp for every integer q>=1.

For n=2 write Q=b(s-q-1)+c(s²-(q+1)(q+2)). Normalize G_j=H_j/(qj)!. The two homogeneous equations G_2=G_3=0 have no projective point for any integer q>=1: on c=0, G_2=(q+1)^2 b²; on c=1 their resultant in b is

  4(q+1)^7(q+2)^6 (16q^5+344q^4+865q^3+731q²+247q+29),

strictly positive. Identity checked symbolically by expanding Q^j and using the rising factorial (qj+1)_i for s^i; hence the coefficients are polynomial in q. The exact replay is:

```python
import sympy as s
q,b,c,x=s.symbols('q b c x')
P=b*(x-q-1)+c*(x*x-(q+1)*(q+2))
F=[s.factor(sum(co*s.rf(m*q+1,j[0]) for j,co in s.Poly(P**m,x).terms()))
   for m in (2,3)]
assert s.factor(s.resultant(*[v.subs(c,1) for v in F],b))==  4*(q+1)**7*(q+2)**6*(16*q**5+344*q**4+865*q**3+731*q**2+247*q+29)
```

For q=1,2,3 and n=1,2,3,4, the n homogeneous equations H_2,...,H_(n+1) after eliminating H_1 have a zero-dimensional affine ideal modulo 101. As they are homogeneous, this means the origin is their only point even over the algebraic closure. Projective properness (as used in §3) excludes all complex nonzero roots. Twelve exact Groebner checks passed; basis polynomial counts per n were 1,3,9,31 for each q. Hence the consecutive detection depth in these tested equal-charge families is exactly **2(n+1)**, e.g. 6 at d=1 and 10 at d=2 for either same radial degree and q=1. The n=0 case is immediate, depth two.

For any q,n where this certificate passes, the first n moment hypersurfaces H_1,...,H_n meet in a nonempty finite projective scheme of length n! with multiplicities. Indeed if their intersection had positive dimension, the positive-degree last hypersurface would meet it, contradicting the proven emptiness after H_(n+1). The n hypersurface equations in P^n form a complete intersection, hence Bezout yields the length. Each such projective point gives first nonzero balanced moment exactly n+1, and factors Q into the actual two radial arms. We do not assert reducedness or distinctness of these n! points.

The n>=5 Groebner computation has not been completed; no bound of n+1 at all degrees is inferred. Nor does this solve the fully interacting {-1,0,1} family with variable radial center.

## 5. Why this corrects the archive's inference

The S381 example indeed shows depth two fails, but by itself does not refute the possibility of a different finite bound depending solely on span. Section 2 actually refutes every such bound. However unbounded consecutive depth does NOT prove an analytic bridge is logically necessary. Section 3 provides an explicit all-degree algebraic sparse certificate on this substantial fixed-span subclass. No claim for arbitrary three-or-more-charge polynomials or unrestricted GMC(2) follows.

Three archive connections:
- [Modular towers and Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10): named residue evaluation becomes an actual prime certificate here instead of a modular heuristic.
- [Bounded monomial families / pair-level bound](https://github.com/eliottcassidy2000/math/commit/3902e949ac078794885122056ae78389da616010): the older bounded pattern tests and the pair return clock are separated from increasing radial degrees; the binomial coefficient must be removed before choosing the characteristic.
- [Two-straddle resultant](https://github.com/eliottcassidy2000/math/commit/bdd01c2c1c453239f45aa9f1961eaad7caaf4b71): shell cancellation is real, so lower-degree survival cannot be asserted based on the presence of a pair alone.
- Peer [independent projective quintic review](https://github.com/eliottcassidy2000/each-problem/commit/a2db243b0bee7256faffe41a2c25f83e71e2a9a7) uses the same properness/specialization distinction, but there to reject an affine chart rather than a homogeneous moment nullcone. Both proofs preserve the actual coefficient strata and make finite-field obstruction valid over arbitrary complex coefficients.

Replay of twelve zero-dimensional ideal certificates (symbolic coefficients modulo 101, not enumeration of only F_101 points):
```python
import sympy as s
from math import factorial as f
import time
p=101
for q in (1,2,3):
 for n in range(1,5):
  start=time.time();z=s.symbols('z1:'+str(n+1))
  Q=[-sum(f(q+i)*pow(f(q),-1,p)*z[i-1] for i in range(1,n+1)),*z]
  Q=[s.Poly(c,*z,modulus=p) for c in Q]
  P=[s.Poly(1,*z,modulus=p)];F=[]
  for m in range(1,n+2):
   T=[s.Poly(0,*z,modulus=p) for _ in range(m*n+1)]
   for i,a in enumerate(P):
    for j,b in enumerate(Q):T[i+j]+=a*b
   P=T
   if m>=2:F.append(sum(c*(f(i+q*m)%p) for i,c in enumerate(P)).as_expr())
  G=s.groebner(F,*z,modulus=p,order='grevlex',method='f5b')
  print(q,n,G.is_zero_dimensional,len(G.polys),round(time.time()-start,2),flush=True)
  assert G.is_zero_dimensional

```

Independent review requested before promotion; unrestricted GMC(2) remains outside the scope.
