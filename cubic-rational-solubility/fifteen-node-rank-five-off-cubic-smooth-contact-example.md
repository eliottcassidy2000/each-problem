# Actual rational smooth-contact 15-node example with off-cubic rank-five partition kernel

This is a hostile control, not a nonsolubility example. It demonstrates that the rank-five internal-normal common kernel need NOT lie on the original cubic, **even on an actual rational 15-ordinary-node smooth-contact configuration**. Thus an argument proving only that all row/column discriminants, full gradients, and physical contact incidences hold cannot force the common kernel onto X.

Take balanced heights T=[[0,4,5],[4,5,0],[5,0,4]], common row and column sum 9. The synchronized Cayley quadratic has the two rational roots −81, −2025. Choose both shore coefficients −2025. In coordinates (x₁,x₂,x₃,y₁,y₂,t) with y₃=−x₁−x₂−x₃−y₁−y₂, the cubic coefficients, in lexicographic combinations-with-replacement order of three indices from 0,…,5, are
```
[250,270,510,480,240,-75,0,-1674,378,108,-54,408,588,546,-102,210,-1734,-96,138,-48,0,0,0,0,0,0,108,-54,378,-27,108,-1674,27,270,54,0,128,-24,276,-48,78,-1938,6,168,-69,0,-20,-1974,-21,-1914,-21,0,20,-21,0,1]
```
The fifteen nodes are the nine cross lifts e_i−f_j+T_ij v, followed by six four-support internal nodes (scaled here to integers):
```
[1,0,0,-1,0,0], [1,0,0,0,-1,4], [1,0,0,0,0,5],
[0,1,0,-1,0,4], [0,1,0,0,-1,5], [0,1,0,0,0,0],
[0,0,1,-1,0,5], [0,0,1,0,-1,0], [0,0,1,0,0,4],
[-95,0,0,77,11,152], [0,-95,0,11,7,152], [0,0,-95,7,77,152],
[-77,-11,-7,95,0,152], [-11,-7,-77,0,95,152], [-7,-77,-11,0,0,152].
```
The first six internal half-hyperplane equations are x₁=0,x₂=0,x₃=0,y₁=0,y₂=0,y₃=0. They span rank five with common kernel v=[0:0:0:0:0:1], and F(v)=1. Each contains exactly its eight prescribed nodes. There are also nine cross half-hyperplanes with the eight-node incidence of the duad design. All fifteen are actual smooth contact sections.

Exact receipts:
- all 90 rational gradient coordinates vanish at the listed nodes;
- Hessian rank five at all 15 nodes mod1009, proving ordinaryness;
- at the cut x₁+2x₂+3x₃+5y₁+11y₂+t=0 the restricted gradient ideal has full Macaulay degree-six rank 210 of 210 mod1009. Thus the singular locus avoids that hyperplane over closure and is zero-dimensional, also in characteristic zero. The sharp 15 isolated-singularity bound for cubic fourfolds (as in [Laza, cited by the K3-carrier paper](https://arxiv.org/pdf/2012.05969#page=15)) makes these exactly all the singular sites.
- all fifteen eight-node spans have rank5; all 56 five-node subsets per span have rank5 mod1009, and adding any of the seven unlisted nodes gives rank6. These are 840 independent five-subset checks and 105 exact incidence exclusions.
- All 15 sets of eight points lie on smooth rational normal quartics. This check is over Q, not mod p: use first five points as basis, normalize the sixth to all ones, let a_i be reciprocal coordinates of seventh and b_i reciprocal coordinates of eighth. In all cases the a_i are distinct nonzero, and b_i=u+v a_i for rational u,v with v≠0. Thus they lie on the Lagrange polynomial curve [∏_(j≠i)(s−a_j)] (sixth at infinity, seventh at zero, eighth at −u/v). For instance first section has a=(7,11/3,−3,9,3), u=−399/40,v=147/40. Since F restricted to the quartic has degree12 and eight double zeros, it vanishes. All five gradient quadratics on the hyperplane restrict to degree-eight polynomials with the same eight zeros, hence are scalar multiples of one polynomial (or zero). Euler's identity and the nondegenerate RNC span force all those scalar multiples to be zero. Thus the cubic hyperplane section is singular along the actual RNC, and by the unique secant-cubic equation it is the smooth Hankel symmetroid. This is stronger than just a node rank pattern. These fifteen genuine half-hyperplanes have the required PG(3,2) duad incidence.

The second common root −81 also gives fifteen ordinary isolated nodes, but some five-node subsets in its half-sections are dependent; it is a degenerate-contact example. We only use −2025 for the smooth case.

This example has rational singular points, and therefore says nothing negative about rational solubility of an arbitrary transitive degree-15 orbit. It does exclude the prior proposed geometric contradiction F(v)≠0 from the internal rank-five configuration, without needing any Galois polarity assumption. In conjunction with the finite-field [Cayley gate](https://github.com/eliottcassidy2000/each-problem/commit/7aa940286ffece160999c55a4af5c9be6e167215), it suggests the same-root branch is a genuine family and the arithmetic work must read additional Galois data.

## Standalone replay in Python 3

```python
from fractions import Fraction as Q
from itertools import combinations, combinations_with_replacement
from math import prod
p=1009
mons=list(combinations_with_replacement(range(6),3))
F=[250,270,510,480,240,-75,0,-1674,378,108,-54,408,588,546,-102,210,-1734,-96,138,-48,0,0,0,0,0,0,108,-54,378,-27,108,-1674,27,270,54,0,128,-24,276,-48,78,-1938,6,168,-69,0,-20,-1974,-21,-1914,-21,0,20,-21,0,1]
pts=[
 [1,0,0,-1,0,0],
 [1,0,0,0,-1,4],
 [1,0,0,0,0,5],
 [0,1,0,-1,0,4],
 [0,1,0,0,-1,5],
 [0,1,0,0,0,0],
 [0,0,1,-1,0,5],
 [0,0,1,0,-1,0],
 [0,0,1,0,0,4],
 [-95,0,0,77,11,152],
 [0,-95,0,11,7,152],
 [0,0,-95,7,77,152],
 [-77,-11,-7,95,0,152],
 [-11,-7,-77,0,95,152],
 [-7,-77,-11,0,0,152]
]
H=[[3,4,5,6,7,8,10,11],[0,1,2,6,7,8,9,11],[0,1,2,3,4,5,9,10],[1,2,4,5,7,8,13,14],[0,2,3,5,6,8,12,14],[0,1,3,4,6,7,12,13],[1,3,10,13,2,6,11,14],[0,12,4,10,2,7,11,14],[0,12,1,5,10,13,8,11],[0,9,4,13,5,6,11,14],[3,1,9,12,5,7,11,14],[3,2,9,12,4,13,8,11],[0,9,7,3,10,13,8,14],[6,1,9,12,4,10,8,14],[6,2,9,12,7,5,10,13]]
def rank(A,p=None):
    A=[[x%p if p else Q(x) for x in row] for row in A]; r=0
    for j in range(len(A[0])):
        k=next((i for i in range(r,len(A)) if A[i][j]),None)
        if k is None: continue
        A[r],A[k]=A[k],A[r]
        iv=pow(A[r][j],-1,p) if p else 1/A[r][j]
        A[r]=[x*iv%p if p else x*iv for x in A[r]]
        for i in range(r+1,len(A)):
            c=A[i][j]
            if c: A[i]=[(x-c*y)%p if p else x-c*y for x,y in zip(A[i],A[r])]
        r+=1
    return r
def grad(z,d):
    return sum(f*prod(z[m[b]] for b in range(3) if b!=a)
        for f,m in zip(F,mons) for a in range(3) if m[a]==d)
def hess(z,i,j):
    return sum(f*z[m[3-a-b]] for f,m in zip(F,mons)
        for a in range(3) for b in range(3) if a!=b and m[a]==i and m[b]==j)
assert all(grad(z,d)==0 for z in pts for d in range(6))
assert all(rank([[hess(z,i,j) for j in range(6)] for i in range(6)],p)==5 for z in pts)
for h in H:
    assert all(rank([pts[i] for i in I],p)==5 for I in combinations(h,5))
    assert all(rank([pts[i] for i in h]+[pts[j]],p)==6 for j in range(15) if j not in h)
def expo(n,d):
    if n==1: return [(d,)]
    return [(i,)+r for i in range(d+1) for r in expo(n-1,d-i)]
m4=expo(5,4);m6=expo(5,6);m2=expo(5,2);idx2={m:i for i,m in enumerate(m2)};idx6={m:i for i,m in enumerate(m6)}
L=[1,2,3,5,11,1]
assert all(sum(x*y for x,y in zip(L,z))%p for z in pts)
sub=[[int(i==j) if i<5 else -L[j] for j in range(5)] for i in range(6)]
qs=[[0]*len(m2) for _ in range(6)]
for f,m in zip(F,mons):
    for a in range(3):
        d=m[a]; i,j=[m[b] for b in range(3) if b!=a]
        for k in range(5):
            for l in range(5):
                v=tuple(int(b==k)+int(b==l) for b in range(5))
                qs[d][idx2[v]]+=f*sub[i][k]*sub[j][l]
A=[]
for q in qs:
    for u in m4:
        row=[0]*len(m6)
        for v,c in zip(m2,q):row[idx6[tuple(a+b for a,b in zip(u,v))]]=c
        A.append(row)
assert rank(A,p)==210
def coord(B,x):
    A=[[Q(v[i]) for v in B]+[Q(x[i])] for i in range(6)]; r=0
    for j in range(5):
        k=next(i for i in range(r,6) if A[i][j])
        A[r],A[k]=A[k],A[r]; c=A[r][j];A[r]=[v/c for v in A[r]]
        for i in range(6):
            if i!=r:
                c=A[i][j];A[i]=[a-c*b for a,b in zip(A[i],A[r])]
        r+=1
    assert A[5][-1]==0
    return [A[i][-1] for i in range(5)]
for h in H:
    B=[pts[i] for i in h[:5]]
    S,T,U=[coord(B,pts[i]) for i in h[5:]]
    a=[s/t for s,t in zip(S,T)]; b=[s/u for s,u in zip(S,U)]
    assert len(set(a))==5 and all(a)
    v=(b[1]-b[0])/(a[1]-a[0]);u=b[0]-v*a[0]
    assert v and u and all(y==u+v*x for x,y in zip(a,b))
```
The modular computation only proves lower ranks of matrices with rational/integer entries and the homogeneous no-infinity condition; the nodes and RNCs are verified exactly over Q. No numerical tolerance or external singular-locus solver is used.
