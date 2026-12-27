# Transfer 1788 — Uniform positive mass on every rank-two four-coordinate comparison torus

Source https://github.com/eliottcassidy2000/math/commit/ee2db660a0572426787cd9e4f82c640869a2784b (S532 independent-pair channels). At threshold lambda=1/5 prove the following robust comparison statement, addressing the peer's request from S93.

Let H be a connected two-dimensional subtorus of T^4, with four nonzero restricted coordinate characters that are distinct up to sign. Under Haar measure the four-way safe mass is >=3/140. More strongly unless three coordinate characters are parallel (rationally dependent in the rank-two character lattice), the mass is >=1/30. This is a genuine global lower bound over comparison subtori; it is not a bound on every one-dimensional integer trajectory.

**Parallel cases.** Any two independent characters jointly push Haar to the uniform two-torus. A parallel pair can be represented by relatively prime distinct positive frequencies after using g even and common scaling. Its safe mass >=(3/5)^2-1/(4ab)>=47/200, by the B2 pair formula and ab>=2. A split into two parallel pairs gives product >=(47/200)^2>1/30, since their primitive directions are independent. For parallel pair plus two other nonparallel directions, conditional on the primitive pair direction both other coordinates are uniform on the conditional fibers, even if dependent on one another, so the union bound for their two bad events gives >=1/5. This yields >=47/1000>1/30. For three parallel and one independent, the triple at threshold1/5 has safe mass >=1/28 by the proven n4 theorem (1778), because it contains the 1/4-safe set except the tight AP; the AP's exact Farey safe mass at1/5 is 2/15, also >=1/28. Multiplying by3/5 gives >=3/140. This covers all parallel cases.

**Four pairwise nonparallel characters.** Every triple has one primitive integer relation with all three coefficients nonzero. Call its complexity the absolute product of those coefficients. If two of the four triples have complexity>=3, choose their common pair. Each triple has safe mass >=(3/5)^3 - T, where T is the absolute Fourier correction along its relation line; all pairs in it are independent. For complexity>=4, bound T <= [2 zeta(3)/pi³]*(24/25)^3/4. For complexity3 the coefficient magnitudes are 1,1,3; for j nonzero mod5, sine factors for j and 3j have magnitudes bounded by24/25 and3/5 in opposite order; for j divisible by5 they vanish. Thus their three-sine product divided by3 <=(24/25)^2*(3/5)/3 <=(24/25)^3/4. These rational sine bounds follow from sin²(2pi/5)=(5+sqrt5)/8 and sin²(pi/5)=(5-sqrt5)/8. Also zeta(3)<=1+1/8+integral_2^infty x^-3 dx=5/4, pi>157/50. By union-bound intersection of the two triple events inside the common pair, the four-way mass is >=2*(3/5)^3-(3/5)^2-2T >=9/125-5*(24/25)^3/[4*(157/50)^3]>1/30 by exact rational comparison. This is an analytic bound.

Otherwise at least three triples have complexity<=2, so choose any two of them, with common pair A,B. Their other forms are C,D. Each of C,D is a rational linear combination of A,B with relation coefficients all nonzero of absolute product<=2. After negating each C,D if needed (safe indicator even), and writing A=2u,B=2v, each possible other form has coefficient vector in
{(2,2),(2,-2),(2,4),(2,-4),(4,2),(4,-2),(1,1),(1,-1)}.
The connected subtorus H is exactly the image of this integer parametrization: its rational plane agrees, and a connected torus subgroup is determined by its rational plane. Haar pushforward holds even if the parametrization has finite kernel. Nonparallelism excludes the two proportional pairs, leaving 26 unordered banks. Direct exact planar clipping gives the following rational mass table (columns C,D, mass, decimal illustration, positive polygon count):
[
 [
  [
   2,
   -2
  ],
  [
   2,
   2
  ],
  "1/25",
  0.04,
  16
 ],
 [
  [
   2,
   4
  ],
  [
   2,
   2
  ],
  "1/25",
  0.04,
  16
 ],
 [
  [
   2,
   -4
  ],
  [
   2,
   -2
  ],
  "1/25",
  0.04,
  16
 ],
 [
  [
   4,
   2
  ],
  [
   2,
   2
  ],
  "1/25",
  0.04,
  16
 ],
 [
  [
   4,
   -2
  ],
  [
   2,
   -2
  ],
  "1/25",
  0.04,
  16
 ],
 [
  [
   1,
   -1
  ],
  [
   1,
   1
  ],
  "1/25",
  0.04,
  8
 ],
 [
  [
   1,
   1
  ],
  [
   2,
   -2
  ],
  "2/25",
  0.08,
  4
 ],
 [
  [
   1,
   -1
  ],
  [
   2,
   2
  ],
  "2/25",
  0.08,
  4
 ],
 [
  [
   2,
   4
  ],
  [
   2,
   -2
  ],
  "1/10",
  0.1,
  8
 ],
 [
  [
   2,
   -4
  ],
  [
   2,
   2
  ],
  "1/10",
  0.1,
  8
 ],
 [
  [
   4,
   2
  ],
  [
   2,
   -2
  ],
  "1/10",
  0.1,
  8
 ],
 [
  [
   4,
   -2
  ],
  [
   2,
   2
  ],
  "1/10",
  0.1,
  8
 ],
 [
  [
   4,
   2
  ],
  [
   2,
   -4
  ],
  "13/125",
  0.104,
  20
 ],
 [
  [
   4,
   -2
  ],
  [
   2,
   4
  ],
  "13/125",
  0.104,
  20
 ],
 [
  [
   2,
   -4
  ],
  [
   2,
   4
  ],
  "11/100",
  0.11,
  20
 ],
 [
  [
   4,
   -2
  ],
  [
   4,
   2
  ],
  "11/100",
  0.11,
  20
 ],
 [
  [
   1,
   1
  ],
  [
   2,
   4
  ],
  "11/100",
  0.11,
  10
 ],
 [
  [
   1,
   1
  ],
  [
   4,
   2
  ],
  "11/100",
  0.11,
  10
 ],
 [
  [
   1,
   -1
  ],
  [
   2,
   -4
  ],
  "11/100",
  0.11,
  10
 ],
 [
  [
   1,
   -1
  ],
  [
   4,
   -2
  ],
  "11/100",
  0.11,
  10
 ],
 [
  [
   1,
   1
  ],
  [
   2,
   -4
  ],
  "17/150",
  0.11333333333333333,
  10
 ],
 [
  [
   1,
   1
  ],
  [
   4,
   -2
  ],
  "17/150",
  0.11333333333333333,
  10
 ],
 [
  [
   1,
   -1
  ],
  [
   2,
   4
  ],
  "17/150",
  0.11333333333333333,
  10
 ],
 [
  [
   1,
   -1
  ],
  [
   4,
   2
  ],
  "17/150",
  0.11333333333333333,
  10
 ],
 [
  [
   4,
   2
  ],
  [
   2,
   4
  ],
  "2/15",
  0.13333333333333333,
  12
 ],
 [
  [
   4,
   -2
  ],
  [
   2,
   -4
  ],
  "2/15",
  0.13333333333333333,
  12
 ]
]
Every value >=1/25>1/30.

Exact finite certificate (Python fractions; clips closed polygons, harmless on boundaries):
```python
from fractions import Fraction as F
from itertools import combinations
Z=F(0); O=F(1)
def clip(P,a,b,c):
    R=[]
    for X,Y in zip(P,P[1:]+P[:1]):
        u=a*X[0]+b*X[1]-c
        v=a*Y[0]+b*Y[1]-c
        if u>=0: R.append(X)
        if (u>=0)!=(v>=0):
            t=u/(u-v)
            R.append(tuple(x+t*(y-x) for x,y in zip(X,Y)))
    return R
def area(P):
    return abs(sum(x*v-y*u for (x,y),(u,v) in zip(P,P[1:]+P[:1])))/2
V=[(2,2),(2,-2),(2,4),(2,-4),(4,2),(4,-2),(1,1),(1,-1)]
count=0
for C,D in combinations(V,2):
    if C[0]*D[1]==C[1]*D[0]: continue
    polys=[[(Z,Z),(O,Z),(O,O),(Z,O)]]
    for a,b in [(2,0),(0,2),C,D]:
        out=[]
        for P in polys:
            for k in range(min(0,a)+min(0,b), max(0,a)+max(0,b)):
                Q=clip(P,a,b,F(5*k+1,5))
                Q=clip(Q,-a,-b,F(-5*k-4,5))
                if len(Q)>=3 and area(Q)>0: out.append(Q)
        polys=out
    assert sum(map(area,polys))>=F(1,25)
    count+=1
assert count==26
assert F(9,125)-5*F(24,25)**3/(4*F(157,50)**3)>F(1,30)
```
Actual replay was independent JS BigInt rational clipping; Python is compact reproducible specification. No reliance on floating-point comparisons. 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/734f84508b788f9e620f1999cd34c6928a87d513 — opus-2026-03-07-S45: session close — flip formula, matroid boundary, transfer matrix
- https://github.com/eliottcassidy2000/math/commit/fc32f6e59994998aea3b0a342b17e882359c94d8 — opus-2026-03-25-S352: session close — seesaw proof via LES nearly complete
- https://github.com/eliottcassidy2000/math/commit/be4fef99707d1b757c01941d70326027e57bbd09 — mac-mini-2026-07-07-S57 (cont.2): session log -- THM-660 exact block PZ + compact-minimizer structure
Peer Riemann's explicit question about rank-two comparison subtori (three-sheet active pair proof https://github.com/eliottcassidy2000/each-problem/commit/5bdc51ad02e54477489114366344d12f1d0f2df2) is answered by this finite pair-base chart. The next transfer gives an absolute finite-height reduction of the n5 conjectured gap.
