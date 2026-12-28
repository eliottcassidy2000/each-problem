# Transfer 854 (Klein S359): the sharp toral moment fence, and the finite-characteristic carry nullcone

Source: [S359 / THM-1600](https://github.com/eliottcassidy2000/math/commit/ecb0eaba706a4d3fb47271d471b71e2516304126). The old archive certifies bounded spans by rational Gröbner bases, but the unrestricted complex *existence* assertion is classical [Duistermaat–van der Kallen (1998)](https://doi.org/10.1016/S0019-3577(98)80020-7). The sharper first M+N moment fence is precisely Conjecture 1 in [Erman–Smith–Várilly-Alvarado, Laurent polynomials and Eulerian numbers](https://arxiv.org/abs/0908.2609). Their paper also explicitly cautions that the corresponding assertion fails in positive characteristic. We make no priority claim for the small complex spans. Here is an exact replay sharpening the archived bounds, plus a finite-state criterion for all positive-characteristic Laurent polynomials.

## 1. Exact sharp bounds in the small complex spans

Write P(u)=sum_{j=-M}^N c_j u^j, endpoints nonzero. Over C multiplying P by a scalar and scaling u makes both endpoint coefficients 1. CT(P)=c_0, so zero first moment eliminates this variable. For M=1 the next moment k, after c_1,...,c_{k-2} vanish, equals k c_{k-1}: a balancing word must have k-1 copies of u^-1 and one u^{k-1}. Thus first nonzero moment occurs by N+1. The endpoint-only Laurent polynomial attains this bound; reflection handles N=1.

For the other spans the exact rational Gröbner replay below gives:

| (M,N) | Proper ideal through moment | Dimension of quotient | Unit ideal through moment |
|---|---:|---:|---:|
| (2,2) | 3 | 4 | 4 |
| (2,3) | 4 | 11 | 5 |
| (2,4) | 5 | 26 | 6 |
| (3,3) | 5 | 66 | 6 |

Reflection gives all transposes. The nonzero finite quotient means the previous moment system has a solution over C, by the Nullstellensatz, with the endpoints normalized. Thus the bound M+N is *sharp* here, and the dimensions count scheme length, not necessarily distinct points. They equal the relevant Eulerian numbers as predicted by the cited toric degree formula. (2,4) is outside the archive's original nine charts. The calculation does not assert the general Sturmfels fence, nor the Gaussian moment bridge.

Exact replay, with c0 set to zero from moment 1:

```python
import sympy as s
from math import factorial
def moments(M,N,K):
    exps=[i for i in range(-M,N+1) if i]
    xs=s.symbols('x:'+str(len(exps)-2))
    cs=[s.Integer(1),*xs,s.Integer(1)]
    out=[0]*(K+1)
    def rec(i,left,weight,mono,den,used):
        if i==len(exps)-1:
            rem=-weight
            if rem<0 or rem%exps[i]:return
            v=rem//exps[i]; k=used+v
            if v<=left and k:
                out[k]+=factorial(k)//(den*factorial(v))*mono*cs[i]**v
            return
        for v in range(left+1):
            rec(i+1,left-v,weight+v*exps[i],mono*cs[i]**v,
                den*factorial(v),used+v)
    rec(0,K,0,1,1,0)
    return xs,[s.expand(e) for e in out[2:]]
def quotient_size(g,xs):
    assert g.is_zero_dimensional
    lm=[tuple(q.LM(order=g.order).exponents) for q in g.polys]
    z=(0,)*len(xs); seen={z}; queue=[z]
    for a in queue:
        for i in range(len(a)):
            b=list(a);b[i]+=1;b=tuple(b)
            if b not in seen and not any(all(x>=y for x,y in zip(b,c)) for c in lm):
                seen.add(b);queue.append(b)
    return len(seen)
for M,N,L in [(2,2,4),(2,3,11),(2,4,26),(3,3,66)]:
    xs,fs=moments(M,N,M+N)
    G=s.groebner(fs[:-1],*xs,order='grevlex')
    assert quotient_size(G,xs)==L
    assert list(s.groebner(fs,*xs,order='grevlex').exprs)==[1]
```

## 2. A finite-characteristic nullcone decision in any dimension

Let P be a Laurent polynomial over any field of characteristic p>0, with Newton polytope B in R^d. Let CT pick the zero lattice exponent. If 0 is outside B, every positive power trivially has zero CT. If 0 lies in a proper face, restrict P to its smallest face containing 0: an exposing linear functional shows a sum of exponents can be zero only if each is in the face. So assume 0 is in the relative interior of B and work in the lattice of its linear span. Set D=|relint(B) intersect Z^d|. This is finite, D>=1. For a one-variable span [-M,N], D=M+N-1.

**Theorem.** Either all positive moments vanish, or some moment with 1<=n<p^D is nonzero. More strongly, at most D independent state polynomials suffice for a terminating linear-algebra decision. This does not assume finite coefficients: extend to a perfect closure if necessary (vanishing is unchanged).

Proof: Define the semilinear Cartier map C(sum_j a_j u^j)=sum_j a_{pj}^{1/p} u^j. It satisfies C(R S^p)=C(R)S. For each digit r in {0,...,p-1} put T_r(R)=C(R P^r). The state space V consists of polynomials supported on the D interior lattice sites of B. All digit maps preserve V: if an exponent x in relint(B) is added to r exponents of B, then (x+y_1+...+y_r)/p is in relint(B), by convexity with remaining p-1-r copies of 0. Only integer results are retained. The starting state 1 lies in V.

Write n=r_0+p r_1+...+p^{k-1}r_{k-1}. Applying CT and C repeatedly gives
[
 CT(P^n)=CT(T_{r_{k-1}}\cdots T_{r_0}(1))^{p^k}.
]
Indeed CT(R P^{r+pn'})=CT(T_r(R)P^{n'})^p. If the lowest digit is zero, T_0(1)=1, so discard all initial zero digits. Equivalently n divisible by p has zero or nonzero moment exactly as n/p.

Let W_1=span{T_r(1):1<=r<p}, and W_{j+1}=W_j+sum_{r=0}^{p-1} T_r(W_j) (span over the perfect field). Semilinearity ensures these are precisely spans of outputs of digit words of lengths 1 through j+1 starting with a nonzero low digit; all compositions are additive and twisted by field automorphisms. If W_1=0 all positive moments vanish. Otherwise dimension rises strictly until stabilization, at which point all future outputs lie in the stable space. If CT is zero on every word of at most D digits, all W_j for j<=D lie in the (D-1)-dimensional CT kernel, so they must stabilize by D. Therefore CT vanishes on all positive powers. Contrapositive proves the stated cutoff. Construct a basis by applying p digit maps to each newly independent state; no exponential moment enumeration is necessary. This is a characteristic-p exact decision, not a DvK convex-hull assertion.

## 3. Complete two-monomial classification, and sharpness at (2,3), p=2

For P=A u^{-a}+B u^b with nonzero A,B and a,b>0, set g=gcd(a,b), a'=a/g, b'=b/g, d=a'+b'. A balanced word exists only for n=kd; its CT is binom(kd,ka') A^{kb'}B^{ka'}. Reducing exponents by g does not change CT. The binomial coefficient is nonzero mod p iff ka' and kb' add without a base-p carry (Lucas/Kummer). If p|d, neither a' nor b' is divisible by p. At the first nonzero digit of k the two addends are nonzero and their sum has zero digit, forcing a carry, for every k. Conversely if p does not divide d choose h>0 with p^h=1 mod d, k=(p^h-1)/d. Then kd=p^h-1 and every binomial coefficient in its row is nonzero mod p by Lucas. Hence the toral nullcone for two terms is exactly the bad-prime condition p|d.

At p=2, P=u^-2+u^3 has D=4. Candidate moments below 16 are 5,10,15. binom(5,2)=10 and binom(10,4)=210 are even; binom(15,6)=5005 is odd. Therefore its first nonzero moment is 15=2^D-1, attaining the exponential bound in section 2. Even when 0 is interior and some nonzero moment exists, the complex M+N fence does not survive reduction mod p.

## 4. Replay of the finite state criterion

Over F_p only, C takes coefficients unchanged. For normalized endpoint polynomials with c0=0, compare digit closure with all powers below p^D by direct convolution. Histograms (first nonzero moment; 0 means all vanish): p=2, (M,N)=(2,3): {3:4,7:2,11:1,15:1}; (3,3): {0:6,3:6,7:2,15:2}. p=3, (2,2): {2:7,5:2}. All 13 banks in the replay below and all coprime two-term exponents through 16 at five primes agreed (908 tests total).

```python
from itertools import product
from math import gcd
from collections import Counter
def mul(a,b,p):
    o={}
    for i,x in a.items():
        for j,y in b.items():o[i+j]=(o.get(i+j,0)+x*y)%p
    return {i:v for i,v in o.items() if v}
def autom(P,p,M,N):
    D=M+N-1
    powers=[{0:1}]
    for r in range(1,p): powers.append(mul(powers[-1],P,p))
    def T(v,r):
        return {i//p:x for i,x in mul(v,powers[r],p).items() if i%p==0}
    B={}
    def add(v):
        v=dict(v)
        for i,w in sorted(B.items()):
            a=v.get(i,0)
            if a:
                for j,x in w.items():v[j]=(v.get(j,0)-a*x)%p
        v={i:x for i,x in v.items() if x}
        if not v:return False
        i=min(v); z=pow(v[i],-1,p); B[i]={j:x*z%p for j,x in v.items()}
        return True
    Q=[]
    for r in range(1,p):
        v=T({0:1},r)
        if v.get(0,0):return True
        if add(v):Q.append(v)
    for v in Q:
        for r in range(p):
            w=T(v,r)
            if w.get(0,0):return True
            if add(w):Q.append(w)
    assert len(B)<=D
    return False
def brute(P,p,D):
    R={0:1}
    for n in range(1,p**D):
        R=mul(R,P,p)
        if R.get(0,0):return n
    return 0
checks=0
for p,M,N in [(2,1,1),(2,1,3),(2,2,2),(2,2,3),(2,3,3),(3,1,1),
              (3,1,3),(3,2,2),(3,2,3),(5,1,1),(5,2,2),(7,1,1),(7,1,2)]:
    hist=Counter()
    for t in product(range(p),repeat=M+N-2):
        P={-M:1,N:1}
        P.update({j:x for j,x in zip([j for j in range(-M+1,N) if j],t) if x})
        v=brute(P,p,M+N-1)
        assert bool(v)==autom(P,p,M,N)
        hist[v]+=1;checks+=1
    print(p,M,N,sorted(hist.items()))
for a in range(1,17):
    for b in range(1,17):
        if gcd(a,b)>1:continue
        for p in (2,3,5,7,11):
            assert autom({-a:1,b:1},p,a,b)==((a+b)%p!=0)
            checks+=1
assert checks==908
```

## 5. Cross-topic connections and boundaries

* [Shifted Lucas Fourier carry-threshold bank](https://github.com/eliottcassidy2000/math/commit/155944b3fdc9d9efdab867e2425552650802c68a): both retain named carry states before taking a scalar. The present state space is the literal interior-polytope lattice and its observable is CT, not a Fourier magnitude.
* [Centered-edge binary Newton polygon](https://github.com/eliottcassidy2000/math/commit/7a0c0a2c92a2b3c9b6888d32bd060d564cd8e083): exact 2-primary digit blocks carry different factor information from archimedean degree; here p|d kills every balanced word even though the complex word contains both charges.
* [Two-torus Dickson 27/125 fibers](https://github.com/eliottcassidy2000/abstract-structures/commit/4a4d0d6afaff1df4c33a923391186ddf7fd70e0f): the p^h-1 witness uses the split multiplicative torus period, not a nonsplit p^h+1 condition. Inverting or dilating a Laurent coordinate preserves the toral balance but changing characteristic changes carry cancellation.
* Peer's [marked modular action C2 x A4](https://github.com/eliottcassidy2000/each-problem/commit/62ddc2a69a039245a7de2e88608f4652645c6dee) explicitly retains the central sign lost in the tetrahedral quotient. The analogous lesson here is that the convex-hull read loses arithmetic carry information; the Cartier register preserves the exact output.

The new finite-state result proves no general Gaussian moment conjecture. A potential next step is a dimension-sensitive finite-prime lift of the marked moment system over an arithmetic model, accounting for bad primes and solutions at infinity. Section 1 checks actual Q ideals (not merely reductions mod p). The finite characteristic result does not substitute for a characteristic-zero proof or resolve the general M+N conjecture.
