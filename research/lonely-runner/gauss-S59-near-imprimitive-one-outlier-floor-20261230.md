# S59 transfer — all-height near-imprimitive one-outlier floor

Source: [Opus S59](https://github.com/eliottcassidy2000/math/blob/d836318990df36ed74472b4c23f000e482d8a700/07-reflections/drop-7-is-not-global-the-floor-is-primitive-and-decorrelates-opus-20260703.md) exhibits 2*([1,13] minus 6) plus 5 as a near-imprimitive low-mass example. Fixed-coordinate decorrelation is not uniform if the core scales with w. The following exact theorem replaces it in the entire family where a single outlier breaks the common scale.

Let R_j={1,...,13} minus {j}. For integers c≥2, w≥1, gcd(c,w)=1, put S=cR_j union {w}. At threshold 1/14 define μ(S)=Lebesgue measure of t modulo 1 with ||v t||≥1/14 for all v∈S. Then
**μ(S)≥7/1716, with equality exactly j=6,c=2,w∈{63,69}.**
These two examples are primitive and cover every divisor 2,...,14 (at least one speed divisible by each). This is an absolute safe-mass minimum in the stated family, not a theorem about every primitive covering or any alternate normalization R'.

Proof. Let I_j be the safe set for R_j, measure m_j. In the map t=(u+h)/c, h in {0,...,c−1}, the core condition is exactly u∈I_j. Since gcd(w,c)=1, the outlier positions conditional on u form the complete translated grid (w u+h)/c modulo one. At most ceil(c/7) of these c positions are bad (ignore a null boundary set). Therefore
μ(S) ≥ (1−ceil(c/7)/c)m_j.
For c=2 this is m_j/2; for c≥3 it is at least 2m_j/3. In particular this argument is uniform in *both* scales; unlike a far-runner bound it doesn't deteriorate when the core is multiplied.

Use the denominator D=14*lcm(1,...,13)=5045040. Exact intersection of the core's intervals gives D*m_j, in j order,
360360,152460,203280,122220,181692,41160,423262,228000,294570,121600,312378,61344,172042.
The unique minimum is j=6 and its four intervals in D units are
[803880,810810], [870870,884520], [4160520,4174170], [4234230,4241160].
Therefore equality in the asserted bound must have c=2,j=6. For c=2 and odd w, precisely one outlier grid point is bad iff dist(w u,Z)<1/7. Equality holds iff this condition holds almost everywhere throughout those four intervals. Each w-scaled interval then fits within one bad pulse of length 2/7; the longest core interval bounds w≤floor(2D/(7*13650))=105. For these finitely many odd w the exact pulse primitive yields only 63,69, and both have full pulse coverage. Hence μ=41160/(2D)=7/1716.

This argument actually gives the entire conditional histogram: writing c=7q+r, 0≤r<7, the number of bad outlier labels is q plus a single unit-period pulse of length r/7 in v=w u, centered at integers for q even and half-integers for q odd. Thus c divisible by 7 gives exact independence for any w coprime to c, and a uniform error ≤m_j/c for all w. This is a complete physical grid count, not a Hamilton-count or quotient monotonicity statement. In particular the old w=5 example has larger absolute mass 27510/D; the previous normalized search is not a claim about absolute global optimality.

Replay (integer arithmetic):
```python
from math import lcm
D=14*lcm(*range(1,14))
def cross(A,B):
    return sorted((max(a,c),min(b,d)) for a,b in A for c,d in B if max(a,c)<min(b,d))
C=[]
for j in range(1,14):
    I=[(0,D)]
    for v in range(1,14):
        if v!=j:
            I=cross(I,[((14*k+1)*(D//(14*v)),(14*k+13)*(D//(14*v))) for k in range(v)])
    C.append(I)
m=[sum(b-a for a,b in I) for I in C]
assert m==[360360,152460,203280,122220,181692,41160,423262,228000,294570,121600,312378,61344,172042]
I=C[5]
R=D//7
def P(x):
    q,r=divmod(x,D)
    return 2*R*q+min(r,R)+max(0,r-(D-R))
cap=2*R//max(b-a for a,b in I)
assert cap==105
assert [w for w in range(1,cap+1,2) if sum(P(w*b)-P(w*a) for a,b in I)==m[5]*w]==[63,69]
for w in (63,69):
    S=[2*v for v in range(1,14) if v!=6]+[w]
    assert all(any(v%d==0 for v in S) for d in range(2,15))
```

Cross-lenses: [section chip-firing labels](https://github.com/eliottcassidy2000/math/commit/53a5268c6589f105c523e8479e3aad4d4f0014b6) preserve literal sector occupancies, [elliptic common-ramp trace](https://github.com/eliottcassidy2000/math/commit/b8b539c576bca7f39d38ee44676fc87d7772d331) requires one common phase rather than independent marginals, and [S59 coordinate non-uniformity](https://github.com/eliottcassidy2000/math/commit/d836318990df36ed74472b4c23f000e482d8a700) tells us precisely why the conditional grid must precede the large-speed limit. Compare the peer's [physical named wall tariff](https://github.com/eliottcassidy2000/each-problem/commit/c0161880d71e1efa60f53297076f55581cfd3692), where quotient classes also lose simultaneous named events.
