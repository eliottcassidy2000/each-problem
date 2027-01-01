# A 5/32 exceptional base for surjectivity onto repeated 3-paths

In the uniform labeled tournament the probability that the integral map Ω₄(reg) → Q₃ fails to be onto is

    O(n^11 (5/32)^n).

Here Q₃ is regular Ω₃ modulo the distinct-path subcomplex in degree three. This refines the [shortest unfilled cycle proof](https://github.com/eliottcassidy2000/each-problem/commit/651fa565c169016b4a9ec771af7c5d1b00789687), with its notation and [integral decomposition](https://github.com/eliottcassidy2000/each-problem/commit/08f9f7a8e6bfaa5378050a2c4b2cd52e5d90a400). It does not prove regular H₃ vanishes. This is an upper bound, not an optimal exponent claim.

## First eliminate squares

Hardy's internal square filling removes the leading exception from the earlier estimate. For a rooted square on rows a₁→a₂ and columns b₁,b₂, subtract the paths (v,a₁,a₂,b₁,v) and (v,a₁,a₂,b₂,v). The forbidden face deleting b cancels. Deleting the rows gives exactly the alternating square up to sign and the two end deletions give distinct paths. This works integrally on five vertices alone.

## Test only the named target

Take a shortest unfilled simple cycle at a root. It is chordless and has length 2k≥6. An integral filling in *any induced extension* using only a few extra vertices would fill it in the whole tournament. Thus one may eliminate configurations by small, **one-sided** certificates. Fix the root and the cycle orientation data. Edges within each shore are free. Expose the remaining vertices by their full direction vectors to the core; these are independent uniform vectors.

* At k=3, the 64 internal assignments leave just two candidates. Of 128 possible vectors for one more vertex only 30 per candidate remain. Test each unordered pair of these types, including repeats, with each possible orientation between the new vertices. The number of orientations not eliminated is always 0 or 2. In both cases the compatibility graph (keep pairs with 2) has clique number 16, all loops present. Thus all realized types lie in a single subset of at most 16. The union bound costs at most 2^30 (16/128)^(n−7) per core. This is a simultaneous restriction, not a product of independent pair tests.
* At k=4, enumerate all 4,096 internal assignments up to rotations of the marked cycle by two sites. Eight rotation representatives remain. By the shortest-cycle argument, an extra vertex sees only a singleton or consecutive pair on the opposite cycle shore. Testing these types with every remaining orientation leaves 48 out of 512 vectors per representative. Thus the cost per core is at most (48/512)^(n−9).

In either calculation **remaining** means not eliminated by the unit-pivot procedure. No negative conclusion about integral solvability is inferred from a failed pivot. All probability estimates use only exclusions with explicit integral fillings. For k=3 relabel a chordless six-cycle so that the missing cross edges form the diagonal. For k=4 take successive cyclic row neighborhoods {i,i+1}. The code uses these labelings and marks the alternating coefficients at root 0 alone. Renaming the two new vertices identifies the two orders of a pair: a filling in one ordering is a filling after relabeling, whether or not the pivot heuristics agree.

## Finish the sum

After allowing O(n^7) and O(n^9) choices for these cores, both terms are exponentially below the displayed bound. Apply the earlier double/single rectangle estimate for k≥5. At k=5 the cost is O(n^11(5/32)^n). For k≥6 use k/2^k ≤ 3/32 on the n−2k−1 external trials. The internal factor 2^(−k(k−2)) then makes the sum at most (3/32)^n exp(O((log n)²)), by completing the square in k. This proves the assertion.

## Integral certificate and reproducible enumeration

A column for an allowed regular 4-path retains precisely the forbidden 3-faces and the repeated 3-faces. No adjacent equality can occur on deletion, since a tournament has no two-cycle. Thus every forbidden face is an interior deletion with a missing shortcut; all possible repeat faces have first and last vertex equal. Distinct deletions within a column cannot give the same tuple. The target vector is zero on every forbidden face and every other repeated face. A unit pivot stores a literal integer combination of columns. Reducing the target to zero therefore supplies a regular 4-chain with that image, without computing any Betti number. Unresolved columns are harmless. Run with Python 3 and assertions enabled. The second check function replaces the first only to change the named target cycle.

```python
from itertools import product
from collections import Counter

def check(R):
    assert all(((R[i]>>j)^(R[j]>>i))&1 for i in range(len(R)) for j in range(i))
    nxt=[[i for i in range(len(R)) if r>>i&1] for r in R]
    # Solve exactly by unit pivots. A unit coefficient row indexes a stored column.
    P={}
    def reduce(w):
        while w:
            i=max(w)
            if i not in P:break
            t=w[i]
            for j,q in P[i].items():
                w[j]=w.get(j,0)-t*q
                if not w[j]:del w[j]
        return w
    def put(w):
        w=reduce(w)
        if not w:return False
        t=w[max(w)]
        if abs(t)!=1:return True
        P[max(w)]={i:z*t for i,z in w.items()}
        return False
    rem=[]
    for a in range(len(R)):
      for b in nxt[a]:
       for c in nxt[b]:
        for d in nxt[c]:
         for e in nxt[d]:
            g=(a,b,c,d,e);w={}
            for i in range(5):
                r=g[:i]+g[i+1:]
                if r[0]==r[3] or (0<i<4 and g[i+1] not in nxt[g[i-1]]):
                    w[r]=(-1)**i
            if put(w):rem.append(w)
    while rem:
        old=len(P)
        rem=[w for w in rem if put(w)]
        if len(P)==old:break
    q={(0,i,4+j,0): (1 if j==(i%3) else -1) for i in (1,2,3) for j in range(3) if R[i]>>(4+j)&1}
    assert len(q)==6 and all(sum(x for r,x in q.items() if t in r)==0 for t in range(1,7))
    return not reduce(q),len(rem)
def base(s):
    R=[14]+[1<<(4+i%3) | 1<<(4+(i+1)%3) for i in (1,2,3)]+[1 | 1<<i for i in (1,2,3)]
    for (a,b),d in zip([(1,2),(2,3),(3,1),(4,5),(5,6),(6,4)],s):
        if d:a,b=b,a
        R[a]|=1<<b
    return R
def ext(R,y):
    return [r|((1-(y>>i&1))<<7) for i,r in enumerate(R)]+[y]
for s in product(range(2),repeat=6):
    R=base(s);ok,r=check(R)
    if not ok:
        Y=[y for y in range(128) if not check(ext(R,y))[0]]
        assert len(set(s))==1 and len(Y)==30
        print(s,len(Y))
def ext2(R,y):
    return [r|((1-(y>>i&1))<<8) for i,r in enumerate(R)]+[y]
for z in [0,1]:
 R=base([z]*6)
 Y=[y for y in range(128) if not check(ext(R,y))[0]]
 print('Y',z,Y,flush=True)
 A=[]
 for i,x in enumerate(Y):
    row=''
    for j,y in enumerate(Y):
        if j<i:row+=A[j][i];continue
        row+=str(sum(not check(ext2(ext(R,x),y+(b<<8)))[0] for b in (0,1)))
    A.append(row)
    assert set(row)<={'0','2'} and row[i]=='2'
 def maxnonforced(P):
    if not P:return []
    t=P[-1]
    return max(maxnonforced(P[:-1]),[t]+maxnonforced([x for x in P[:-1] if A[x][t]=='2']),key=len)
 assert len(maxnonforced(list(range(30))))==16
 print('max',16)

from itertools import product
from collections import Counter

def check(R):
    assert all(((R[i]>>j)^(R[j]>>i))&1 for i in range(len(R)) for j in range(i))
    nxt=[[i for i in range(len(R)) if r>>i&1] for r in R]
    # Solve exactly by unit pivots. A unit coefficient row indexes a stored column.
    P={}
    def reduce(w):
        while w:
            i=max(w)
            if i not in P:break
            t=w[i]
            for j,q in P[i].items():
                w[j]=w.get(j,0)-t*q
                if not w[j]:del w[j]
        return w
    def put(w):
        w=reduce(w)
        if not w:return False
        t=w[max(w)]
        if abs(t)!=1:return True
        P[max(w)]={i:z*t for i,z in w.items()}
        return False
    rem=[]
    for a in range(len(R)):
      for b in nxt[a]:
       for c in nxt[b]:
        for d in nxt[c]:
         for e in nxt[d]:
            g=(a,b,c,d,e);w={}
            for i in range(5):
                r=g[:i]+g[i+1:]
                if r[0]==r[3] or (0<i<4 and g[i+1] not in nxt[g[i-1]]):
                    w[r]=(-1)**i
            if put(w):rem.append(w)
    while rem:
        old=len(P)
        rem=[w for w in rem if put(w)]
        if len(P)==old:break
    q={(0,i,5+j,0): (1 if j==(i-1) else -1) for i in (1,2,3,4) for j in range(4) if R[i]>>(5+j)&1}
    assert len(q)==8 and all(sum(x for r,x in q.items() if t in r)==0 for t in range(1,9))
    return not reduce(q),len(rem)
from itertools import combinations
def base(s):
    R=[30]+[0]*8
    for i in range(4):
        R[5+i]|=1
        for j in range(4):
            if (j-i)%4<2: R[i+1]|=1<<(j+5)
            else: R[j+5]|=1<<(i+1)
    for (a,b),d in zip(list(combinations(range(1,5),2))+list(combinations(range(5,9),2)),s):
        if d:a,b=b,a
        R[a]|=1<<b
    return R
def rotate(R):
    p=[0,2,3,4,1,6,7,8,5]
    S=[0]*9
    for i in range(9):
        for j in range(9):S[p[i]]|=((R[i]>>j)&1)<<p[j]
    return S
seen=set()
for s in product(range(2),repeat=12):
    R=base(s)
    if tuple(R) in seen:continue
    for t in range(4):
        seen.add(tuple(R))
        R=rotate(R)
    ok,r=check(R)
    if not ok:
        bad=0
        for y in range(512):
            if y&1: mask=(~y>>1)&15
            else: mask=(y>>5)&15
            if mask not in (1,2,4,8,3,6,12,9):continue
            RR=[row | ((1-((y>>t)&1))<<9) for t,row in enumerate(R)]+[y]
            if not check(RR)[0]:bad+=1
        print(s,bad,flush=True)
        assert bad==48
print('tested',len(seen))
```
