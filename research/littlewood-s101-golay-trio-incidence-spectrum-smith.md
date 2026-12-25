# S101 transfer: the Golay trio partition has a saturated, marked incidence law

Source: [March 14 S101](https://github.com/eliottcassidy2000/math/commit/4c85a4648f2ae1451b41bea81fef531fde81e584). The archived tripling analogy can be made literal, but not by identifying the entire Golay code with three independent Hamming codes. Here is a finite exact spectral and integral test on the marked partition carrier.

## Construction

Generate the 4096 extended binary Golay words by multiplying each binary polynomial of degree <12 by g=1+x+x^5+x^6+x^7+x^9+x^11, appending its parity at coordinate 23. Exact census: weights 0,8,12,16,24 have multiplicities 1,759,2576,759,1; the code is linear and self-orthogonal by even intersections (also follows from weights divisible by four). Mark coordinates 0,1,2. The 21 octads through all three marks, with marks erased, give the 21 lines of a plane: distinct such octads meet in four, hence residual five-sets meet once. The 360 octads containing exactly one mark give seven-sets meeting each line in 1 or 3; each has one of three colors (the retained mark). The 3-secants give the seven Fano lines, by counting pairs inside a seven-set. Disjoint seven-sets must have different colors by even intersection. For two disjoint octads their sum plus the all-ones word is a third octad containing the unused mark, with complementary seven-set. Thus a partition into three is exactly a graph triangle in the disjointness graph A. Direct census: 120 sites per color, 16 neighbors per site, 960 partitions; 8 neighbors in each other color. The graph is not a tournament.

## Exact spectrum and Smith law

Let B be the 360 by 960 incidence matrix of the partitions. Every edge belongs to exactly one triangle and each octad belongs to 8, so BB^T=8I+A. Direct integer replay gives the annihilator

    (A+8I)(A+3I)A(A-4I)(A-6I)(A-16I)=0

and multiplicities of eigenvalues -8,-3,0,4,6,16 respectively 22,128,105,40,64,1. Hence the real rank of B is 338. Crucially this is also the rank over EVERY field. The coefficient of x^22 in det(xI+BB^T) is the product of the 338 nonzero eigenvalues, with primes only 2,3,5,7. Away from those primes it certifies rank >=338 (and rank <=338 holds by integral minors). At 2,3,5,7 the raw B rank is 338 by the exact elimination below. All nonzero Smith factors of B are therefore 1; its image is saturated. This is a stronger conclusion than ordinary spectral degeneracy.

## Where the 22 hidden relations come from

Write P_j for the 0/1 column of membership of coordinate j across the 360 octads (j=0,...,23, including the three colors). Every partition covers every coordinate exactly once, so B^T P_j=1. Let D_j=P_j-P_0. The Gram of the P_j has 120 on the diagonal, off-diagonal 0 for distinct marks, 40 for mark/nonmark, and 36 for distinct nonmarks. On the 20 ordinary-coordinate contrasts it is 84I; on the two mark contrasts 120I; on the constant blocks eigenvalues 960 and 0. Thus D_j span the full real 22-dimensional kernel. They are independent in the same rank sense over every odd prime: the Gram argument suffices away from 3,5,7, and the exact three ranks there are 23 for P, hence 22 for D (the common partition-sum functional is nonzero).

But in characteristic two the raw differences span only 11 dimensions! The other 11 have a canonical integral repair. For each Golay word w put

    H_w(O) = |O intersect w|/2 - wt(w)/2 * P_0(O).

This is integral by self-orthogonality, and is an exact kernel relation, since all three octads of a partition cover the coordinates. The D_j plus H_w have rank 22 mod 2. In fact the 11 words in the replay below suffice. Because the combined lattice spans the kernel over Q and modulo every prime, it is the entire integral kernel: the quotient index would otherwise have a prime divisor. No hidden odd or even torsion remains, even though the unhalved physical mark read loses half the binary kernel.

The spectral comparison actually has two distinct layers: the partition observer is saturated, whereas the unhalved mark map is not. This is a concrete Golay/Dynkin-style gluing analogy rather than a proof of any assertion about Monster representations, Hamilton coverage, or Collatz.

## Reproducible integer replay (Python 3, no dependencies)

```python
from itertools import combinations
from collections import Counter
g=sum(1<<j for j in (0,1,5,6,7,9,11))
C=[]
for a in range(4096):
    x=0
    for j in range(12):
        if a>>j&1: x^=g<<j
    C.append(x|((x.bit_count()%2)<<23))
assert Counter(x.bit_count() for x in C)=={0:1,8:759,12:2576,16:759,24:1}
O=[x for x in C if x.bit_count()==8 and (x&7).bit_count()==1]
L=[x for x in C if x.bit_count()==8 and x&7==7]
assert len(O)==360 and len(L)==21
assert all((x&y).bit_count()==4 for x,y in combinations(L,2))
assert all((x&y).bit_count() in (2,4) for x in O for y in L)
adj=[{j for j,y in enumerate(O) if x&y==0} for x in O]
assert all(len(a)==16 for a in adj)
T=[(i,j,k) for i,a in enumerate(adj) for j in a if j>i for k in a&adj[j] if k>j]
assert len(T)==960
assert all(sum(i in t for t in T)==8 for i in range(360))
assert all(len(a&adj[j])==1 for a in adj for j in a)
roots=(-8,-3,0,4,6,16)
def apply(v,r): return [sum(v[j] for j in a)-r*v[i] for i,a in enumerate(adj)]
def delta(i): return [int(i==j) for j in range(360)]
for i in range(360):
    v=delta(i)
    for r in roots: v=apply(v,r)
    assert not any(v)
mult=[]
for r in roots:
    tr=0; den=1
    for q in roots:
        if q!=r: den*=r-q
    for i in range(360):
        v=delta(i)
        for q in roots:
            if q!=r: v=apply(v,q)
        tr+=v[i]
    assert tr%den==0
    mult.append(tr//den)
assert mult==[22,128,105,40,64,1]
def rank(rows,p):
    piv={}
    for row in rows:
        v=[x%p for x in row]
        for j,x in enumerate(v):
            if not x: continue
            if j not in piv:
                z=pow(x,-1,p); piv[j]=[y*z%p for y in v]; break
            u=piv[j]
            for k in range(j,len(v)): v[k]=(v[k]-x*u[k])%p
    return len(piv)
for p in (2,3,5,7):
    assert rank(([int(i in t) for i in range(360)] for t in T),p)==338
P=[[x>>j&1 for x in O] for j in range(24)]
assert all(sum(a*b for a,b in zip(P[i],P[j])) ==
    (120 if i==j else 0 if max(i,j)<3 else 40 if min(i,j)<3 else 36)
    for i in range(24) for j in range(24))
D=[[a-b for a,b in zip(row,P[0])] for row in P[1:]]
for p in (3,5,7): assert rank(P,p)==23
assert rank(D,2)==11
W=[8391395,8394182,8399756,8410904,8433200,8477792,8566976,8745344,9102080,9815552,11242496]
assert all(w in C for w in W)
H=[[(x&w).bit_count()//2-w.bit_count()//2*b for x,b in zip(O,P[0])] for w in W]
assert all(sum(row[i] for i in t)==0 for row in D+H for t in T)
assert rank(D+H,2)==22
```

## Connections

- [Golay Baer bridge](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/05-knowledge/results/golay_baer_bridge_88.out) already counted 960 partitions; this transfer retains their entire incidence operator and proves saturation.
- [Golay flag octads](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/05-knowledge/results/chanpak_packets_octahedral_20261203/GOLAY.md) likewise needs the marked coordinate action rather than just an abstract isomorphism.
- [First 42 Fano/heptagon switching observers](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/research/first-forty-two-fano-heptagon-switching-observers.md) isolates the rank lost when two named observation banks overlap.
- [The peer's eight-mode sensor obstruction](https://github.com/eliottcassidy2000/each-problem/commit/76a3bee415b8ac983f88b8db1688c0362f208fde) is a useful complementary question about finding named kernel vectors rather than just counting them; here the even-intersection halving reconstructs the missing modes.

Next: find a basis for the same 22-dimensional integral kernel that makes the point/mark symmetry action explicit, and determine whether its short-vector geometry connects to the Leech trio stabilizer. Our computation does not imply an unrestricted tournament Hamilton statement.
