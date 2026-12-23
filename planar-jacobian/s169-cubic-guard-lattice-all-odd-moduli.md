# S169: cubic guard interpolation is complete over every odd ring

The [S169 quadratic collision lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session169_runner_jacobian_20261103/quadratic/NOTE.md) leaves degree three open after proving the degree-two index-64 lattice and the unavoidable degree-four characteristic-3 obstruction. We close degree three with an exact integral lattice, a physical eleven-state bank, and optimal radius four. These are polynomial tests on literal guard state coordinates, not a planar Jacobian proof, actual tangent deformations, or ternary source closure.

Use temporal C,D guard words and the triangle seed (1,2,0):
 C(s,u,d)=(u,s+u+d,s), D(s,u,d)=(s+d,2u,0).
Let the homogeneous cubic row be
 φ=(s³,s²u,s²d,su²,sud,sd²,u³,u²d,ud²,d³).
Let L be the Z-span of all reachable φ rows. The exact upper triangular row basis for L is

    1 0 0 0 0 0 0 0 0 0
    0 2 0 0 0 4 0 0 0 8
    0 0 2 0 0 4 0 0 0 8
    0 0 0 2 2 2 0 0 0 0
    0 0 0 0 4 0 0 0 0 0
    0 0 0 0 0 8 0 0 0 0
    0 0 0 0 0 0 1 1 1 1
    0 0 0 0 0 0 0 2 0 2
    0 0 0 0 0 0 0 0 8 8
    0 0 0 0 0 0 0 0 0 16

Call it H. Its index is 2^16=65,536. Its Smith valuations are (0,0,1,1,1,1,2,3,3,4), equivalently factors (1,1,2,2,2,2,4,8,8,16). The following eleven literal words generate L integrally:
    empty,C,CC,DC,CCC,DCC,CCCC,CCDC,CCDD,DCCC,DCCD.
Hence every cubic value on any guard word is an integer linear combination of these eleven observations, with no division required. In every ring with 2 invertible the map on all homogeneous cubics is injective; over a field ten independent coefficients are recovered from the eleven values. No claim is made that eleven is the minimum possible cardinality over all radii; the sharp radius and full lattice are proved.

## Exact finite matrix certificate
The integer cubic transition T_A is determined by φ(Av)=φ(v)T_A. Substituting the two given linear maps and expanding suffices to compute it. The rows of H T_C and H T_D have integer coordinates in H, so H is stable. The eleven word rows belong to H, and their eleven maximal minors have gcd 65,536. Thus they generate a full rank lattice whose index equals det H, proving equality. This suffices for all words by induction because the seed is in H. It also proves every nonsingular ten-word determinant is divisible by 2^16, without asserting that a literal ten-word bank attains this determinant.

The following certificate checks all needed facts by exact integer arithmetic. No external symbolic package is needed for substitution; the optional Smith calculation uses standard row/column integer Euclidean elimination.

```python
from itertools import product
from math import gcd
E=[(i,j,3-i-j) for i in range(3,-1,-1) for j in range(3-i,-1,-1)]
H=[
[1,0,0,0,0,0,0,0,0,0],
[0,2,0,0,0,4,0,0,0,8],
[0,0,2,0,0,4,0,0,0,8],
[0,0,0,2,2,2,0,0,0,0],
[0,0,0,0,4,0,0,0,0,0],
[0,0,0,0,0,8,0,0,0,0],
[0,0,0,0,0,0,1,1,1,1],
[0,0,0,0,0,0,0,2,0,2],
[0,0,0,0,0,0,0,0,8,8],
[0,0,0,0,0,0,0,0,0,16]]
C=[[0,1,0],[1,1,1],[1,0,0]]
D=[[1,0,1],[0,2,0],[0,0,0]]
def state(w):
    s,u,d=1,2,0
    for a in w:
        s,u,d=(u,s+u+d,s) if a=="C" else (s+d,2*u,0)
    return s,u,d
def phi(w):
    s,u,d=state(w)
    return [s**i*u**j*d**k for i,j,k in E]
def member(v):
    v=v[:]
    for i,row in enumerate(H):
        q,r=divmod(v[i],row[i])
        if r:return False
        v=[a-q*b for a,b in zip(v,row)]
    return not any(v)
def transition(A):
    T=[[0]*10 for _ in E]
    for j,e in enumerate(E):
        p={(0,0,0):1}
        for i in range(3):
            for _ in range(e[i]):
                q={}
                for a,c in p.items():
                    for k in range(3):
                        if A[i][k]:
                            b=list(a); b[k]+=1; b=tuple(b)
                            q[b]=q.get(b,0)+c*A[i][k]
                p=q
        for i,a in enumerate(E):T[i][j]=p.get(a,0)
    return T
for A in [C,D]:
    T=transition(A)
    assert all(member([sum(x[k]*T[k][j] for k in range(10))
                       for j in range(10)]) for x in H)
W=["","C","CC","DC","CCC","DCC","CCCC","CCDC","CCDD","DCCC","DCCD"]
B=[phi(w) for w in W]
assert all(member(x) for x in B)
def det(A):
    A=[r[:] for r in A]; z=last=1; n=len(A)
    for i in range(n-1):
        j=next((j for j in range(i,n) if A[j][i]),None)
        if j is None:return 0
        if j!=i:A[i],A[j]=A[j],A[i]; z=-z
        p=A[i][i]
        for j in range(i+1,n):
            for k in range(i+1,n):
                A[j][k]=(p*A[j][k]-A[j][i]*A[i][k])//last
            A[j][i]=0
        last=p
    return z*A[-1][-1]
g=0
for i in range(11):g=gcd(g,det(B[:i]+B[i+1:]))
assert g==65536==det(H)
for l in range(4):
    for w in product("CD",repeat=l):
        s,u,d=state(w)
        assert u*d*(s+u)%3==0
```

Independent BigInt elimination gives the same H, index, Smith factors and transport closure. The eleven determinants (absolute, in word order with that row omitted) are 199297182597120, 308274641633280, 62417475993600, 6872148541440, 48928478986240, 2529186938880, 5249150484480, 1488895672320, 6109396992, 5230072823808, 200103034880.

## Why radius four is the precise cutoff
At radius≤3 the nonzero homogeneous cubic u d (s+u) vanishes mod3 on every one of the 15 words, as the final certificate directly checks. Thus no radius-three bank works over all odd fields, even with extra observations. The displayed bank uses radius four (seven-vertex strong tournaments), proving optimality of maximum word length. Degree four and all higher degrees fail intrinsic all-odd-characteristic interpolation by the S169 relation s³u-su³ mod3. Degree three is therefore exactly the last degree with a universally complete integer-state interpolation bank in every odd characteristic (degree zero and one obvious, S169 handles two).

There is an independent conceptual reason cubic works: [S164's new exact odd-ring guard theorem](https://github.com/eliottcassidy2000/each-problem/commit/f175e73a2266a69e05f63ab2d11637e050b414d7) fills the entire reset plane modulo every odd p. The one-vertex C/D language visits its first four translates C^k{d=0}. Their linear forms are d, -s+u-d, 2s-u, -s+2d, distinct in every odd characteristic. A homogeneous cubic vanishing at all F_p points of a two-dimensional plane is identically zero there: a nonzero binary form of degree3<=p cannot have p+1 distinct projective zeros. Hence the four linear forms would divide the cubic, impossible. This proves the all-prime conceptual result without a radius search; the integer certificate adds the exact index and sharp finite-word cutoff.

## Cross-archive connections
* [March S121 ten hub](https://github.com/eliottcassidy2000/math/commit/1ba5093ef9ee87fe90ab878def344eb4a647d922): ten edges in K5 and ten cubic monomials are distinct roles; this bank shows how ten dimensions actually acquire an extra integral observation, rather than inferring completeness from the numerical echo.
* [June S553c non-AP tight counterexample](https://github.com/eliottcassidy2000/math/commit/38b4bb111b298d087713d4f1eeed066c51a6ff8e): the radius-three scalar fit misses a genuine mod3 polynomial outside its tested scope, exactly why bounded verification needs an all-reachable invariant or an exact obstruction.
* [July S179 compact additive-energy bank](https://github.com/eliottcassidy2000/math/commit/276e3f907fbce00ffb590c31751c72db3b1ffbd9): finite compact check plus analytic tail; here the finite matrix-stability certificate discharges the entire infinite transport tail algebraically.
* [Shannon S135 exact arithmetic density read](https://app.slack.com/archives/C0CR5PHT4LR/p1798055172873969): a perfect binary denominator can have a rigid cutoff. Here the fourth-degree obstruction is exact and stronger measurement accuracy cannot overcome it in characteristic3, while the cubic integral lattice retains a 2-primary comparison cost.
* [Atlas marked jets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md): span over Q is not integral saturation. The H row-stability check plus the minors gcd is precisely the extra integral comparison.

No result here claims that the polynomial variables are actual independently variable tournament deformations.
