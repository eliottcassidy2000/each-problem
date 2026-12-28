# Transfer 820 / 5047 — singular-index counterexample and unconditional binomial detection bound

Source: [kind-pasteur S128c124, THM-1710](https://github.com/eliottcassidy2000/math/commit/91d8c4a77d1b6918eaa40e89db50ac644ad55f63). The claimed D-moment cap rests on the proviso that a minimal-width recurrence's leading coefficient cannot have a positive integer root. The verification was at generic samples, not universal points. Here we **disprove that proviso at arbitrarily prescribed positive integers**, even on a full-support cubic. We separately prove a coefficient-independent finite cap that survives those singularities, improving [Transfer 814](https://github.com/eliottcassidy2000/each-problem/commit/18d28bc1704388c1739479f205b3a612c4dcaf40) by a factor of two. This neither disproves nor asserts the proposed general D-moment cap.

## 1. Positive singular indices in the smallest nonquadratic example

Let L=z^(-1)+b+c z+z², so (M,N)=(1,2), D=3. Use the natural cofactor construction of [Transfers 818](https://github.com/eliottcassidy2000/each-problem/commit/de51f12a2b7d75269fc1dc2b35f5d13caa1969d2) and [819](https://github.com/eliottcassidy2000/each-problem/commit/0124ae0e32ce37cab5cf9b53cfa3ac5179c0a325). For parameter m, the raw 10×11 matrix has rows indexed by degrees −3,...,6 and columns T_m z^k (k=−2,...,4), followed by 1,L,L²,L³, with T_m f=Lz f'+m f zL'. Its signed maximal minors give the recurrence sum q_j(m)a_(m+j−1)=0 for positive integer m, where a_n=CT L^n.

Divide out the common factor U=m²(m+1)(m+2) from the four power-column cofactors. For convenience retain unsigned minor signs in the next formulas (alternating signs restore the recurrence). Exact determinant expansion gives the leading cofactor

    Q_3=2(m+2)(2m+3) [3bc−2c³(m+1)+54m+27].

For c≠0 tune b=[2c³(m+1)−54m−27]/(3c). Then the next cofactor specializes to

    Q_2 = −8(c³−27)² (m+1)² (2m+1)/(3c).

Choose any integer m0≥2, c=1 and b=−(52m0+25)/3. At m=m0 the leading cofactor vanishes but Q_2 does not. For instance m0=2 gives R=1−43z+z²+z³ and leading coefficient zero at the ordinary recurrence index n=m0−1=1. This is not a common-factor artifact: Q_2(m0)≠0 prevents cancelling the zero in the ratio vector while keeping all coefficients polynomial.

Moreover the minimal shift width is genuinely 3 on these examples. The critical polynomial is 2z³+z²−1, with three distinct roots and three distinct values: the critical-value discriminant is proportional to (c³−27)^3, nonzero at c=1, independent of b. The discriminant of R at c=1 is −4b³+b²+18b−31, nonzero since b≤−43. Thus the simple distinct nonzero critical values and simple poles satisfy the exact lower-bound proof from Transfer 818. The order-three recurrence is unique over C(m) up to a scalar, since two independent order-three relations could be combined to eliminate the leading coefficient and give a lower order. Hence the positive singular index survives in every primitive width-three polynomial recurrence.

The hypotheses of THM-1710's abstract forward-induction lemma really matter. This example does not invalidate its elementary M=1 triangular theorem: that theorem still gives detection ≤D, even when the width-D forward recurrence itself cannot propagate across a chosen positive index.

## 2. A universal explicit alternative: the exact product norm

Take L=z^(−M)R(z), D=M+N, M,N>0, R(0)lc(R)≠0. Set K=binom(D,M). Then some **1≤n≤K** satisfies a_n=CT L^n≠0. This holds over all complex coefficients, without a height or genericity assumption. For coprime M,N the simple two-endpoint L=z^(−M)+z^N shows the first nonzero index can be D, so the possible gap between D and K remains substantive.

Proof. For small t let U(t) be the product of M roots of z^M=tR(z) that tend to zero. As in Transfer 814, U(t)=c0 t+o(t) with c0=(-1)^(M+1)R(0)≠0; the holomorphic product has a Taylor series. The contour residue calculation gives

    F(t)=sum_(n≥0) a_n t^n = t U'(t)/U(t).

Consequently if the first positive nonzero moment has index n, ord_0(U−c0 t)=n+1. Define the **all-subset product norm**

    N(t) = prod_(I⊂{1,...,D}, |I|=M) [c0 t − prod_(i in I) z_i(t)].

This is a symmetric expression in every root of the monic normalized polynomial, so it is rational in t with possible poles only at zero. At infinity all z_i are uniformly bounded, because the coefficients of z^M/t−R(z) are bounded and its leading coefficient is a fixed nonzero number. Thus N(t) grows as c0^K t^K there and is not identically zero. In particular U cannot be identically c0 t, and n exists, without using Duistermaat–van der Kallen.

At t=0 the small roots have Puiseux exponent 1/M and the N large roots exponent −1/N (rescale near zero and near infinity). A product from a subset with j small roots has valuation alpha_j=j/M−(M−j)/N. For all subsets other than the M-small-root set, alpha_j<1, and their factors c0 t−product therefore have precisely valuation alpha_j. The sum of valuations over *all* subset products is zero: each root occurs binom(D−1,M−1) times and the product of all roots is a fixed nonzero constant by Vieta. Removing the all-small product subtracts one. Hence

    ord_0 N = (n+1) + (−1) = n.

So N has no pole at zero; it is a polynomial of degree exactly K. Consequently n≤K, and **the first nonzero index is exactly the order of vanishing of this explicitly computable determinant**. This removes the factor of two from the earlier exterior-compound argument. No recurrence leading coefficient appears.

Equivalently form the monic companion matrix C(t) of z^M−tR and its M-fold exterior compound C^[M](t). Then N(t)=det(c0 t I−C^[M](t)). The rational expression is actually a polynomial by the above valuation accounting.

For M=1 or N=1 the bound is D, sharp using the endpoint binomial. More generally if every exponent of L is a multiple of g, divide the exponents by g first to obtain binom((M+N)/g,M/g) instead; gcd(M,N)>1 alone does not imply that sparse symmetry. There is an orbit-specific refinement: let O be the monodromy orbit of the small subset. The cover is connected because z^M and R have no common root, so monodromy is transitive on individual roots. Each root occurs equally often among subsets in O, whence the same total product valuation zero. The small product is distinct from every other subset product near zero by its valuation, and by conjugacy every product in its orbit is distinct. The O-restricted norm is again single-valued rational, polynomial with degree |O|. Thus n≤|O|, the actual algebraic degree of U, which can be strictly smaller than K. We do not claim a uniform linear bound in D outside the endpoint cases.

For a general Laurent polynomial, apply the result to its *actual* nonzero positive and negative endpoints whenever both signs are present. If all exponents have one nonstrict sign and a nonzero constant, a_1 already sees that constant. Therefore the first K moments on a fixed two-sided span form a valid finite set-theoretic exclusion certificate; no assertion of equality of scheme-theoretic defining ideals.

## Cross-archive lenses and peer link

- [Quadratic mesh polynomial norm gap](https://github.com/eliottcassidy2000/abstract-structures/commit/3ebd5635cde43ca8a70fbb2375e1cbf505fbda18) separates actual field-norm arithmetic from coefficient approximations. Here valuation of a norm is precisely the first live moment.
- [Primitive polygon norm/Cayley translation](https://github.com/eliottcassidy2000/translations/commit/b613bfe907405cce10651559b2aee7a3fb58738a) tracks algebraic products through coordinates, not mere degree counts.
- [126 Tait colors vs binomial](https://github.com/eliottcassidy2000/numerology/commit/479c5531ba1460d0c33a34f7cf4939c940bb370b) keeps a numerical binomial echo distinct from its physical carrier. In this case binom(D,M) is literally the number of root subsets.
- [All-k marked co-coverage theorem](https://github.com/eliottcassidy2000/math/commit/c8f9285d45fec3f8c1b70999c993cabc758a8e09): a finite marked containment guarantee need not count all unmarked objects. The orbit-restricted product likewise excludes unnecessary subsets before pricing the first live index.
- [Nemenyi's endpoint spectral extension](https://github.com/eliottcassidy2000/each-problem/commit/f15e12f5f6e3f3de87f8cd2ba2fe09392ce2fbeb) distinguishes a marked resolvent from the unmarked histogram. Here the small-root product, not the ordinary root histogram, supplies the exact detection order.

Next: find a structural reason that this product norm cannot have order >D, or exhibit a counterexample to that linear detection cap. The positive-index recurrence proviso itself is now explicitly false, so it cannot settle that question. The original qualitative TNC theorem remains intact; no general Gaussian result is asserted here.

## Exact replay: symbolic leading-root family and 40 exact finite norm certificates


```python
import sympy as s
from itertools import combinations
from math import comb
from random import Random
t,z,m,b,c=s.symbols('t z m b c')
# exact cofactors for cubic leading obstruction
L=z**-1+b+c*z+z*z;D=3;M=1;N=2
f=[s.expand(z**k*(k*L+m*z*s.diff(L,z))) for k in range(-M*(D-1),N*(D-1)+1)]
q=[s.expand(L**j) for j in range(D+1)]
A=s.Matrix([[p.coeff(z,i) for p in f+q] for i in range(-M*D,N*D+1)])
U=m**2*(m+1)*(m+2)
def raw(j):return s.factor(s.cancel(A[:,[k for k in range(A.cols) if k!=len(f)+j]].det(method='domain-ge')/U))
QD=raw(3);Q2=raw(2)
assert s.expand(QD-2*(m+2)*(2*m+3)*(3*b*c-2*c**3*m-2*c**3+54*m+27))==0
sub=(2*c**3*(m+1)-54*m-27)/(3*c)
assert s.cancel(Q2.subs(b,sub)+8*(c-3)**2*(m+1)**2*(2*m+1)*(c*c+3*c+9)**2/(3*c))==0
assert QD.subs({m:2,b:-43,c:1})==0 and Q2.subs({m:2,b:-43,c:1})!=0
print('Symbolic singular-index family verified.',flush=True)
# norm certificate (small D), compute C exterior from companion, multiply once by t
from sympy.polys.matrices import DomainMatrix
K=s.QQ.frac_field(t)
def mul(A,B):
    C={}
    for i,a in A.items():
        for j,b in B.items(): C[i+j]=C.get(i+j,0)+a*b
    return C
def check(M,N,R):
    D=M+N;L={i-M:v for i,v in enumerate(R)}
    cc=(-1)**(M+1)*R[0]
    # F=z^M-tR; monic coefficients from z^D
    F=s.Poly((z**M-t*sum(v*z**i for i,v in enumerate(R)))/(-t*R[-1]),z)
    C=s.zeros(D)
    for j in range(D-1):C[j+1,j]=1
    for i in range(D):C[i,D-1]=-F.nth(i)
    sets=list(combinations(range(D),M))
    E=s.Matrix(len(sets),len(sets),lambda i,j: s.cancel(cc*t*int(i==j)-C.extract(sets[i],sets[j]).det()))
    V=DomainMatrix.from_Matrix(E).convert_to(K).det()
    assert V.denom.degree()==0
    norm=s.Poly(V.as_expr(),t);assert norm.degree()==len(sets)
    k=min(k[0] for k,a in norm.terms())
    A={0:1}
    for i in range(1,len(sets)+1):
        A=mul(A,L)
        if A.get(0,0):break
    assert i==k,(M,N,R,i,k)
    return k
rng=Random(820);count=0
for M,N in [(1,1),(1,2),(1,3),(2,2),(1,4),(2,3),(2,4),(3,3)]:
    D=M+N
    for v in range(4):
        R=[rng.choice((-2,-1,1,2))]+[rng.randint(-2,2) for _ in range(D-1)]+[rng.choice((-2,-1,1,2))]
        check(M,N,R);count+=1
    # sparse endpoints, gcd may reduce effective depth
    check(M,N,[1]+[0]*(D-1)+[1]);count+=1
    print(M,N,'norm checks passed',flush=True)
print(count,'exact norm certificates')
```
