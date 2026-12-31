# Permanent nonlattice obstruction in the strict Hamilton-gradient poset

Source: [Opus S239](https://github.com/eliottcassidy2000/math/commit/593eee73dc25d7bd18775fe10abfe313c9bc5067), actual `04-computation/gn_quotientope_bruhat_s239.py`. The reported n=7 return to lattice status was not a computation: the pair-test loop is guarded by `if mid <= 100`, but the seven-site quotient has 272 vertices, so the initialized true flag is printed unchanged. Also, missing joins skip the meet test at small orders.

## Theorem
Let P_n be the strict H-increasing reachability poset of the simple tournament one-arc reversal graph modulo relabeling and converse, where H counts directed Hamilton paths. P_n is a lattice exactly for n≤4 (positive n), a meet semilattice but not a lattice at n=5, and **not a meet semilattice at any n≥6**. This is strict reachability, not reachability allowing H-level moves, nor the score-majorization order.

### Permanent six-site obstruction
Encode a tournament using lexicographic pairs i<j, least significant bit first, 1 for i→j. At n=6, masks a=4,b=9 have H=5, and c=8,d=10 have H=9. All four comparabilities are single arc flips modulo relabeling/converse, by flipping:
- 4→8: (3,4); 4→10: (2,4).
- 9→8: (0,1); 9→10: (1,2).

The canonical checks are reproduced by the code below. The ordered SCC sizes of 4 and 9 are (1,1,4) and (1,4,1). The two upper boards each have sizes (1,5); their 5-site strong pieces have internal score multiset (1,1,2,3,3), but the unique score-2 vertex beats score multiset (1,1) for 8 and (1,3) for 10. Hence they are not isomorphic. All four boards remain distinct after prepending any number k≥0 of transitive source vertices. For the lower pair, sizes (1 repeated k+2,4) and (1 repeated k+1,4,1) differ even under reversal; for upper pair a nonempty singleton prefix and final size 5 preclude converse identification, and the internal score mark distinguishes them. Hamilton counts multiply over the ordered SCCs, so all four H values and all four flip witnesses persist.

Rédei parity gives odd H. H=7 is globally impossible: since a Hamilton path visits SCCs in the forced order, H factors over them, so one strong component would need H=7. Camion's theorem gives at least s Hamilton paths in a strong s-vertex component, by cutting each edge of a Hamilton cycle. Thus s≤7. The finite replay below enumerates every Hamilton-spine chart through seven sites and finds H=7 nowhere. In particular no H value strictly between 5 and 9 occurs. Any greatest lower bound of the two upper boards would have to dominate both distinct H=5 classes, requiring H>5. It cannot have H=9 because the upper boards are distinct and strict order increases H. The gap proves nonexistence at every n≥6. No claim about join-semiltattice status for all n≥6 is needed.

Ordinary classical inputs: Rédei's parity theorem (see Stanley's [Rédei symmetric-function theorem](https://math.mit.edu/~rstan/transparencies/iceca.pdf)), Camion's 1959 Hamilton cycle theorem (also [Soroker's alternate proof](https://doi.org/10.1016/0196-6774(88)90042-9)). The finite seven-site exclusion is independently verified here, not a new discovery of the missing value.

## Exact repaired census
No join, multiple minimal upper bounds, no meet, multiple maximal lower bounds are counted independently, rather than stopping after a failed join. Edge count excludes loops/duplicates but includes level edges; covers use strict edges only. Nongraded means a vertex has different shortest and longest saturated chain lengths from the unique minimum.
```text
n   vertices edges covers  noJ multiJ noM multiM  nongraded
3 2 1 1 0 0 0 0 0
4 3 3 2 0 0 0 0 0
5 10 21 11 1 0 0 0 0
6 34 143 59 13 38 0 36 20
7 272 2123 794 225 6330 0 6126 245
```
n=5's two H=15 maxima have masks 40,76 and no common upper bound, yet every pair has a unique meet. Thus 1–4 yes, 5 no, all larger no; no period-four or parity oscillation. At n=7 there are eight strict local maxima (mask,H): (4640,123), (8992,135), (5680,159), (9520,159), (9521,159), (22066,171), (17976,175), (85298,189). Only one attains global H=189. The shortest/longest saturated chain lengths to that maximum are 13 and 38, so H is an increasing height, not a rank function, and the poset is not graded. An additional n=7 witness to missing meet: masks 4 and 151 (H=5,9) have maximal common lower masks 2 and 5 (H=3 each).

## Replay (Python 3; no external graph software)
```python
from itertools import combinations, permutations
from collections import deque
def h(n,b):
    P=list(combinations(range(n),2)); A=[[0]*n for _ in range(n)]
    for k,(i,j) in enumerate(P):
        A[i][j]=(b>>k)&1; A[j][i]=1-A[i][j]
    D=[[0]*n for _ in range(1<<n)]
    for i in range(n): D[1<<i][i]=1
    for S in range(1,1<<n):
        for i,v in enumerate(D[S]):
            if v:
                for j in range(n):
                    if not (S>>j)&1 and A[i][j]: D[S|1<<j][j]+=v
    return sum(D[-1])
def canon(n,b):
    P=list(combinations(range(n),2)); I={e:k for k,e in enumerate(P)}
    def perm(p):
        return sum((((b>>I[tuple(sorted((p[i],p[j])))])&1)^(p[i]>p[j]))<<k
                   for k,(i,j) in enumerate(P))
    M=(1<<len(P))-1
    return min(min(x,x^M) for x in map(perm,permutations(range(n))))
for a,b,e in [(4,8,(3,4)),(4,10,(2,4)),(9,8,(0,1)),(9,10,(1,2))]:
    P=list(combinations(range(6),2))
    assert (h(6,a),h(6,b))==(5,9)
    assert canon(6,a^(1<<P.index(e)))==b
for n in range(1,8):
    P=list(combinations(range(n),2))
    base=sum(1<<k for k,(i,j) in enumerate(P) if j==i+1)
    free=[k for k,(i,j) in enumerate(P) if j!=i+1]
    for code in range(1<<len(free)):
        b=base+sum(((code>>i)&1)<<k for i,k in enumerate(free))
        assert h(n,b)!=7
def census(n):
    P=list(combinations(range(n),2)); m=len(P); N=1<<m
    # Adjacent swaps and converse generate the full quotient.
    I={e:k for k,e in enumerate(P)}
    maps=[]
    for k in range(n-1):
        p=list(range(n)); p[k],p[k+1]=p[k+1],p[k]
        J=[I[tuple(sorted((p[i],p[j])))] for i,j in P]
        tables=[[sum(((z>>q)&1)<<J[7*c+q]
                     for q in range(min(7,m-7*c))) for z in range(128)]
                for c in range((m+6)//7)]
        maps.append((1<<I[k,k+1],tables))
    def moves(b):
        yield b^(N-1)
        for t,tab in maps:
            yield t ^ sum(T[(b>>(7*c))&127] for c,T in enumerate(tab))
    lab=[-1]*N; R=[]
    for b in range(N):
        if lab[b]>=0: continue
        j=len(R); R.append(b); lab[b]=j; Q=deque([b])
        while Q:
            a=Q.popleft()
            for z in moves(a):
                if lab[z]<0: lab[z]=j; Q.append(z)
    H=[h(n,b) for b in R]; V=len(R)
    E={tuple(sorted((i,lab[b^(1<<k)]))) for i,b in enumerate(R)
       for k in range(m) if i!=lab[b^(1<<k)]}
    up=[set() for _ in R]; dn=[set() for _ in R]
    for i,j in E:
        if H[i]>H[j]: i,j=j,i
        if H[i]<H[j]: up[i].add(j); dn[j].add(i)
    order=sorted(range(V),key=H.__getitem__)
    U=[{i} for i in range(V)]; D=[{i} for i in range(V)]
    for i in order:
        for j in dn[i]: D[i]|=D[j]
    for i in reversed(order):
        for j in up[i]: U[i]|=U[j]
    C=[0]*4
    for i,j in combinations(range(V),2):
        u=U[i]&U[j]; d=D[i]&D[j]
        mins=[k for k in u if not (D[k]&u)-{k}]
        maxs=[k for k in d if not (U[k]&d)-{k}]
        for z,S in [(0,mins),(2,maxs)]:
            if len(S)!=1: C[z+int(len(S)>1)]+=1
    pred=[set() for _ in R]
    for i in range(V):
        for j in up[i]:
            if not any(j in U[k] for k in up[i]-{j}): pred[j].add(i)
    lo=[0]*V; hi=[0]*V
    for i in order:
        if pred[i]: lo[i]=1+min(lo[j] for j in pred[i]); hi[i]=1+max(hi[j] for j in pred[i])
    return V,len(E),sum(map(len,pred)),C,sum(a!=b for a,b in zip(lo,hi))
for n in range(3,8): print(n,census(n))
```
Independent JS replay used equivalent orbit traversal and exact integer subset DP; 33,868 spine charts through n=7 plus 2,131,016 physical masks n=3..7. (Counts of boards can be recomputed from the loops.) 

## Connections and limits
The earlier [critical ordinal cut factorization](https://github.com/eliottcassidy2000/each-problem/commit/26ac35ed2bcffc88e57b4c3a742448ca39584592) says opening a long return increases H; here retaining all cuts allows the obstruction to grow without changing H. [Marked score versus inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), and [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) separate strict count gaps from actual geometric incidence. A missing meet in the Hamilton read does not imply the score-majorization poset fails to be a lattice; nor does it settle Chan–Pak. 
