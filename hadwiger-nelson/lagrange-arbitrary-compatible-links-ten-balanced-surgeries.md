# No score obstruction beyond agreement on the sixty five-neighbor links

**Simultaneous completion theorem.** In the [Size construction](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/size.tex#L74-L133) use the [132-site comparison parent](https://github.com/eliottcassidy2000/each-problem/blob/fb89a8fad49eb7f392854c36f89a20c90046af38/hadwiger-nelson/lagrange-all-twelve-types-on-physical-links-with-fixed-scores.md) consisting of the old 72 and all twenty midpoint triples. Prescribe *all ten comparisons* on every one of the sixty potential five-neighbor sets, including the rim. The following are equivalent:

1. The prescriptions agree wherever they name the same pair.
2. They are the restrictions of one tournament, nearly regular on the old 72, the parent 132, and every one of the ten 84-vertex surgeries at once.

One can choose the same named scores in these twelve boards before seeing the prescriptions. This is a theorem about added comparisons, not an intrinsic orientation from the geometry. In particular each of the ten locally universal rim words from the [fixed-rim classification](https://github.com/eliottcassidy2000/each-problem/blob/82ef63cf1f2c99c03778f17fd1fbc681fb305c8c/hadwiger-nelson/lagrange-fixed-rim-ten-transversals-but-eleven-stable-center-types.md) admits a balanced simultaneous transversal of the twelve isomorphism types on every surgery. It does **not** make every type list compatible with a fixed rim: the shared-chord test remains, and the eleven-type bound for center-stable outputs still applies.

## 1. Turn covers into a small array

A face f has three centers, three old corner sites, and three new sites X(f). Its three links are the cyclic rotations of the labels in (x_j, o_ik, o_ij, i, x_k), for cyclic face (i,j,k). Only its six local old sites can have prescribed comparisons to X(f). A center sees two of X(f); a corner sees all three. All three internal comparisons of X(f) are prescribed. Distinct faces share no prescribed pair.

The ten covers split into two classes of five, each class partitioning the twenty faces. Each cover in one class misses exactly one opposite cover in the other. Pair disjoint covers along the diagonal. Each off-diagonal cell (i,j) of the 5 by 5 array is now a single face. Opposite faces occupy transposed cells. For a center, its five faces form a permutation that is a five-cycle. For the opposite center they form the reverse cycle. The small enumeration below checks precisely these incidence statements, including both chiralities.

On the old 72, the maximum prescribed degree is at most ten (two old neighbors per incident link at a center; at most four for a corner). Apply the [even-order Hall lemma](https://github.com/eliottcassidy2000/each-problem/blob/82ef63cf1f2c99c03778f17fd1fbc681fb305c8c/hadwiger-nelson/lagrange-fixed-rim-ten-transversals-but-eleven-stable-center-types.md) to give any fixed 36 of them 36 wins, the others 35. Nothing in this step chooses a missing old-to-new comparison.

## 2. Paired row totals

Pair each old center with its antipode; pair the three corners of each face with their antipodes in the opposite face. For the first member of an old pair let the digit in cell f be its number of wins against X(f). Give the other member the complementary digit to three. Require sum six on every row and column, so each old vertex gains exactly six in each cover and thirty on the parent. The two members never have prescriptions in the same cell.

* For a center pair choose a digit 1 or 2 consistent with the two fixed comparisons in each of the ten cells of the two cycles, complementing when the second member is constrained. The other ten digits may range from 0 to 3.
* For a corner pair two transposed cells have arbitrary forced digits in 0 through 3. **All other digits can be kept at 1 or 2.**

These two completions follow from just 1,024 + 16 margin cases, up to simultaneous row and column renaming. For completeness the code checks all 32 left cuts in each case. Subtract lower bounds, including the pinned values. With residual row and column sums s,t and edge capacities b, integral flow is feasible iff sums are nonnegative with equal totals and every row subset I satisfies

    sum_{i in I} s_i <= sum_j min(t_j, sum_{i in I} b_ij).

This is max-flow/min-cut with the column side chosen optimally for each I. The only exhaustive step is this tiny binary/ternary-margin check and the incidence enumeration. No enumeration of compatible link prescriptions is needed.

## 3. Correct the three columns without changing any digit

At a face the 36 pairs have 108 old wins in total. If midpoint j has h_j internal wins in its triple, the target for old wins over it is 35+h_j. Then j has 37 wins against the old sites and its siblings together. These three targets sum to 108 and differ from (36,36,36) by at most one in any coordinate.

A pair contributes three old wins in total and between zero and two per coordinate. A pair with no constraints in this cell can always contribute (1,1,1) by complementary subsets. If its digits are 1 and 2 it can also contribute **any permutation of (0,1,2)**: put the singleton in the double-hit column and the two wins in that column and the single-hit column.

Fill the six locally constrained pairs in any permitted way. They shift each coordinate by at most six from the baseline. All remaining pairs start at (1,1,1). The required correction has sum zero and each absolute coordinate is at most seven. In three coordinates this takes at most seven unit transfers: the positive mass equals the maximum absolute coordinate. At least 27 unconstrained corner pairs have digits 1 and 2 here, so the transfers fit with room to spare. Different cells now have independent edge choices.

## 4. Between new triples

Use the same face tournament for every prescription. Each cover selects four faces, two touching a chosen pair of antipodal poles. In the first class give those two outdegree two and the others one; reverse the high/low assignment in the second class. Realize this on four faces by a four-cycle plus two diagonals. No pair of faces is used twice. Each face has three wins so far, and the unused graph has degree thirteen. Orient it nearly evenly by Euler tours after adding a dummy vertex. Each face now has nine or ten wins on the full bank.

For a winning face give each midpoint two wins against the other triple, losing only at the matching index. The losing face gets one win per midpoint. Each midpoint thus adds 3+1 or 3+2 in its cover, and 19+9 or 19+10 on the parent. Together with 37 this gives 41/42 and 65/66, respectively. The old vertices have the same two score ranges by their row totals. These named scores depend only on choices made independently of the link masks. Necessity of compatibility is immediate.

## Reproduction

Python 3, no packages. The first check is the universal proof's finite part. The second, independent control builds one whole tournament with rim 00011 (positions 3,1,4,0,2 of each link, then return), including every cross-comparison and all the named scores. The control can use other valid row digits than the universal argument.

```python
from itertools import combinations, product
V=range(5)
F=[]
for i in V:
    j,k=(i+1)%5,(i-1)%5
    F.extend([(10,i,j),(i,5+i,j),(i,5+k,5+i),(11,5+j,5+i)])
C=[D for D in combinations(range(20),4)
   if len(set().union(*(F[f] for f in D)))==12]
assert len(C)==10
L=next(X for X in combinations(C,5) if len(set().union(*X))==20)
H=[next(b for b in C if b not in L and not set(b)&set(a)) for a in L]
assert len(set(H))==5 and len(set().union(*H))==20
assert len({x for D in C for x in combinations(D,2)})==60
E={(i,j):next(iter(set(L[i])&set(H[j]))) for i in V for j in V if i!=j}
assert len(set(E.values()))==20
def opp(x):
    return 21-x if x>=10 else (x+2)%5+5 if x<5 else (x-7)%5
for (i,j),f in E.items():
    assert set(map(opp,F[f]))==set(F[E[j,i]])
for x in range(12):
    P={i:j for (i,j),f in E.items() if x in F[f]}
    q=[0]
    for _ in V: q.append(P[q[-1]])
    assert len(set(q[:-1]))==5 and q[-1]==0
# Pinned digits, unpinned lower and upper bounds.
def check(pins,lo,hi):
    low={e:pins.get(e,lo) for e in E}
    cap={e:0 if e in pins else hi-lo for e in E}
    s=[6-sum(low[i,j] for j in V if j!=i) for i in V]
    t=[6-sum(low[i,j] for i in V if i!=j) for j in V]
    assert min(s+t)>=0 and sum(s)==sum(t)
    for n in range(6):
        for I in combinations(V,n):
            assert sum(s[i] for i in I)<=sum(
              min(t[j],sum(cap.get((i,j),0) for i in I)) for j in V)
for x,y in product(range(4),repeat=2):
    check({(0,1):x,(1,0):y},1,2)
P=[(i,(i+h)%5) for i in V for h in (-1,1)]
for z in product((1,2),repeat=10):
    check(dict(zip(P,z)),0,3)
print("All 33,280 cut inequalities passed.")
```

### Concrete 8,646-comparison control

```python
"""Python 3. No dependencies. Vertices 0:12 centers, 12:72 old, 72:132 new."""
from itertools import combinations, permutations
from collections import Counter
Q=list(combinations(range(5),2))
def relabel(x,p):
    return sum((((x>>Q.index(tuple(sorted((a,b)))))&1)^(a>b))<<s
               for s,(a,b) in enumerate((p[i],p[j]) for i,j in Q))
canon={}
for x in range(1024):
    if x not in canon:
        for p in permutations(range(5)):
            canon[relabel(x,p)]=x
T=sorted(set(canon.values()))
faces=[]
for i in range(5):
    j,k=(i+1)%5,(i-1)%5
    faces.extend([(10,i,j),(i,5+i,j),(i,5+k,5+i),(11,5+j,5+i)])
A=range(72)
J=range(20)
def old(f,i): # corner opposite i
    return 12+3*f+faces[f].index(i)
def X(f):
    return list(range(72+3*f,75+3*f))
def rot(a):
    for i in range(3):
        yield a[i],a[(i+1)%3],a[(i+2)%3]
def link(f,i):
    a,b,c=next(t for t in rot(faces[f]) if t[0]==i)
    return (old(f,b)+60,old(f,b),old(f,c),a,old(f,c)+60)
covers=[D for D in combinations(J,4) if len({i for f in D for i in faces[f]})==12]
assert len(covers)==10
first=set()
for D in combinations(covers,5):
    if len(set().union(*D))==20:
        first.add(D)
assert len(first)==2
red=set(min(first))
assert set().union(*(s for s in covers if s not in red))==set(J)
assert len({e for D in covers for e in combinations(D,2)})==60
def pair(a,b):
    return (min(a,b),max(a,b))
B=set()
def win(a,b):
    assert a!=b and (b,a) not in B
    B.add((a,b))
def unused(a,b):
    return a!=b and (a,b) not in B and (b,a) not in B
def balance(vertices,edges): # add a dummy for odd degrees, decompose into tours
    adj={i:set() for i in [*vertices,-1]}
    for a,b in edges:
        adj[a].add(b)
        adj[b].add(a)
    for a in vertices:
        if len(adj[a])%2:
            adj[a].add(-1)
            adj[-1].add(a)
    out=set()
    for a in adj:
        while adj[a]:
            u=a
            while adj[u]:
                v=min(adj[u])
                adj[u].remove(v)
                adj[v].remove(u)
                if -1 not in (u,v):
                    out.add((u,v))
                u=v
            assert u==a
    return out


types=[(175,943,174), (687,447,186), (427,190,683), (443,442,682)]
bank=list(map(int,"00012103132231012323"))
for f in J:
    for i,x in zip(faces[f],types[bank[f]]):
        L=link(f,i)
        for h,(p,q) in enumerate(Q):
            u,v=L[p],L[q]
            if x>>h & 1: win(u,v)
            else: win(v,u)
fixed=B.copy()
# Fill the original board. Reverse only free arcs, along surplus-to-deficit paths.
want={u:35+(u<36) for u in A}
for a,b in combinations(A,2):
    if unused(a,b): win(a,b)
delta={a:sum((a,b) in B for b in A)-want[a] for a in A}
assert sum(delta.values())==0
from collections import deque
while max(delta.values()):
    s=max(A,key=delta.get)
    prev={s:None}
    queue=deque([s])
    while queue:
        a=queue.popleft()
        if delta[a]<0: break
        for b in A:
            if b not in prev and (a,b) in B and (a,b) not in fixed:
                prev[b]=a
                queue.append(b)
    assert delta[a]<0
    delta[a]+=1; delta[s]-=1
    while a!=s:
        b=prev[a]
        B.remove((b,a)); win(a,b)
        a=b
assert not any(delta.values())
data="""10/11:01111111121223221232 0/7:10011212111133122331
1/8:00110102122223222331 2/9:22112212122301221111
3/5:11211112122121112322 4/6:11122321322022111111
12/21:11121111101223123231 39/66:11111111111133113331
13/22:01131111101223023232 40/67:11121111101223123231
14/23:01131111101223023232 41/68:11121111211133113221
15/42:11111112123222203220 48/57:11111111112313322130
16/43:10111112113222213230 49/58:11111211112303331130
17/44:10111111212133213230 50/59:11111111111313331131
18/24:11113111111221022233 33/51:11112111111132013332
19/25:11013111111232013232 34/52:11112110211133113231
20/26:11012111111233113231 35/53:11111111111133113331
27/54:11111111111223222231 60/69:11111111220223330122
28/55:11111011111323322131 61/70:11111112120222230223
29/56:11111011111323322131 62/71:11111111110223231232
30/36:11111111221133212221 45/63:11111211331033211211
31/37:11111101331133212211 46/64:11111211221033112321
32/38:11111101331133212211 47/65:11111111221133212221
"""
counts={}
for row in data.split():
    ab,digits=row.split(':')
    a,b=map(int,ab.split('/'))
    counts[a]=list(map(int,digits))
    counts[b]=[3-i for i in counts[a]]
assert set(counts)==set(A)
for v in counts.values():
    assert sum(v)==30 and all(sum(v[f] for f in C)==6 for C in covers)
for f in J:
    V=X(f)
    assert sum(counts[i][f] for i in A)==108
    scores=tuple(sum((a,b) in B for b in V) for a in V)
    assert sum(scores)==3
    states={scores[:2]:()}
    for i in A:
        nxt={}
        for L in combinations(V,counts[i][f]):
            if any((i,v) in B and v not in L or (v,i) in B and v in L for v in V):
                continue
            for (x,y),word in states.items():
                p,q=x+(V[0] not in L),y+(V[1] not in L)
                if max(p,q)<=37:
                    nxt[p,q]=word+(L,)
        states=nxt
    for i,L in enumerate(states[37,37]):
        for z in V:
            if z in L: win(i,z)
            else: win(z,i)
    assert all(sum((v,y) in B for y in [*A,*V])==37 for v in V)
def high(a,f):
    return 10 in faces[f] or 11 in faces[f]
# Tournament on face groups, independent of the vertex-level switches.
G=set()
for D in covers:
    a,b,c,d=sorted(D,key=lambda f:high(10,f)!=(D in red))
    G.update([(a,b),(b,c),(c,d),(d,a),(a,c),(b,d)])
assert all(sum(u==f for u,v in G)==3 for f in J)
G.update(balance(J,[(i,j) for i,j in combinations(J,2) if (i,j) not in G and (j,i) not in G]))
for f,g in G:
    for l,v in enumerate(X(f)):
        for m,w in enumerate(X(g)):
            if l==m: win(w,v)
            else: win(v,w)
assert len(B)==132*131//2 and not any((v,u) in B for u,v in B)
def score(rows):
    return [sum((a,b) in B for b in rows) for a in rows]
banks=[list(A),list(range(132))]+[list(A)+[v for f in D for v in X(f)] for D in covers]
def mask(L):
    return sum(((L[i],L[j]) in B)<<s for s,(i,j) in enumerate(Q))

assert fixed<=B
for W in banks:
    n=len(W)//2
    assert Counter(score(W))=={n-1:n,n:n}
    assert score(W)[:72]==[want[i]+(n-36) for i in A]
for f in J:
    for i,x in zip(faces[f],types[bank[f]]):
        L=link(f,i)
        assert mask(L)==x
        r=[L[y] for y in (3,1,4,0,2)]
        assert [int((a,b) in B) for a,b in zip(r,r[1:]+r[:1])]==[0,0,0,1,1]
for D in covers:
    assert sorted(bank[f] for f in D)==list(range(4))
    assert sorted(canon[mask(link(f,i))] for f in D for i in faces[f])==T
print("Complete: 8646 comparisons, 60 fixed rims, 10 transversals, 12 score checks.")
```
