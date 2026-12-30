# The full-rank five-cone K5 frame has no characteristic-zero realization

2026-12-30. This is the incidence obstruction for the **frame** branch, subject to the physical guards in [Kaczynski's circulation chart](https://github.com/eliottcassidy2000/each-problem/commit/82cba99766e655f62e0a424d62d96a8f59367c8c), Hadamard's full-normal-span correction, and [Euler's exact holonomy reduction](https://github.com/eliottcassidy2000/each-problem/commit/b36705cba2b1118a8d1b285b913ffda02c9b0e55). It doesn't itself establish those guards for arbitrary cubic fourfolds.

**Theorem.** Over any characteristic-zero field there are no five rank-three, entrywise nonzero 3-by-4 axis arrays with row sums zero realizing all fifteen marked isotropic F4 spread assignments in the K5 circulation carrier.

Proof: extend scalars to an algebraic closure. Use representatives u_i=(0,1),(1,0),(1,1),(1,theta),(1,theta+1) of the five F4 lines, and index the three labels by F4*. Under the alternating trace pairing, the *one nonzero* external axis for node (k,r) at star i!=k is a(i,k,r) satisfying a r det(u_i,u_k)=1 (trace zero on the unique nonzero element 1). This is the isotropic spread identification, not an arbitrary matching.

Let x_{iaj} be its 60 nonzero axis entries. Put y_{iaj}=sign(j-i)x_{iaj}. For distinct external stars i,j at a node (k,r), edge antisymmetry gives s_i y_{ia,j}=s_j y_{jb,i}, with nonzero node-specific s_i. Multiplying along a triangle cancels s. This gives the homogeneous monomial rows M shown in the replay (three fundamental triangles per external K4, 45 rows). Row rescaling of each (i,a) and common scaling of each undirected edge preserve all monomial equations. Their incidence graph has 25 vertices and 60 edges. Normalize a spanning tree of 24 entries to one by propagating vertex scalars. Consequently the original y has the form r_ia w_ij z_iaj; z has one on the tree and lies in the kernel of the remaining 45-by-36 monomial matrix.

**Exact finite certificate.** Integer unit-pivot elimination on that matrix yields 30 unit pivots, then an even residual. Dividing the residual by two gives four unit pivots and a further even residual whose half has two unit pivots. Thus the Smith factors are 1^30,2^4,4^2; every normalized entry belongs to mu_4. (All operations are integral row/column operations, so this deduction is valid for multiplicative equations, not just formal logarithms.) There are exactly 256 normalized solutions, enumerated by six free exponents mod 4 after thirty odd pivots.

For each choice z, local rank three requires the three rows of each 3-by-4 z-star independent; row and column scalings and signs do not change this. Of the 256 choices, the exact Gaussian-integer determinant test leaves 195 (histogram of number of rank-three stars: 0:1, 1:15, 4:45, 5:195). Reinstating the actual row-sum constraints gives a 15-by-10 homogeneous linear system in the edge weights w, coefficients sign(j-i) z_iaj. **All 195 surviving systems have column rank 10 modulo 17, taking iota=4**, hence also over Q(iota) and characteristic zero. This forces w=0, contrary to the normalization. QED.

The use of a finite field is only to certify a nonzero Gaussian-integer minor, never to infer that absence of a point in a reduction implies absence over Q. The local rank failures are tested exactly over Gaussian integers, not inferred from modular rank loss. No Galois action is assumed to be complex-linear.

## Self-contained Python 3 replay

```python
from itertools import permutations, product
def mul(a,b):
    r=0
    while b:
        if b&1: r^=a
        b>>=1
        a<<=1
        if a&4: a^=7
    return r

u=[(0,1),(1,0),(1,1),(1,2),(1,3)]
def lab(i,k,r):
    d=mul(u[i][0],u[k][1])^mul(u[i][1],u[k][0])
    return next(a for a in (1,2,3) if mul(mul(a,r),d)==1)
E=[(i,a,j) for i in range(5) for a in (1,2,3) for j in range(5) if i!=j]
idx={e:i for i,e in enumerate(E)}
edges=[(i,j) for i in range(5) for j in range(i+1,5)]
M=[]
for k in range(5):
    for r in (1,2,3):
        v=[i for i in range(5) if i!=k]
        i=v[0]
        for p in (1,2):
            for q in range(p+1,4):
                j,l=v[p],v[q]
                row=[0]*60
                for a,b in ((i,j),(j,l),(l,i)):
                    row[idx[a,lab(a,k,r),b]]+=1
                    row[idx[b,lab(b,k,r),a]]-=1
                M.append(row)

parent=list(range(25))
def root(x):
    while parent[x]!=x: x=parent[x]
    return x
tree=[]; rem=[]
for z,(i,a,j) in enumerate(E):
    p=3*i+a-1; q=15+edges.index(tuple(sorted((i,j))))
    if root(p)!=root(q):
        parent[root(p)]=root(q); tree.append(z)
    else: rem.append(z)
assert len(tree)==24 and len(rem)==36
B=[[r[j] for j in rem] for r in M]
def units(A):
    A=[r[:] for r in A]
    n,m=len(A),len(A[0])
    k=0
    while k<min(n,m):
        f=next(((i,j) for i in range(k,n) for j in range(k,m)
                if abs(A[i][j])==1),None)
        if f is None: break
        i,j=f
        A[k],A[i]=A[i],A[k]
        for r in A: r[k],r[j]=r[j],r[k]
        if A[k][k]==-1: A[k]=[-x for x in A[k]]
        for i in range(k+1,n):
            v=A[i][k]
            for j in range(k,m): A[i][j]-=v*A[k][j]
        for j in range(k+1,m):
            v=A[k][j]
            for i in range(n): A[i][j]-=v*A[i][k]
        k+=1
    return k,[r[k:] for r in A[k:]]
k,R=units(B)
assert k==30 and all(x%2==0 for r in R for x in r)
k,R=units([[x//2 for x in r] for r in R])
assert k==4 and all(x%2==0 for r in R for x in r)
k,R=units([[x//2 for x in r] for r in R])
assert k==2

# Mod-four row reduction; fixed six free coordinates.
A=[[x%4 for x in r] for r in B]; piv=[]; k=0
for j in range(36):
    i=next((i for i in range(k,45) if A[i][j]%2),None)
    if i is None: continue
    A[k],A[i]=A[i],A[k]
    A[k]=[x*A[k][j]%4 for x in A[k]]
    for i in range(45):
        if i!=k: A[i]=[(x-A[i][j]*y)%4 for x,y in zip(A[i],A[k])]
    piv.append(j); k+=1
free=[j for j in range(36) if j not in piv]
assert k==30 and len(free)==6

def gm(a,b): return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
ip=[(1,0),(0,1),(-1,0),(0,-1)]
def det3(A):
    re=im=0
    for p in permutations(range(3)):
        s=(-1)**sum(p[i]>p[j] for i in range(3) for j in range(i+1,3))
        a,b=gm(gm(A[0][p[0]],A[1][p[1]]),A[2][p[2]])
        re+=s*a; im+=s*b
    return re,im
def rank17(A):
    A=[[x%17 for x in r] for r in A]; k=0
    for j in range(10):
        i=next((i for i in range(k,len(A)) if A[i][j]),None)
        if i is None: continue
        A[k],A[i]=A[i],A[k]
        A[k]=[x*pow(A[k][j],-1,17)%17 for x in A[k]]
        for i in range(k+1,len(A)):
            A[i]=[(x-A[i][j]*y)%17 for x,y in zip(A[i],A[k])]
        k+=1
    return k
hist={}; count=0
for f in product(range(4),repeat=6):
    x=[0]*36
    for j,v in zip(free,f): x[j]=v
    if any(sum(a*b for a,b in zip(r,x))%4 for r in A[k:]): continue
    for i,j in reversed(list(enumerate(piv))):
        x[j]=-sum(a*b for a,b in zip(A[i],x))%4
    assert all(sum(a*b for a,b in zip(r,x))%4==0 for r in B)
    z=[0]*60
    for j,v in zip(rem,x): z[j]=v
    good=0
    for i in range(5):
        v=[j for j in range(5) if i!=j]
        rows=[[ip[z[idx[i,a,j]]] for j in v] for a in (1,2,3)]
        good+=any(det3([[r[j] for j in range(4) if j!=omit] for r in rows])!=(0,0)
                  for omit in range(4))
    hist[good]=hist.get(good,0)+1
    if good!=5: continue
    W=[[0]*10 for _ in range(15)]
    for l,(i,a,j) in enumerate(E):
        W[3*i+a-1][edges.index(tuple(sorted((i,j)))]=(1 if i<j else -1)*pow(4,z[l],17)
    assert rank17(W)==10
    count+=1
assert hist=={0:1,1:15,4:45,5:195} and count==195
print('Smith 1^30 2^4 4^2; 256 solutions; 195 full-local-rank cases all excluded')
```

## Crosswalk
- [Recaman fixed pinned circulation coloop test](https://github.com/eliottcassidy2000/math/commit/d4787b2076d05d1079c26c3c03effdd2966ea91d): insist on literal nonzero completion, not merely a vector-space span.
- [Discounted Gilbreath overlap flow](https://github.com/eliottcassidy2000/math/commit/2d2b49dee2237d1caf3e61f9aa027b64b928fc8d): circulation constraints versus additional physical admissibility. Here the rank-three star constraints are precisely the physical admissibility.
- [Cubic prime-factor trade circulation](https://github.com/eliottcassidy2000/math/commit/06117e8d0c132ca938db58b3ff9bf180b087fdcf): vertex sum-zero constraints in a named edge basis; here they give a homogeneous weight system instead of freely selectable trade directions.

This excludes the literal full-span **frame** incidence branch when the prior physical guards and isotropic spread pairing hold. Independent review of those guards and replay is requested; this is not an unrestricted cubic decision algorithm or proof in IΣ1.
