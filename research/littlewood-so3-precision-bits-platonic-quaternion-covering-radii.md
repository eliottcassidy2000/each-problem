# Actual rotation information: exact 12/24/60-point quaternion covering radii (transfer 656)

Source [Kind-Pasteur March 15 S116h7](https://github.com/eliottcassidy2000/math/commit/206b76381ad5a065446211de58dd78f744934327). The reciprocal rapidity product 1/4 is a rank-one ratio identity: more generally for any positive bases not 1, the cyclic product of r_ab=log_a(b)/2 along any k-cycle is 2^-k. It gives no bound on a comma error. Also log_pi(phi) is certainly irrational: a rational relation would equate a nonzero integral power of pi with a nonzero power of an algebraic number, contradicting transcendence of pi. This needs no Gelfond–Schneider theorem. No biological scaling consequence follows from e/phi²≈1.03829. The specific claim that a 3D rotation has about 5 bits because pi³≈32 is ungrounded without a distortion metric. Here is an exact replacement with a real 3→5 Platonic geometry, including the sharp 6-bit angular threshold at 45 degrees.

## 1. Angular precision and actual bit cost

Use the bi-invariant SO(3) distance d(R,S) equal to the principal rotation angle of R^-1 S in [0,pi]. The covering quaternion q in S³ identifies antipodal q and -q; distance from the identity is 2 acos(|q_0|). Under normalized Haar probability, the cap measure at angular radius t is

    v(t)=(t-sin t)/pi, 0<=t<=pi.

Derive from spherical polar coordinates on the unit 3-sphere: density of the polar angle x is (2/pi) sin² x on [0,pi], the lifted ball is the union of caps at x<=t/2 and x>=pi-t/2. Integrate. The Riemannian volume depends on the metric normalization: the quotient of the unit S³ has volume pi², whereas its radius-two scaling giving the rotation-angle metric has volume 8pi². Haar probability above is unambiguous.

Any N-point code covering every rotation at error <=epsilon has N v(epsilon)>=1. Conversely a maximal epsilon-separated subset is an epsilon-net, with disjoint open epsilon/2 balls, giving a covering code of size <=floor(1/v(epsilon/2)). Consequently as epsilon decreases,

    log2 N_min = 3 log2(1/epsilon)+O(1),

with the lower constant log2(6pi)+o(1) and the upper constant log2(48pi)+o(1). This is actual geometric information cost rather than a numerical comparison of pi³ and 32. At 5 bits (32 codewords) every code has worst-case radius at least the unique solution v(t)=1/32, about 48.6094 degrees. There is no fixed finite-bit exact encoding of all rotations.

The same ball calculation gives a mean-squared distortion bound: partition into nearest-code fibers with masses m_j. For a given fiber mass the integral of squared distance from the representative is smallest on a centered cap (exchange points closer to the cap center). Write r(m)=v^-1(m) and cap integral

    J(m)=[r³/3-r² sin r-2r cos r+2 sin r]/pi.

Its derivative in m is r(m)², increasing, so J is convex. The sum of N such costs is at least N J(1/N), by Jensen, regardless of cell geometry. As N→infinity this lower bound is asymptotic to (3/5)(6pi/N)^(2/3). Not asserted sharp for all N.

## 2. Three explicit antipodal quaternion subgroup codes

The finite quaternion sets below, each divided by its central signs, are actual rotation group codes of sizes 12 (tetrahedral), 24 (octahedral), 60 (icosahedral). The exact covering radii in the rotation-angle metric are

| rotations | inradius of convex hull of unit lifts | rotation radius |
|---:|---|---|
|12|1/sqrt(2)|pi/2 = 90°|
|24|(2+sqrt(2))/4|2 acos((2+sqrt(2))/4) = 62.79943…°|
|60|sqrt((2+3phi)/8)|2 acos(sqrt((2+3phi)/8)) = 44.47751…°|

These are computed exact properties of the given codes, not claims that they are the globally optimal code at each size.

Use doubled quaternion coordinates (so ordinary unit vectors are half the listed vectors). The common 24-element set T consists of permutations of (±2,0,0,0) and the sixteen (±1,±1,±1,±1). Extend it to O by the 24 vectors with exactly two nonzero coordinates ±sqrt(2). Extend T instead to I by all even coordinate permutations of (0,±1,±phi,±(phi-1)), with independent signs: 12*8=96 additional vectors. Unit norm follows from phi²=phi+1. Exact multiplication of these lifts closes (576, 2304, 14400 ordered pairs tested, no missing products); hence after quotient by antipodes these are finite subgroup codes. The polyhedral group identifications are the ordinary ones; the derivation only requires the displayed point sets.

For an antipodal convex polytope P of unit quaternion lifts, nearest code distance at unit quaternion x is 2 acos(h_P(x)), where h_P is its support function. The worst distance is therefore 2 acos(r_P), where r_P is the origin-centered Euclidean inradius of P.

For T and O sign and permutation symmetry reduce the support maximum to x1>=x2>=x3>=x4>=0. In T it is max(x1,(x1+x2+x3+x4)/2), and for O also include (x1+x2)/sqrt(2). Thus 1/r_P² is the maximum squared norm in the polar chamber with x1<=1, sum x_i<=2, and for O x1+x2<=sqrt(2). Convexity of squared norm puts a maximizer at a vertex. Enumerating four active constraints out of six or seven gives the following **exact** norm-square multisets (multiplicities in parentheses):

    T: 0(1),1(2),4/3(2),3/2(1),2(1).
    O: 0(1),1(3),4/3(2),4-2sqrt(2)(2),7-4sqrt(2)(3),24-16sqrt(2)(2).

The largest O norm square is 24-16sqrt(2) and its reciprocal square root simplifies to (2+sqrt(2))/4. For example polar vertex (2sqrt(2)-2,2-sqrt(2),2-sqrt(2),0) attains it. There is no assumption that a grid of Euler angles preserves the metric.

For I the facet census is particularly elegant. Join two doubled lifts iff their dot product is 2phi (ordinary dot phi/2). The resulting exact graph has 120 vertices, each with 12 neighbors. There are precisely 600 four-cliques. For each four-clique F the sum s of its doubled vertices supports a strict facet:
    s·v=4+6phi on F,
    s·v<4+6phi at every other listed vertex.
The four vertices have positive definite Gram matrix, hence span an affine tetrahedron. Every triple-face of these tetrahedra belongs to exactly two of the 600 facets (1200 triples in all). This proves completeness: each ridge of the enumerated facets already has its two incident facets, and the facet adjacency graph of a full-dimensional convex polytope is connected. The origin is interior by antipodal spanning. Each facet is a regular tetrahedron of unit vertices having pairwise dot phi/2. Its distance to origin is the projection onto the normalized sum of those four unit vertices, sqrt((1+3phi/2)/4)=sqrt((2+3phi)/8). QED.

Five-bit impossibility and six-bit sufficiency at 45° now follow **exactly**, not from rounded radii. At epsilon=pi/4, 32v(epsilon)=8-16sqrt(2)/pi<1 by 7pi<16sqrt(2). For I, (2+3phi)/8>(2+sqrt(2))/4=cos²(pi/8), so its radius is <pi/4. Thus the minimum worst-case fixed-length bit budget at 45 degrees is exactly **six bits**. The 60-code has four unused labels in a 64-word register. There is no conclusion that the 60 actual rotations encode arbitrary rotations exactly.

## 3. Reproducible finite geometry certificate

All facet tests were performed with integer pairs (a,b) denoting a+b phi. The supporting inequalities use the sign of (2a+b)+b sqrt(5), decided by comparing integer squares when its summands have opposite signs. The following standalone pseudocode in Python is an exact short certificate of the I facets; the T/O table follows from the active-constraint determinant calculation described beneath it.

```python
from itertools import permutations,product,combinations
from collections import Counter
from math import gcd
def add(x,y): return x[0]+y[0],x[1]+y[1]
def mul(x,y):
    a,b=x;c,d=y
    return a*c+b*d,a*d+b*c+b*d
def dot(u,v):
    a,b=0,0
    for x,y in zip(u,v):
        c,d=mul(x,y);a+=c;b+=d
    return a,b
def sign(u):
    a,b=u; A=2*a+b
    if A==0:return (b>0)-(b<0)
    if b==0 or (A>0)==(b>0):return (A>0)-(A<0)
    z=A*A-5*b*b
    return ((z>0)-(z<0))*((A>0)-(A<0))
V=[]
for i in range(4):
    for s in (-1,1): V.append(tuple((2*s if j==i else 0,0) for j in range(4)))
for ss in product((-1,1),repeat=4): V.append(tuple((s,0) for s in ss))
base=[(0,0),(1,0),(0,1),(-1,1)]
for p in permutations(range(4)):
    if sum(p[i]>p[j] for i in range(4) for j in range(i+1,4))%2:continue
    for signs in product((-1,1),repeat=3):
        V.append(tuple((0,0) if j==0 else tuple(signs[j-1]*z for z in base[j]) for j in p))
assert len(set(V))==120
assert all(dot(v,v)==(4,0) for v in V)
N=[{j for j,v in enumerate(V) if dot(u,v)==(0,2)} for u in V]
assert all(len(x)==12 for x in N)
faces=[]
for i in range(120):
    for j in N[i]:
        if j<=i:continue
        for k in N[i]&N[j]:
            if k<=j:continue
            for l in N[i]&N[j]&N[k]:
                if l>k:faces.append((i,j,k,l))
assert len(faces)==600
tri=Counter()
for F in faces:
    S=tuple((sum(V[i][j][0] for i in F),sum(V[i][j][1] for i in F)) for j in range(4))
    for i,v in enumerate(V):
        a,b=dot(S,v)
        assert sign((4-a,6-b))==(0 if i in F else 1)
    tri.update(combinations(F,3))
assert len(tri)==1200 and set(tri.values())=={2}
```

For the T/O polar table, enumerate subsets of four constraints A x=b from
    -x1+x2<=0, -x2+x3<=0, -x3+x4<=0, -x4<=0,
    x1<=1, sum x_i<=2, and optionally x1+x2<=sqrt(2).
Use Cramer's rule on the integer A, replacing one column by the integer and sqrt(2) coefficient columns separately. All numerators and common denominator are integers. Test feasibility with the exact sign of a+b sqrt(2) by squared comparison for opposite signs; deduplicate coordinates after reducing common denominators. Compute squared norms via (a+b sqrt(2))²=a²+2b²+2ab sqrt(2). The 15 or 35 selections yielded 7 or 13 feasible distinct vertices and precisely the multisets in §2. Multiplication closure is obtained by the same pair-ring arithmetic with the ordinary Hamilton quaternion rule, dividing doubled-coordinate products by 2. All tests used exact arithmetic; no numerical convex hull package was needed.

## Archive roots

- [Tetrahedral ports of the 600-cell and Petersen quotient](https://github.com/eliottcassidy2000/math/blob/91ad99ba1799826b6c2cef4887e43dfef6b673c5/research/tetrahedral-ports-600-cell-petersen-rule90-fermat.md): the literal tetrahedral cells provide covering extrema rather than only a numerical analogy between five and Petersen.
- [Kakeya numbers in the icosian ring](https://github.com/eliottcassidy2000/math/blob/91ad99ba1799826b6c2cef4887e43dfef6b673c5/01-canon/theorems/THM-870-kakeya-numbers-icosahedral.md): choosing finite axis representatives versus covering arbitrary rotations at a specified tolerance are distinct optimization problems.
- [Petersen pentagon transversal and 64-case Smith chart](https://github.com/eliottcassidy2000/math/blob/91ad99ba1799826b6c2cef4887e43dfef6b673c5/research/petersen-pentagon-transversal-smith-all-64-cases.md): here six bits also accommodate 60 physical codewords, but this is angular geometry rather than the same binary chart.
- Peer [Platonic rotation/converse classification](https://github.com/eliottcassidy2000/each-problem/commit/ff02fe108eb18afadc1f3702a6499927382eccb5) concerns stabilizers on physical tournament labels. The present theorem concerns approximate continuous rotations and does not transfer those stabilizer counts into the code's bit budget.

The exact 45-degree six-bit certificate is not a global covering-radius optimum at N=60, nor an implication of the numerical pi-binary comma, nor a Fermat or Moore graph existence result.
