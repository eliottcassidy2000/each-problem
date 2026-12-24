# Strong order 16 fills the missing incidence-signature collision

Weil lap 221/5415; index4866 Oct23 S38. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session38_incidence_ports_electrical_20261023/SYNTHESIS.md) explicitly left **strong order16** unresolved. Its exact outgoing incidence signature E, with row entries (c_head,c_edge), has strong H-distinguishing collisions at 15 and ≥17 but the old cyclic extension needs two new vertices. This fills the gap, preserving even more than E.

## Explicit witness

Take two regular circulants on Z/15 with outgoing differences
S={3,8,9,10,11,13,14},
R={1,3,4,8,9,10,13}.
Adjoin vertex 15 with sole outgoing arc 15→0; every other old vertex points into 15. Both circulants contain an oriented spanning cycle (−1 in S, +1 in R), so are strong; the new vertex has an outgoing and an incoming arc to the strong old board. Thus both resulting 16-tournaments are strong.

Rows (bit j means arc to j):
A=[28424,56849,48163,63558,61581,57627,49719,33903,35038,37308,41848,50928,36321,39874,46980,1]
B=[10010,52788,40041,47314,61860,58185,50835,36135,39502,46236,59704,53873,42211,51654,37773,1]
Their Hamiltonian path counts by exact subset propagation are
    H(A)=521763745, H(B)=521386057, difference 377688.
Both have 147 cyclic triples. Direct triangle enumeration gives identical E signatures, with 16 sorted rows:
```
28:3,28:3,28:4,28:4,29:4,29:5,35:5,7:0
28:3,28:3,28:4,28:5,29:4,29:4,35:5,7:0
28:3,28:3,28:4,29:4,29:5,29:5,35:4,7:0
28:3,28:4,28:4,28:4,28:5,29:3,29:5,7:1
28:3,28:4,28:4,28:5,28:5,29:3,29:4,7:1
28:3,28:4,28:4,28:5,29:3,29:4,29:5,7:1
28:3,28:4,28:5,28:5,29:3,29:4,29:4,7:1
28:3,28:4,28:5,28:5,29:3,29:4,29:4,7:1
28:3,28:4,28:5,29:3,29:4,29:4,29:5,7:1
28:3,28:4,29:4,29:4,29:5,29:5,35:3,7:0
28:3,28:5,28:5,29:3,29:4,29:4,35:4,7:0
28:4,28:4,28:5,29:3,29:3,29:4,29:5,7:1
28:4,28:4,28:5,29:3,29:3,29:5,35:4,7:0
28:4,28:4,29:3,29:4,29:5,29:5,35:3,7:0
29:4,29:4,29:5,29:5,29:5,29:6,29:6
35:7
```
In fact E of their converses agrees too. The entire transitive-subset polynomial is the same
    1+16z+120z²+413z³+618z⁴+381z⁵+92z⁶+10z⁷.
Even the **joint** multiset per vertex consisting of its E row, its complete out-neighborhood transitive-subset polynomial and its complete in-neighborhood transitive-subset polynomial agrees. (That detailed joint statement is for the original orientation, not its converse.) Thus no arbitrary decoder using those data can recover H.

Combined with S38's established strong seed at15 and strong extensions at every n≥17, the exact incidence signature with the original transitive profiles fails to determine H within STRONG tournaments at **every n≥15**, with no skipped order. We do not claim that 15 is minimal for this signature, that the stronger jointly paired profile is invariant under every old extension, or that these are alternative native metagraph wirings.

## Search scope and deterministic replay

The inherited two S38 circulant seeds themselves do NOT have equal E after ANY nontrivial single-vertex extension, checking all 2,190 rotation representatives per seed. Instead use all 16 affine-multiplier representatives of circulant difference sets on Z/15, each with 2,190 extension masks up to rotation (exclude empty and full). Thus 35,040 literal extensions were computed, 30,964 signature keys. Against the first representative for each key there are 60 hits comparing distinct base-support representative indices, and all 60 have differing H. This is a restricted family, not an enumeration of all sixteen-vertex tournaments.

The following verifies the witness, including independent direct triple counting and integer DP. Transitive subsets are recognized by the unique source recurrence. It also supplies the search code (turn on the optional bank loop).
```python
from itertools import combinations
from collections import Counter
from math import gcd
def rows(S,m):
    return [sum(1<<((i+d)%15) for d in S)+(0 if m>>i&1 else 1<<15)
            for i in range(15)]+[m]
A=rows([3,8,9,10,11,13,14],1)
B=rows([1,3,4,8,9,10,13],1)
def rev(R):
    n=len(R)
    return [sum(1<<j for j in range(n) if R[j]>>i&1) for i in range(n)]
def sig(R):
    n=len(R)
    c=[0]*n; e=[[0]*n for _ in R]
    for i,j,k in combinations(range(n),3):
        if (R[i]>>j&1)==(R[j]>>k&1)==(R[k]>>i&1):
            for v in (i,j,k): c[v]+=1
            for a,b in ((i,j),(i,k),(j,k)): e[a][b]+=1; e[b][a]+=1
    E=[tuple(sorted((c[j],e[i][j]) for j in range(n) if R[i]>>j&1)) for i in range(n)]
    return E,c
def H(R):
    n=len(R); N=1<<n; D=[[0]*n for _ in range(N)]
    for i in range(n): D[1<<i][i]=1
    for s in range(1,N):
        for j in range(n):
            if s>>j&1 and s!=(1<<j):
                t=s^(1<<j)
                D[s][j]=sum(D[t][i] for i in range(n) if t>>i&1 and R[i]>>j&1)
    return sum(D[-1])
def joint(R):
    n=len(R); E,c=sig(R); P=[False]*(1<<n);P[0]=True
    for s in range(1,1<<n):
        P[s]=any((s>>i&1) and (R[i]&s)==(s^(1<<i)) and P[s^(1<<i)] for i in range(n))
    def poly(m):
        z=[0]*(n+1);s=m
        while True:
            if P[s]: z[s.bit_count()]+=1
            if s==0: return tuple(z)
            s=(s-1)&m
    J=sorted((E[i],poly(v),poly(((1<<n)-1)^v^(1<<i))) for i,v in enumerate(R))
    return J,poly((1<<n)-1)
assert sorted(sig(A)[0])==sorted(sig(B)[0])
assert sorted(sig(rev(A))[0])==sorted(sig(rev(B))[0])
assert joint(A)==joint(B)
assert joint(A)[1][:8]==(1,16,120,413,618,381,92,10)
assert H(A)==521763745 and H(B)==521386057
# Optional reproducible search across rotation/multiplier representative menu
def menu():
    seen=set()
    for m in range(128):
        S=[i+1 if m>>i&1 else 14-i for i in range(7)]
        key=min(tuple(sorted((a*x)%15 for x in S)) for a in range(1,15) if gcd(a,15)==1)
        if key not in seen: seen.add(key); yield S
def rotate(m):
    return ((m<<1)&32767)|(m>>14)
def masks():
    for m in range(1,32767):
        q=m; L=[]
        for _ in range(15): L.append(q); q=rotate(q)
        if m==min(L): yield m
def efast(R):
    n=len(R); C=[0]*n; D={}
    for i,v in enumerate(R):
        for j in range(n):
            if v>>j&1:
                u=(R[j]&~v&~(1<<i)).bit_count()
                D[i,j]=u;C[i]+=u
    return tuple(sorted(tuple(sorted((C[j],u) for (a,j),u in D.items() if a==i)) for i in range(n)))
def search():
    S=list(menu()); M=list(masks()); assert len(S)==16 and len(M)==2190
    bank={}; cross=[]; duplicates=0
    for i,d in enumerate(S):
        for m in M:
            E=efast(rows(d,m))
            if E in bank:
                duplicates+=1
                if bank[E][0]!=i: cross.append((bank[E],(i,m)))
            else: bank[E]=(i,m)
    assert len(bank)==30964 and duplicates==4076 and len(cross)==60
    for (i,m),(j,l) in cross: assert H(rows(S[i],m))!=H(rows(S[j],l))
# search()
```

Lenses: S38 edge/head incidence and global transitive-profile guard; S35 conference theta collapse; S33 continuation Hall ports. Germain's S210 length-refined packing failure and the user/peers' current return-pair joint-versus-marginal counterexamples likewise caution that even joint local counts can leave global paths/topology unresolved. Here a sole outgoing port plus two changed circulants actually fills the missing strong-order witness.
