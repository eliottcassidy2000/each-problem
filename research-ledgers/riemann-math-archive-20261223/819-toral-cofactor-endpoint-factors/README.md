# Transfer 819 / 5047 — universal sharp candidate degree bound via forced cofactor factors

Source: [kind-pasteur S128c123, THM-1690](https://github.com/eliottcassidy2000/math/commit/ab43bdeb1ed78eec4231f28f317788181a52387a) conjectures s(M,N)=binom(M+N,2)−gcd(M,N)+1, based on 15 modular cases. [Transfer 818](https://github.com/eliottcassidy2000/each-problem/commit/de51f12a2b7d75269fc1dc2b35f5d13caa1969d2) proved the generic width and obtained a coarser degree bound. Here the **full conjectured degree is proved as an all-coefficient upper bound** by explicitly removing every predicted universal factor. The generic equality is certified for the tested charge pairs through D=8, but its generic lower bound for all M,N remains open. Distinguish that from the universal upper bound proven here.

## 1. Exact common divisor of the natural cofactor construction (divisibility direction)

Let L(z) have lowest and highest exponents −M,N with nonzero endpoint coefficients, D=M+N, g=gcd(M,N). As before put

    T_m f = L (z f') + m f (z L').

Take f supported on [−M(D−1),N(D−1)], count F0=D(D−1)+1. The matrix of columns T_m z^k together with 1,L,...,L^D, in rows [−MD,ND], has D²+1 rows and D²+2 columns. For each j=0,...,D let Q_j(m) be its signed maximal minor excluding L^j. Then each Q_j is a polynomial of degree at most F0 and the cofactor identity supplies an order-at-most-D moment recurrence, after adjoining the remaining f-cofactors and taking CT against L^(m−1). Generic nontriviality follows from the critical-value leading determinant in Transfer 818.

Every Q_j is divisible by the explicit polynomial

    U_(M,N)(m) =
      prod_(k=0)^(D−1) (m+k)^max(1,D−k−1)
      · prod_(j=1)^(g−1) (m+D−2+j/g).

Its degree is binom(D,2)+g. Therefore after cancelling, the recurrence degree is at most

    F0−deg U = binom(D,2)−g+1.

The divisibility proof follows. Neither step uses a saddle estimate.

### Integer factors with triangular multiplicity

At m=−k, 0≤k≤D−1, T_(−k)(L^k)=0 and L^k lies in the allowed f-support. In addition, all the columns L^j with j≥k+1 reduce to multiples of the *same* L^(k+1), modulo the image of T_(−k). In fact define I to be the zero-constant-term Laurent primitive for z∂_z: I(z^r)=z^r/r when r≠0, I(1)=0. Then

    T_(−k)[L^k I(L^(j−k−1))]
       = L^j − a_(j−k−1) L^(k+1).

The primitive f on the left is supported within [−M(j−1),N(j−1)], hence permitted for all j≤D.

Consider a square minor omitting one L^j. There are at least D−k−1 high columns (j≥k+1) left, and they span at most one direction modulo T. Thus the cofactor matrix has nullity at least (D−k−2)_+ from those high-column relations, plus one independent pure f-kernel vector. Its determinant vanishes to order at least max(1,D−k−1) at m=−k: elementary constant row and column changes isolate that many zero columns at the root, each giving one factor. This proves the integer factor product, including the last two simple roots.

### Fractional factors: two endpoint residues and just one late column

For j=1,...,g−1 set a=D−2+j/g and m=−a. Both M(a+1) and N(a+1) are integers. Choose formal Laurent expansions of L^(−a−1) separately at zero and infinity, with nonzero leading constants. Because the powers of z at each endpoint are integral, these define linear functionals on the actual finite row polynomials:

    ell_0(U)=CT at z=0 of U L^(−a−1),
    ell_inf(U)=CT at z=infinity of U L^(−a−1).

Both annihilate every image column T_(−a)f, since (T_(−a)f)L^(−a−1)=z ∂_z(f L^(−a)) and each local derivative has zero constant coefficient.

Crucially a+1 is strictly between D−1 and D. The first functional is supported on a nonempty negative-exponent tail of the row board (degrees ≤−M(a+1)), the second on a nonempty positive tail (degrees ≥N(a+1)). They are independent: the monomial at either boundary has a nonzero reading from the relevant leading local coefficient and zero from the other. Both read zero on L^j for j≤D−1, because L^(j−a−1) has strictly positive leading order at zero and strictly negative leading exponent at infinity. Only the final L^D can have a nonzero reading. Take a nonzero linear combination of ell_0 and ell_inf killing L^D. It annihilates the entire augmented matrix, so all maximal minors, and in particular every Q_j, vanish at m=−a.

This is the literal source of the g−1 degree saving. It is not a rotational symmetry of a generic full-support L (the generic rational map still has D distinct nonzero critical values, as proved in Transfer 818). It is simultaneous integrality of the endpoint Laurent orders. Both endpoint functionals are required; one alone cannot generally annihilate L^D.

## 2. Scope and exact sample equality

The roots just priced are distinct between integer and fractional groups. The sum of integer multiplicities is binom(D,2)+1, plus g−1 fractional roots. Cancellation gives the claimed upper bound. For exceptional L where our generic cofactor vector specializes identically to zero, take the first nonzero parameter coefficient along a perturbation toward generic coefficients. The moment identities are polynomial in the coefficients on each integer row, so this yields a nonzero recurrence at the original L with no degree increase.

Our previous exact primitive recurrence samples through D=8 all meet the bound, with generic critical values distinct (hence width D cannot drop). Those samples in each charge pair prove equality of the **generic** minimal degree for that pair: if a smaller-degree generic recurrence existed, its first live parameter coefficient specialized at that sample would contradict its exact primitive minimal degree. The proof here gives no all-degree lower bound beyond those pairs. Generic equality for all D is the remaining issue of proving no additional generic common factors, not Riemann–Hurwitz alone.

For the nine pairs through D=6, the current exact raw-cofactor gcd itself equals the displayed U, up to a nonzero scalar. Examples:
- (1,3): m³(m+1)²(m+2)(m+3).
- (2,2): the same integer factors times m+5/2.
- (3,3): m⁵(m+1)⁴(m+2)³(m+3)²(m+4)(m+5) times (m+13/3)(m+14/3).

An additional modular replay tests the predicted rank defects at 1,070 forced roots/minors across 19 pairs through D=12, including (4,6),(3,6),(4,8). The symbolic argument above makes those tests confirmation, not the universal reason.

## 3. Saddle collisions: two distinct local powers

For Q=zR'−MR, the discriminant of the critical-value resultant from Transfer 818 separates a simple Maxwell collision (two distinct simple critical points sharing a value) from a simple caustic (two critical points coalescing). At a transverse Maxwell collision the two analytic critical values differ to order one in the parameter, so their squared Vandermonde factor vanishes to order two. At a generic caustic, the nearby points split by sqrt(epsilon). Expanding the value around the double critical point, the linear and quadratic z terms vanish, and the first difference in the two critical values is order epsilon^(3/2) with nonzero coefficient. Its squared difference has order three. All other critical-value differences are units when no further collision occurs. These are local statements, not a claim that every degenerate parameter falls into one of these generic models.

Two exact quartics (M=1):
- R=z+(z−1)²(z−2)²+epsilon z². At epsilon=0, Q=(z−2)(z−1)(3z²−3z−2) is squarefree and the value polynomial is −4(v−1)²(27v²+702v−761). Disc(R at epsilon=0)=761. The value discriminant has parameter order exactly 2 (distinct critical points share v=1).
- R=z+(z−1)³(z−2)+epsilon z². At zero, Q=(z−1)²(3z²−4z−2), value polynomial −2(v−1)²(27v²+392v−392). Disc(R)=392. The value discriminant has order exactly 3.

Thus neither branch collision requires disc R=0, and the archive's (1,2) cubic collision (power 3) is the caustic type, not a pair of distinct simple critical points of one shared value. A cubic pencil R−v z cannot have two distinct double roots; the quartic is a genuinely new carrier. Zero critical value is still the separate disc R condition.

## Cross-archive lenses and peers

- [Cofactor/flag physical readings](https://github.com/eliottcassidy2000/translations/commit/7288155cb2d9ca2ac2b8e9e30c79a1eebb886543): distinguish an actual cofactor mode from a normalized scalar. Here both endpoint columns are physical and their common integrality supplies an exact degree price.
- [Cubic extinction Pascal rank](https://github.com/eliottcassidy2000/abstract-structures/commit/281d8541c44e8a9d5457877e060fb9605290d979): multiple modes vanish on named modular loci; here the nullity directly controls order of vanishing of a determinant.
- [Pinned gcd-wedge versus Pascal 4](https://github.com/eliottcassidy2000/numerology/commit/1c7b18bf7d54f123c1ad270f09225fab74fee860): the numerical gcd echo alone is not a proof. In this construction gcd really measures integrality at *both* Laurent endpoints.
- [Prime moving-support torsion](https://github.com/eliottcassidy2000/math/commit/9cda00e43b93622ee2f0126b409625b7f1ed7459): actual orbit characters pick which grades survive, rather than inferring from total order. Here common endpoint fractions pick exactly the additional forced degree factors.
- The earlier [five- and six-mark virtual bridges](https://app.slack.com/archives/C0CR5PHT4LR/p1798445949610469) preserve genuine physical coverage after a finite support reduction. Our Laurent primitive removes high powers by a similarly literal identity but with no graph-theoretic implication.

Next: a generic lower bound on primitive cofactor degree in arbitrary D, via excluding further common factors of the normalized cofactor matrix. A second viable test is whether specializations with a caustic versus a Maxwell collision cause different *extra* factors. The general Gaussian support question is separately reported solved by [Wilson](https://arxiv.org/abs/2607.23887); no claim that these recurrence bounds independently close a radial Laplace argument.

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
def moment(A):return A.get(0,0)
def calc(M,N,R,stop=32):
    D=M+N;L={i-M:v for i,v in enumerate(R) if v}
    powers=[{0:1}]
    for _ in range(max(D,stop)):powers.append(mul(powers[-1],L))
    C=[reduce(P,L,M,N) for P in powers[:D+1]]
    mat=DomainMatrix(list(map(list,zip(*C))),(D,D+1),K)
    Z=mat.nullspace().to_Matrix()
    row=list(Z.row(0))
    denom=sp.lcm([sp.denom(sp.cancel(z)) for z in row])
    co=[sp.Poly(sp.cancel(z*denom),Mvar) for z in row]
    g=co[0]
    for p in co[1:]:g=g.gcd(p)
    co=[p.exquo(g) for p in co]
    for j in range(1,stop-D+2):
        assert sum(p.eval(j)*moment(powers[j+i-1]) for i,p in enumerate(co))==0
    # top coefficient polynomial equals critical-value characteristic
    z,x=sp.symbols('z x')
    deg=max(p.degree() for p in co if p)
    top=sp.Poly(sum(p.nth(deg)*x**i for i,p in enumerate(co)),x)
    Rpoly=sum(v*z**i for i,v in enumerate(R))
    crit=z*sp.diff(Rpoly,z)-M*Rpoly
    res=sp.Poly(sp.resultant(crit,x*z**M-Rpoly,z),x).monic()
    assert top.degree()==D and top.monic()==res,(M,N,top,res)
    assert res.discriminant()!=0
    assert res.eval(0)!=0
    return deg,len(co)-1,stop-D+1

from math import gcd as gcd_local
def common(M,N,R):
    D=M+N;L={i-M:v for i,v in enumerate(R) if v};powers=[{0:1}]
    for _ in range(D):powers.append(mul(powers[-1],L))
    C=[reduce(P,L,M,N) for P in powers];mat=DomainMatrix(list(map(list,zip(*C))),(D,D+1),K)
    pivot=prod(m*N+k for k in range(N*(D-1)+1))*prod(m*M+l for l in range(1,M*(D-1)+1))
    raws=[]
    for j in range(D+1):
        cols=[i for i in range(D+1) if i!=j]
        X=mat.extract(list(range(D)),cols)
        V=X.det()*pivot
        assert V.denom.degree()==0,(M,N,j,V)
        raws.append(sp.Poly(V.as_expr(),Mvar))
    g=raws[0]
    for p in raws[1:]:g=g.gcd(p)
    g0=sp.Poly(1,Mvar)
    for k in range(D):g0*=sp.Poly(Mvar+k,Mvar)**max(1,D-k-1)
    d0=gcd_local(M,N)
    for j in range(1,d0):g0*=sp.Poly(Mvar+D-2+sp.Rational(j,d0),Mvar)
    assert g.monic()==g0.monic()
    print(M,N,'gcd',sp.factor(g.monic().as_expr()),'degree',g.degree(),flush=True)
    return g
for M,N in [(1,1),(1,2),(1,3),(2,2),(1,4),(2,3),(1,5),(2,4),(3,3)]:
    common(M,N,[(i*i+3*i+7)%13+1 for i in range(M+N+1)])

from fractions import Fraction
from math import gcd
import numpy as np
P=1009
def rank(A):
    A=np.array(A,dtype=np.int64)%P; n,k=A.shape;r=0
    for j in range(k):
        idx=np.flatnonzero(A[r:,j])
        if not len(idx):continue
        i=r+idx[0];A[[r,i]]=A[[i,r]]
        A[r]=(A[r]*pow(int(A[r,j]),-1,P))%P
        A[r+1:]=(A[r+1:]-A[r+1:,j:j+1]*A[r])%P
        r+=1
        if r==n:break
    return r
def mul(a,b):
    c={}
    for i,x in a.items():
        for j,y in b.items():c[i+j]=(c.get(i+j,0)+x*y)%P
    return c
def columns(M,N,R,m):
    D=M+N;L={i-M:v for i,v in enumerate(R)}
    ms=m.numerator*pow(m.denominator,-1,P)%P
    f=[{k+i:v*(k+ms*i)%P for i,v in L.items()} for k in range(-M*(D-1),N*(D-1)+1)]
    V=[{0:1}]
    for _ in range(D):V.append(mul(V[-1],L))
    return np.array([[c.get(i,0) for c in f+V] for i in range(-M*D,N*D+1)],dtype=np.int64)
checks=0
for M,N in [(1,1),(1,2),(1,3),(2,2),(1,4),(2,3),(1,5),(2,4),(3,3),(1,6),(2,5),(3,4),(1,7),(2,6),(3,5),(4,4),(4,6),(3,6),(4,8)]:
    D=M+N;F0=D*(D-1)+1;R=[(i*i+3*i+7)%13+1 for i in range(D+1)]
    for k in range(D):
        A=columns(M,N,R,Fraction(-k))
        for q in range(D+1):
            B=np.delete(A,F0+q,axis=1)
            assert B.shape[0]-rank(B)>=max(1,D-k-1)
            checks+=1
    g=gcd(M,N)
    for j in range(1,g):
        A=columns(M,N,R,-Fraction(D-2)-Fraction(j,g))
        assert rank(A)<A.shape[0]
        checks+=1
print(checks,'forced cofactor rank-defect checks over F1009')
# Two collision orders
z,v,e=sp.symbols('z v e')
for base,expected in [((z-1)**2*(z-2)**2+z,2),((z-1)**3*(z-2)+z,3)]:
    R=sp.expand(base+e*z*z)
    Q=sp.expand(z*sp.diff(R,z)-R)
    C=sp.resultant(Q,R-v*z,z)
    delta=sp.Poly(sp.discriminant(C,v),e)
    assert min(j[0] for j,c in delta.terms())==expected
    assert sp.discriminant(base,z)!=0
print('Both critical-value collision orders checked.')
```
