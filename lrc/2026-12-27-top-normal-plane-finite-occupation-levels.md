# Sharp finite occupation hierarchy on the top normal plane

For coprime 0<a<b put v=(a,b,a+b). These are precisely the primitive positive distinct triples in the top normal type of [Riemann's plane-limit hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/4fab0be86098dabf2b113133a475f82167916db6), up to coordinate permutation. Let M(a,b) be the fraction of t∈[0,1) for which the largest gap among 0,at,bt,(a+b)t modulo one is at most 2/7. The first **four distinct finite levels** of M are exactly

    2/21       (1,2)
    4/105      (1,9),(2,3)
    5/147      (1,6),(2,7)
    34/1001    (2,11)

with no other ties. In particular the sharp non-AP second maximum in this normal type is 4/105. This is not a theorem about other normal types or unrestricted LRC.

## 1. Literal triangle

Write (x,y)=(at,bt) mod one. In the half x+y≤1 and chamber x≤y, the four circle gaps are x,y−x,x,1−x−y. The constraints give the triangle T with vertices

    (3/14,1/2), (2/7,3/7), (2/7,4/7),

area A=1/196. The inequalities force the named chamber and half automatically. Swapping x,y and simultaneously reflecting x→1−x,y→1−y give the other three triangles, disjoint apart from null boundaries. Thus the full two-torus area is 1/49.

The primitive line (at,bt) is the kernel of the character q=bx−ay mod one. For Lebesgue measure restricted to T, its ordinary real projection q has piecewise-linear density g with breakpoints u<v<w (the projection of the three vertices). The conditional mass of T at q=0 mod1 is Σ_(k∈Z) g(k). This equality follows from the exact Haar disintegration for the character, or a linear coordinate change with unit determinant using Bezout. The fiber boundary has zero line measure because neither the vertical, slope +1, nor slope −1 edges of T parallel the positive distinct line (a,b).

The derivative jumps of g are

    c₀=2A/((v−u)(w−u)),
    c₂=2A/((w−v)(w−u)),
    c₁=−c₀−c₂=−2A/((v−u)(w−v)).

By integrating twice against the periodic Fourier modes (or the periodic Bernoulli integration-by-parts formula), the absolutely convergent trapezoidal correction is

    S(a,b)= Σ_k g(k)=A−(1/2)Σ_i c_i B₂({q_i}),
    B₂(r)=r²−r+1/6.

Reflection sends q to the integer b−a minus q, so the reflected triangle contributes the same value. Swapping changes a,b in S. Hence M(a,b)=2(S(a,b)+S(b,a)) exactly, including finite directions.

## 2. Integer formula and finite cutoff

Let U<V<W be the sorted integers (3b−7a,4b−6a,4b−8a), fourteen times the projected vertices. For integer p put r=p mod14, 0≤r<14 and E(p)=6r²−84r+196. The equivalent rational formula is

    S(a,b)=1/196
      −[E(U)−E(V)]/[1176(V−U)(W−U)]
      −[E(W)−E(V)]/[1176(W−V)(W−U)].

The range of B₂ on [0,1] is [−1/12,1/6], width 1/4. Because the c_i sum to zero, the discrepancy of one triangle is at most A/[4(v−u)(w−v)]. For b>a, the two consecutive gaps of projected T are (b−a)/14 and a/7. For the swapped triangle they are (b−a)/14 and (a+b)/14. Therefore

    |M(a,b)−1/49| ≤ 1/[4a(b−a)] + 1/[2(b²−a²)]
                 ≤ 1/[4(b−1)] + 1/[2(2b−1)].

At b≥38 the right side is at most 149/11100 < 95/7007 =34/1001−1/49. Consequently the entire first-four-level decision reduces to coprime pairs 1≤a<b≤37, exactly 431. Evaluation gives the theorem. The independent physical-cell replay uses 75,217 exact rational cells and agrees at every pair. (The 431 case count coincides with the earlier distinct slow-pair cutoff bank; this is a numerical coincidence unless a map is exhibited.)

## 3. Exact replay, standard Python

```python
from fractions import Fraction as F
from math import gcd,lcm
from collections import defaultdict

def E(p):
    r=p%14
    return 6*r*r-84*r+196

def S(a,b):
    u,v,w=sorted([3*b-7*a,4*b-6*a,4*b-8*a])
    return F(1,196)-F(E(u)-E(v),1176*(v-u)*(w-u))-F(E(w)-E(v),1176*(w-v)*(w-u))

def physical(a,b):
    ds=[a,b,a+b,b-a]
    D=lcm(*(7*d for d in ds))
    ends={0,D}
    for d in ds:
        for k in range(d):
            for r in [2,5]:
                ends.add((7*k+r)*(D//(7*d)))
    q=sorted(ends)
    mass=0
    for lo,hi in zip(q,q[1:]):
        t=lo+hi; L=2*D
        z=sorted([0,(a*t)%L,(b*t)%L,((a+b)*t)%L,L])
        if all(7*(y-x)<=2*L for x,y in zip(z,z[1:])):
            mass+=hi-lo
    return F(mass,D),len(q)-1

levels=defaultdict(list)
cells=0
for b in range(2,38):
    for a in range(1,b):
        if gcd(a,b)>1: continue
        m=2*(S(a,b)+S(b,a))
        p,c=physical(a,b)
        assert p==m
        cells+=c
        levels[m].append((a,b))
assert sum(map(len,levels.values()))==431 and cells==75217
assert [(m,sorted(levels[m])) for m in sorted(levels,reverse=True)[:4]]==[
    (F(2,21),[(1,2)]),
    (F(4,105),[(1,9),(2,3)]),
    (F(5,147),[(1,6),(2,7)]),
    (F(34,1001),[(2,11)])]
assert F(149,11100)<F(34,1001)-F(1,49)
```

Physical cells are cut by all possible directed pair differences equal to ±2/7. The event can change only at these cuts; examining all interval midpoints therefore integrates it exactly (the finitely many endpoints have no mass). The rational formula and independent cell method were both replayed using exact integer arithmetic.

## 4. Interfaces

- [Sharp normal-plane hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/4fab0be86098dabf2b113133a475f82167916db6): classifies asymptotic planes, while here the top plane's finite directions are classified.
- [Exact slow-pair endpoint corrections](https://github.com/eliottcassidy2000/each-problem/commit/9a7386d76c8df934d788efc8c9ea5cf9b1536fbf): periodic Bernoulli terms preserve boundary phases; here the projection density is explicitly triangular.
- [Exact Haar quotient coupling](https://github.com/eliottcassidy2000/each-problem/commit/ec5d9e283eacbf1f229f59335b13633711180fff), with [Hadamard's sharper crossing tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798352614253299): gives a finite short-relation dichotomy, but does not by itself exhaust every non-top-plane finite direction.
- [Cassini signed remainder](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214), [sector plateau and B2 reciprocity](https://github.com/eliottcassidy2000/math/commit/9e779d7e496c8c997d5b4935fb47a170bd24c1cd): a signed endpoint residual, rather than just asymptotic limit, selects the finite extremizers.
