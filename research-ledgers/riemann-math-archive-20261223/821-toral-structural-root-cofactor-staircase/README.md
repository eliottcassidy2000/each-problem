# Transfer 821 / 5047 — structural singular-index factors and the full cofactor staircase

Source: [kind-pasteur S128c125, THM-1720](https://github.com/eliottcassidy2000/math/commit/7faa847959cac946a98f6f2d2cda924b1fae32c5), which observes the D−1 negative rational leading-coefficient roots. The next archived [S128c126](https://github.com/eliottcassidy2000/math/commit/965ec7880ea4eef3dd28a68a483ab7bae166b6c2) identifies their candidate fractions via Puiseux exponents. Here the actual cofactor determinant supplies an unconditional divisibility proof, including the collision shift and factors on the other coefficients. [Transfer 819](https://github.com/eliottcassidy2000/each-problem/commit/0124ae0e32ce37cab5cf9b53cfa3ac5179c0a325) established the universal cofactor common divisor; [820](https://github.com/eliottcassidy2000/each-problem/commit/701ef9235207b5d18f019a2e6d6c22292a74662d) shows an actual positive apparent singularity and a separate unconditional algebraic detection cap. Do not infer the depth-D cap from the negative structural roots.

## Cofactor setup

Let L=z^(−M)R(z), M,N>=1, D=M+N, g=gcd(M,N), with both outer coefficients nonzero. Set T_m f=L z f'+m f z L'. In rows [−MD,ND], take the image columns T_m z^k for −M(D−1)<=k<=N(D−1) and the power columns 1,L,...,L^D. The signed maximal minor excluding L^j is Q_j(m). Integration by parts against L^(m−1) gives the recurrence on CT(L^(m−1+j)); the ordinary sequence index is n=m−1.

By Transfer 819 each Q_j is divisible by

    U = prod_(k=0)^(D−1)(m+k)^max(1,D−k−1)
        * prod_(r=1)^(g−1)(m+D−2+r/g).

Write P_j=Q_j/U. This normalization is fixed, not the assertion that every specialization is primitive. Special coefficients may cause further common factors or zero minors.

## Theorem: the structural leading factor

For each L, P_D is divisible by the product

    S(m)=(m+D−1)
      * prod_(r in F)(m+D−2+r)
      * prod_(r=1)^(g−1)(m+D−3+r/g),

where F is the UNION of {i/M:1<=i<M} and {j/N:1<=j<N}. This polynomial has exactly D−1 distinct roots. In the ordinary sequence index n, the roots are

    −D,
    −(D−1+r) for r in F,
    −(D−2+r/g) for 1<=r<g.

Thus a repeated fractional endpoint does not simply duplicate a root: it supplies a second root shifted by one. For M=1 the formula becomes −(D−j/N), j=0,...,N−1 as archived. In particular all these forced roots are negative.

Proof, first the outside tails. Q_D excludes the large power L^D; all remaining power columns have support [−M(D−1),N(D−1)]. The top N rows and bottom M rows outside this interval can be eliminated using only the outer N and M image columns respectively. Order each tail from its extreme inward. Its triangular diagonal is the endpoint coefficient times k+mN at the top and k−mM at the bottom. Hence Q_D has the factor

    A=prod_(h=M(D−2)+1)^(M(D−1))(m M+h)
      *prod_(h=N(D−2)+1)^(N(D−1))(m N+h).

In fact after dividing A and the nonzero endpoint scalars, the determinant is exactly the smaller square array with rows [−M(D−1),N(D−1)], image columns supported in [−M(D−2),N(D−2)], and power columns 1 through L^(D−1). This proves a literal two-tail reduction, without choosing a monodromy basis.

A includes the upper fractional union with multiplicity two for intersections and m+D−1 with multiplicity two. These intersect U only at the g−1 shared upper fractions (once each) and at the final integer (once). Hence its required residual gives the first two factors of S.

For the shifted common fractions take a=D−3+r/g, 1<=r<g; necessarily D>=4. The formal Laurent coefficients ell_0(H)=CT_0(H L^(−a−1)) and ell_inf(H)=CT_inf(H L^(−a−1)) are well-defined since both endpoint exponents are integral. They annihilate T_(−a)f by the derivative identity

    L^(−a−1) T_(−a)f = z ∂_z(f L^(−a)).

They are independent because their respective supports are nonempty separated extreme row tails, starting at −M(a+1) and N(a+1). As a+1 lies strictly between D−2 and D−1, both annihilate L^j for j<=D−2. In Q_D there is one remaining late power, L^(D−1). A nonzero combination of the two functionals also kills that column. Thus Q_D vanishes at m=−a, and U has no factor there. This proves the shifted factors.

The upper union cardinality is M+N−g−1; its intersection corresponds exactly to r/g, 1<=r<g. Adding 1 and g−1 gives D−1. All roots are distinct in the three disjoint ranges. Q_D/U has degree at most binom(D,2)−g+1, so after dropping S its residual has degree at most binom(D−1,2)−g+1. Cancellation of an apparent factor is not established by this degree bound.

## Other coefficients: a triangular mask

For every 0<=j<=D−2,

    prod_(k=j)^(D−2)(m+k) divides P_j.

At m=−k, T_(−k)L^k=0, a nonzero permitted kernel vector. All high powers L^(k+1),...,L^D reduce in the image quotient to multiples of L^(k+1), by the zero-constant Laurent primitive identity of Transfer 819. For j<=k, omitting L^j leaves all D−k high columns. They contribute at least D−k−1 independent relations, separate from the pure image-kernel vector. Thus Q_j has nullity at least D−k and hence vanishes to at least that order. The known U removes only D−k−1 factors at k<=D−2. This proves the staircase.

Also P_(D−1) is divisible by the lower shared product prod_(r=1)^(g−1)(m+D−3+r/g): the same pair of endpoint functionals now has only L^D as late column to annihilate. The proof gives joint placement of singular factors, not a new common divisor for the whole coefficient vector.

In the ordinary index, the first coefficient thus has roots −1,−2,...,−(D−1) in this fixed normalization. For example the symbolic cubic L=z^−1+b+cz+z² gives, up to sign and nonzero scalar,

    P_0 = m(m+1)(4b³−b²c²−18bc+4c³+27)
                   (3bc−2c³m−4c³+54m+81);
    P_3 = 2(m+2)(2m+3)(3bc−2c³(m+1)+54m+27).

The new proof explains which root factors are shared by all coefficient choices and which are just one coefficient's forced zeros. This is stronger than inspecting the leading scalar, but does not imply the all-R primitive recurrence has these same factors after additional cancellation.

## Exact replay and scope

Two independent full-support integer specializations for each charge pair through D=7, up to swapping M,N, were used to compute the normalized vector exactly. For all tested pairs the gcd of the two leading polynomials is exactly S and the gcd across all coefficients of both vectors is 1. This proves that no further R-independent leading factor exists in this normalization for those tested pairs. The all-D exact universal gcd (as opposed to the proved divisibility) is still open. The all-positive apparent nonsingularity proviso is false by Transfer 820, regardless of this structural calculation.

## Three fresh archive lenses and a peer result

* [Marked reciprocal transfer](https://github.com/eliottcassidy2000/abstract-structures/commit/9f5039d9c38f7f73d258f10b2a4873f786923049): named two-port coefficients distinguish internal defect from external port. The two Laurent endpoints here have separate nonempty supports and a double reading can price an extra root after one common factor has disappeared.
* [Ordered versus cyclic prime marks](https://github.com/eliottcassidy2000/translations/commit/0939dd57b52df64f6ec8038090eaa6796c2f69ff): the gcd exterior orbit bits differ from contracting to one bit per rooted module. The gcd(M,N) intersection likewise carries a repeated fractional mark; collapsing to a set alone loses its second shifted contribution.
* [51 fractional support and enumeration cutoff](https://github.com/eliottcassidy2000/numerology/commit/fe493afc870a309731ebb210942737c690e1659d): finite support compression enables a separate energy veto in the Moore setting. Here the exact two-tail removal reduces the physical array before subsequent functional obstructions; no equivalence with the Moore repair follows.
* Peer [inhomogeneous projection lattice](https://github.com/eliottcassidy2000/each-problem/commit/0e684c91ecd09a8b7fbca2d88d2577bde6854ad4) distinguishes the target half-coset from the homogeneous relation lattice. The similar distinction here is between polynomial U common to all columns and the literal leading minor. A homogeneous rank calculation alone cannot certify the marked column's nonvanishing.

## Exact replay (standalone)
```python
import sympy as sp
from sympy.polys.matrices import DomainMatrix
from math import prod
from itertools import product
Mvar=sp.Symbol('m')
K=sp.QQ.frac_field(Mvar)
m=K.gens[0]
def mul(A,B):
    C={}
    for i,a in A.items():
        for j,b in B.items():C[i+j]=C.get(i+j,0)+a*b
    return {k:v for k,v in C.items() if v}
def reduce(A,L,M,N):
    A={k:K.convert(v) for k,v in A.items() if v}
    def step(j,k):
        c=A[j]/(K.convert(L[j-k])*(k+m*(j-k)))
        for i,v in L.items():
            h=k+i; A[h]=A.get(h,K.zero)-c*v*(k+m*i)
            if not A[h]:del A[h]
    while A and max(A)>=N:
        j=max(A);step(j,j-N)
    while A and min(A)<-M:
        j=min(A);step(j,j+M)
    return [A.get(i,K.zero) for i in range(-M,N)]
from math import gcd
def polys(M,N,R):
    D=M+N;g=gcd(M,N);L={i-M:v for i,v in enumerate(R) if v}
    powers=[{0:1}]
    for _ in range(D):powers.append(mul(powers[-1],L))
    C=[reduce(P,L,M,N) for P in powers]
    mat=DomainMatrix(list(map(list,zip(*C))),(D,D+1),K)
    pivot=prod(m*N+k for k in range(N*(D-1)+1))*prod(m*M+l for l in range(1,M*(D-1)+1))
    U=sp.Poly(prod((Mvar+k)**max(1,D-k-1) for k in range(D))*prod(Mvar+D-2+sp.Rational(j,g) for j in range(1,g)),Mvar)
    S=sp.Poly((Mvar+D-1)*prod(Mvar+D-2+r for r in {sp.Rational(i,M) for i in range(1,M)}|{sp.Rational(i,N) for i in range(1,N)})*prod(Mvar+D-3+sp.Rational(j,g) for j in range(1,g)),Mvar)
    assert S.degree()==D-1
    out=[]
    for j in range(D+1):
        V=mat.extract(list(range(D)),[i for i in range(D+1) if i!=j]).det()*pivot
        assert V.denom.degree()==0
        q=sp.Poly(V.as_expr(),Mvar).exquo(U)
        P=sp.Poly(prod(Mvar+k for k in range(j,D-1)),Mvar)
        if j==D-1: P*=sp.Poly(prod(Mvar+D-3+sp.Rational(k,g) for k in range(1,g)),Mvar)
        if j==D:P*=S
        assert q.rem(P).is_zero,(M,N,j)
        out.append(q)
    return out,S
from random import Random
rng=Random(821);checks=0
for M,N in [(1,1),(1,2),(1,3),(2,2),(1,4),(2,3),(1,5),(2,4),(3,3),(1,6),(2,5),(3,4)]:
    D=M+N;G=None;C=None
    for seed in range(2):
        R=[rng.randint(1,11) for _ in range(D+1)]
        ps,S=polys(M,N,R);checks+=D+1
        q=ps[-1];G=q if G is None else G.gcd(q)
        W=ps[0]
        for x in ps[1:]:W=W.gcd(x)
        C=W if C is None else C.gcd(W)
    print(M,N,'gcd leading',sp.factor(G.monic().as_expr()),'predicted',G.monic()==S.monic(),'all',C.degree(),flush=True)
    assert G.monic()==S.monic() and C.degree()==0
print(checks,'exact coefficient divisibility checks')

```
