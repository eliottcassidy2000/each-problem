# Transfer 430 · Boxeph S81: exact missing Farey seams and the full depth law

Source: [THM-998](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/01-canon/theorems/THM-998-farey-circle-deep-law.md), [source script](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/04-computation/lrc_farey_circles_boxeph_S81.py), [THM-996](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/01-canon/theorems/THM-996-resonance-confinement-census-law-deathstar-S56.md), and [THM-997](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/01-canon/theorems/THM-997-resonant-dichotomy.md). Manifest index 3994. The live-unit law is sound. The proposed disjoint major-arc law omits mixed-center collisions at depth two. The census script prints predictions but does not assert equality.

## Exact generalization
Let M>=2, V a subset of {1,...,M}, 0<rho<=1/M. On the circle set C(t)=#{v in V: ||vt||<rho}. For each reduced fraction x=a/b (denominator b<=M), list the multiples of b in V in increasing order v_1,...,v_s. The k-th nested arc about x is |t-x|<rho/v_k (absent for k>s). Let B(t) be the indicator of the union of the following open seams: adjacent fractions a/b<c/d in Farey order M, both b,d in V and rho(b+d)>1, with
```
c/d-rho/d < t < a/b+rho/b.
```
Then C(t)=max_x #{k: t belongs to the kth nested arc at x}+B(t). On a seam the maximum is precisely one. In particular for K>=3 the depth-at-least-K set is the disjoint union of the kth nested arcs; at K=2 it is that union PLUS the seams. This holds at every real t, including all endpoints with the strict bad-band convention, and hence on every integer grid, not just large ones. At K=1 take the first-arc union, which overlaps on the seams.

Proof. Any active speed v=rb has a unique nearest integer, giving a reduced center a/b. If another speed w=sd has distinct center c/d, the determinant integer D=|ad-bc|>=1 satisfies
```
D*r*s < rho(rb+sd) <= 2.
```
Thus D=r=s=1, and b+d>1/rho>=M. The two fractions are adjacent in Farey order M: determinant one and every intermediate reduced denominator is at least b+d (write its numerator/denominator as positive integral combination of the two primitive columns). A third center would have to be adjacent to both, impossible in a linear Farey list; the endpoint copies 0,1 cause no exception since their neighborhoods are disjoint. A second active speed at either center would require r or s>=2, impossible. Conversely an overlap of these primitive arcs gives exactly the two speeds b,d. Each overlap is precisely the stated interval, because the centers are separated by 1/(bd), at least each individual half-width. Different seams are disjoint, and no seam meets a second nested arc. QED.

For a grid p/q, the open interval (L,R) has count max(0,ceil(qR)-floor(qL)-1), clipped to p in 1..q-1; handle the circle cut by splitting at 0. This makes the marked depth histogram an exact arithmetic sum.

## Prefix specialization
Set M=N-1,V=[1,M],rho=1/N. Write S_j=sum_{b<=j} phi(b)/b, F_j=sum_{b<=j} phi(b) (phi(1)=1). For K>=3, the depth mass is 2 S_floor(M/K)/(NK), and its circle component count is F_floor(M/K). For K=2 add seam mass 2 S_M/N-1 and seam count F_M-phi(N). Indeed all adjacent Farey gaps have b+d>=N, so their overlap lengths (b+d-N)/(Nbd) are nonnegative; summing over the gaps telescopes the center distances (sum 1/(bd)=1), while each circular first-arc half-width occurs twice. Equality b+d=N is exactly insertion of a new mediant of denominator N; these phi(N) contacts are the live unit points. Thus depth>=1 has mass 1; its complement is the finite unit set, agreeing with THM-996. Subtract consecutive mass layers for the exact full depth law. The normalized grid formula uses the explicit arcs, not approximate lengths.

At N=14, t=2/17 has exactly the two bad speeds 8 and 9, and lies on the seam (13/112,5/42). It belongs to no depth-two single-center arc. There are 52 seams of total length 13907/70070 and 12 nested arcs of total length 19/70: exactly 64 circle components at K=2, combined mass 16463/35035. Layer K=3 has mass 8/63; the old two-denominator result at K=6 survives. The count 64 is a numeric echo of the tournament six-arc Boolean cube, not a canonical bijection. The full-prefix depth law has limiting tail 12/(pi^2 K^2) at fixed K>=3, by the elementary Mobius formula phi(b)/b=sum_{d|b} mu(d)/d and absolute convergence of sum mu(d)/d^2. The K=2 limit is 15/pi^2-1, not 3/pi^2. For dilated primitive prefix g[1,N-1] on q-grid, let d=gcd(g,q): the exact live count on the full residue grid is d*phi(N) if N divides q/d, zero otherwise (multiplication by g has d preimages per image); residue zero is never live. No general LRC conclusion.

## Three active support layers
- [Coupled denominator rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md), underlying [multiple digit-clock classification](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3): keep center and incidence, not only number of rays. Is there a comparable finite correction when three nonprimitive denominators can overlap above rho=1/M?
- [First-42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) and [marked Zeckendorf Ferrers and determinant cube](https://github.com/eliottcassidy2000/math/commit/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e): the 64 components comprise 12 nested/52 seams, not six independent orientation bits. Can a marked seam transport recover a literal subset mask?
- [Prime-knot and midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md) supplies a different exact missing interior correction. [Farey–Mandelbrot dictionary](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/05-knowledge/hypotheses/HYP-9335-farey-mediant-mandelbrot-dictionary-across-the-five-conjectures.md) distinguishes conductor truncation from mediant order. Here Farey adjacency is not inferred from denominator counts; it is proven by determinant one.
Peer [finite residue-state carrier](https://github.com/eliottcassidy2000/each-problem/commit/2d924c9fbe3a81f752ab9758ae0df1c6c36d7437) separates possible state routes from physical trajectories. Similarly a named center is only a local incidence; an actual overlap demands a second physical speed. No claim about Collatz convergence or absolute shtuka.

## Replay
Python exact rational test, 21,143 cell/endpoint comparisons, 20,257 subset-grid comparisons.
```python
from fractions import Fraction as F
from math import gcd
from collections import Counter
def make(M,rho):
    A=sorted((F(a,b),b) for b in range(1,M+1) for a in range(b+1) if gcd(a,b)==1)
    B=[]
    for (x,b),(y,d) in zip(A,A[1:]):
        l=y-rho/d; r=x+rho/b
        if l<r:B.append((l,r))
    return A,B
def test(M,rho):
    A,B=make(M,rho)
    knots={F(0),F(1)}
    for v in range(1,M+1):
        for a in range(v+1):
            knots.update((max(F(0),F(a,v)-rho/v),min(F(1),F(a,v)+rho/v)))
    knots=sorted(knots)
    points=knots+[(l+r)/2 for l,r in zip(knots,knots[1:])]
    cnt=0
    for x in points:
        actual=sum(min((v*x)%1,1-(v*x)%1)<rho for v in range(1,M+1))
        C=[sum(abs(x-y)<rho/(b*h) for h in range(1,M//b+1)) for y,b in A]
        assert actual==sum(C)
        mx=max(C)
        seam=sum(l<x<r for l,r in B)
        assert seam in (0,1) and actual==mx+seam and (not seam or mx==1),(M,rho,x,actual,mx,seam)
        cnt+=1
    return cnt,len(B)
checks=0
for M in range(1,22):
    for j in (1,2,3):
        c,k=test(M,F(1,j*(M+1)))
        checks+=c
    A,B=make(M,F(1,M+1))
    phi=lambda b:sum(gcd(a,b)==1 for a in range(1,b+1))
    assert len(B)==sum(phi(b) for b in range(1,M+1))-phi(M+1)
    assert sum(r-l for l,r in B)==F(2,M+1)*sum(F(phi(b),b) for b in range(1,M+1))-1
print('exact cell and endpoint checks',checks)
M=13;A,B=make(M,F(1,14))
print('N=14 bridges',len(B),'total length',sum(r-l for l,r in B))
x=F(2,17)
print('2/17:',[v for v in range(1,14) if min((v*x)%1,1-(v*x)%1)<F(1,14)], [z for z in B if z[0]<x<z[1]])
from fractions import Fraction as F
from math import gcd
from random import Random
R=Random(430)
checks=0
for _ in range(400):
    M=R.randrange(2,26)
    V={v for v in range(1,M+1) if R.randrange(2)}|{M}
    N=M+1;rho=F(1,N*R.randrange(1,4))
    A=sorted((F(a,b),b) for b in range(1,M+1) for a in range(b+1) if gcd(a,b)==1)
    B=[(y-rho/d,x+rho/b) for (x,b),(y,d) in zip(A,A[1:]) if b in V and d in V and y-rho/d<x+rho/b]
    Q=R.randrange(2,100)
    for p in range(Q):
        x=F(p,Q)
        actual=sum(min((v*x)%1,1-(v*x)%1)<rho for v in V)
        mx=max(sum(abs(x-y)<rho/v for v in V if v%b==0) for y,b in A)
        assert actual==mx+sum(l<x<r for l,r in B)
        checks+=1
print('subset grid checks',checks)
N=14
phi=lambda b:sum(gcd(a,b)==1 for a in range(1,b+1))
C=lambda k:F(2,N*k)*sum(F(phi(b),b) for b in range(1,(N-1)//k+1))
print('N14 layer2 nested',C(2),'combined',C(2)+F(13907,70070),'layer3',C(3))

```
