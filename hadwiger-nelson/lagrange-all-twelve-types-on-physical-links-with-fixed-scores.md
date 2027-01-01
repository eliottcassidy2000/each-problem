# All twelve five-tournaments on the actual links of the 84-vertex surface

**Answer.** Not intrinsically, but simultaneously after adding comparisons. One can prescribe **any** list of twelve five-vertex tournament types, including each type once, on the literal five-neighbor sets of the twelve single-center normals. All comparisons come from **one** tournament on the 84 vertices. Moreover the outdegree of each named vertex can be fixed before the prescription, with every degree 41 or 42. The comparison on a link includes both rim edges and chords; it is extra data, not a direction rule from the plane coloring.

In fact a single parent tournament on 132 vertices works for all ten midpoint choices, both chiralities. Its 60 potential exceptional links have independently prescribable types. One may use 240 independent commuting reversals of directed triangles, four per link. Every choice leaves the named scores unchanged on the parent, the old 72 and each of the ten induced boards of order 84. All twelve boards are nearly regular. Four binary controls per independently operated link are best possible locally: three give at most eight outputs. This is not a lower bound on arbitrary joint encodings.

## Why a mark helps

Use the [Size construction and figure](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/size.tex#L74-L133) and [the partition census](https://github.com/eliottcassidy2000/each-problem/commit/688bb9e82973d2e3aab56327a7af627faff713db). Each chosen icosahedral face gives three midpoint normals, one for each of its three vertices, the corresponding centers. The four faces partition the twelve centers. For a fixed cover the rotation stabilizer acts regularly on the twelve normals: it has order 12 by the five-cover orbit, and a rotation fixing a face and one corner is trivial. Thus any rotation-invariant assignment to **unlabeled types** is constant. Relabeling a tournament does not move its type. This explains why [a symmetric marked-card test on Paley 11](https://github.com/eliottcassidy2000/each-problem/commit/ef22255c8e6ad9cb04a514dd8d5131cfa9d7fb53) and the present test have different limits.

One marked exceptional normal already suffices to make the construction equivariant as a **family**. Its center and oriented patch specify a directed triangular flag. Order the icosahedral vertices by first appearance in a breadth-first traversal of oriented faces starting with that ordered triangle; visit sides in tuple order, giving each newly entered face the reversed entering edge first. Use this order to break all subsequent choices (or take the lexicographically first valid completion). Give center number j tournament type number j in the sorted list below. Whenever any surgery introduces a midpoint attached to this center, use that same type. Each cover sees every type exactly once. Rotating the marked input transports the assignment. For a fixed cover, any bijective assignment has trivial stabilizer, so a symmetry-closed nonempty family needs at least 12 assignments, attained by these 12 marks. There is no preferred assignment without a mark.

## The single shared comparison rule

Write $A$ for the 72 old vertices: twelve centers and three old corners per icosahedral face. For cyclically ordered face $F=(i,j,k)$, write $o_{ij}$ for the old corner between centers $i,j$, and $x_i$ for the midpoint on the side between $o_{ij}$ and $o_{ik}$; all these symbols except the centers are **local to F**. Write $X_F$ for the three midpoints. Across all 20 faces we have $72+20\cdot3=132$ vertices; this is a bookkeeping set, not a claim of a 132-vertex admissible surface.

In the subdivision the five neighbors of $x_i$, in our coding order rather than rim order, are

$$
(0,1,2,3,4)=(x_j,o_{ik},o_{ij},i,x_k).
$$

Apply the [five-site minimum flip cube](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32562-L32566) here. Freeze the comparisons from rows $(0,4)$ into columns $(1,2,3)$ to

$$
\begin{pmatrix}1&0&0\\1&1&0\end{pmatrix}
$$

where 1 means the row wins. These six fixed comparisons are compatible across the three links! Each old $o_{ij}$ beats $x_j$ and loses to $x_i,x_k$ for cyclic $(i,j,k)$; each center $i$ beats the two other midpoints. Complete this local rectangle by $x_i\to i$, a pair not tested in any of these links. Each midpoint now has three wins among the six local old vertices.

The four free comparisons are $04,12,13,23$. Each occurs in exactly **one** of the 60 tested links: the first belongs to the pair of other midpoints, the next three to the old triple at the specified center. Different faces share at most centers and no tested pair of centers. This is the compatibility step not provided by an isolated five-vertex census.

Use the ten unordered pairs in lexicographic order, first pair least significant, bit 1 meaning lower index wins. Canonicalize by minimizing over all permutations. As the four free bits run in binary order with $04$ least significant, the canonical masks are

    0, 5, 2, 4, 8, 40, 10, 41, 11, 9, 10, 12, 10, 41, 41, 76.

These are all twelve types (full enumeration below). Ten types occur once and two occur three times. Thus any prescribed list on all 60 links has exactly $3^b$ settings in the cube, where $b$ counts requested types 10 and 41 together. For one type per center repeated at all its five incidences this gives $3^{10}$ settings.

## Score-preserving completion

Use [directed triangle reversals](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8239-L8239) and [edge-disjoint triangle packing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66274-L66276). The point is not just preservation in the full tournament: every test board must contain a switch wholly or meet it in at most one vertex.

1. **Old pairs.** The 180 free old pairs have degree 10 at a center and 4 at an old corner. Give each edge $ab$ a buffer $w\in A$ and orient $abw$ cyclically. Never reuse a side or use another reserved pair as a buffer side. Limit each vertex to seven buffer duties. Greedy selection works: at most 25 vertices are full, and the reserved/used degree at the endpoints is at most $10+14$ and $4+14$ (there are no center-center pairs). Even adding both endpoints excludes at most $25+24+18+2=69<72$. Orient the remaining graph as evenly as possible: add a dummy joined to all odd-degree vertices, orient Euler tours and delete it. Every triangle contributes one win per participating vertex, so old scores are 35 or 36.

2. **Old versus a new triple.** Give each old row $a$ a pair of antipodal centers: for a center use itself and its opposite, for $o_{ij}$ use the third center $k$ and its opposite. Give a center two wins against $X_F$ if its pair meets $F$, one otherwise; reverse this convention for old corners. Each pair meets exactly two faces in every cover, ten overall. Thus every old row gains six wins in any cover and thirty in the full bank. In a fixed face six centers have two wins; among corners thirty have two, since each center is third in five faces. The six local rows already agree with this prescription. Of the remaining rows 33 require two wins and 33 require one.

   Use three distinct nonlocal two-win rows as buffers, one for each new-new pair. Orient that pair and its buffer cyclically, and have the buffer beat the remaining midpoint. Together with the internal edges these buffers give each midpoint two wins (the two incident triangles). In the remaining 30 two-win rows distribute the unique losses cyclically among the three midpoints; in the 33 one-win rows distribute the unique wins cyclically. Each midpoint has $3+2+10+22=37$ wins against the old set and its own two siblings combined. All buffers avoid the tested comparisons. The new switches are edge-disjoint from the old ones and from one another, even when the same old row is reused in another face.

3. **Between different triples.** The ten covers split into two banks of five, each bank partitioning the 20 faces, and no pair of faces occurs together twice. The short enumeration below verifies exactly these properties. On each cover orient its four face names with two scores 2 and two scores 1. In the first bank give the higher score to the two faces meeting one fixed antipodal pair, in the second to the other two. Such a four-tournament is a directed quadrilateral with its two diagonals directed from the chosen two consecutive higher vertices. Each face now has three victories over its six co-occurring opponents. Balance the remaining 13-regular graph by the dummy rule; the resulting face tournament has scores 9 and 10. If $F$ beats $G$, let each vertex in $X_F$ beat two in $X_G$ and lose to its matched partner. Thus the per-vertex gain over the other triples is $3+(1\text{ or }2)$ on a cover and $19+(9\text{ or }10)$ overall.

Adding gives the asserted scores: 41/42 and 65/66 respectively. Old switches are present everywhere; a midpoint switch is present wholly or only by its old buffer. Flipping any subset preserves all those scores. Each flip affects precisely one free comparison in one of the 60 links. This proves independence, not just existence of one example.

## Commuting actions and stable observations

The two logic papers suggest different questions about the same construction. Here is a concrete infinite example rather than a claim that either paper proves the finite correspondence.

* In the setting of [Gao–Hu–Zou, §1 and §6.3](https://arxiv.org/html/2612.49509v1), take a countable sequence of copies of this indexed tournament family, fixing the same twelve-type transversal in each copy. In one link of type 10 allow just settings 6 and 10 (zero-based in the table), fixing all other settings. Each copy has a commuting-with-other-copies involution interchanging the two by a pair of triangle switches. All named scores and all sixty type outputs stay fixed. The resulting graph on this closed product has connectedness relation exactly eventual equality $E_0$ on binary sequences. It is hyperfinite (allow changes only in the first $n$ copies), but has no Borel transversal: the countably many finite-flip translates of a transversal would disjointly partition fair product measure into equal masses, impossible. This is a countable family of commuting bijections, not the finitely generated free-part hypothesis of their Theorem 1.2.
* In the spirit of [Prunescu–Negulescu, §2, the fixed value in StabVal](https://arxiv.org/html/2612.49117v1), fixed class outputs do not imply a fixed underlying witness. Alternate settings 6 and 10 in one physical link forever: not even that labeled comparison record stabilizes. Conversely on this cube, if the requested types eventually lie among the ten singleton outputs and are eventually constant at each link, the full setting stabilizes, taking the maximum of 60 thresholds. Choosing the least code per type also gives a stable canonical lift of any stable type table, not a selector of every infinite finite-change orbit. These statements are elementary finite-coding analogues, not set-theoretic bounds.

## Reproducible check

The following checks the source face incidences, all local masks, the disjoint controls, all ten simultaneous transversals and score invariance. It proves the all-settings checks structurally (whole triangles and private pairs), not by looping through $2^{240}$ settings.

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
codes=[513+8*(s&7)+128*(s>>3) for s in range(16)]
assert len(T)==12 and sorted({canon[x] for x in codes})==T
print("16 codes:", [canon[x] for x in codes])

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
switches={}
def reserve(a,b,c):
    assert unused(a,b) and unused(b,c) and unused(c,a)
    switches[pair(a,b)]=(a,b,c)
    for u,v,w in rot((a,b,c)):
        win(u,v)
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

free={pair(a,b) for f in J for i in faces[f] for a,b in combinations(link(f,i)[1:4],2)}
assert len(free)==180
use=Counter()
for a,b in sorted(free):
    c=next(w for w in A if use[w]<7 and unused(a,w) and unused(b,w)
           and pair(a,w) not in free and pair(b,w) not in free)
    use[c]+=1
    reserve(a,b,c)
B.update(balance(A,[(i,j) for i,j in combinations(A,2) if unused(i,j)]))

def pole(a):
    if a>=12:
        a=faces[(a-12)//3][(a-12)%3]
    return {10,11} if a>=10 else {a,(a+2)%5+5} if a<5 else {a,(a-5-2)%5}
assert all(sum(bool(pole(a)&set(f)) for f in faces)==10 for a in A)
def high(a,f):
    return bool(pole(a)&set(faces[f]))==(a<12)
for f in J:
    loc=set(faces[f])
    for i in faces[f]:
        u,r,s,c,v=link(f,i)
        loc.update([r,s])
        for a,b in [(u,r),(v,r),(s,u),(v,s),(c,u),(c,v)]:
            win(a,b)
        win(old(f,i)+60,i)
    plus,minus=[[a for a in A if a not in loc and high(a,f)==h] for h in [True,False]]
    assert len(plus)==len(minus)==33
    for (a,b,c),w in zip(rot(X(f)),plus[:3]):
        reserve(a,b,w)
        win(w,c)
    for rows,h in [(plus[3:],True),(minus,False)]:
        for l,w in enumerate(rows):
            for j,z in enumerate(X(f)):
                if (l%3!=j)==h: win(w,z)
                else: win(z,w)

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
assert len(switches)==240
def score(rows):
    return [sum((a,b) in B for b in rows) for a in rows]
banks=[list(A),list(range(132))]+[list(A)+[v for f in D for v in X(f)] for D in covers]
base=[score(rows) for rows in banks]
for rows,s in zip(banks,base):
    assert max(s)-min(s)==1
    for tri in switches.values():
        assert len(set(tri)&set(rows)) in (0,1,3)
def mask(L):
    return sum(((L[i],L[j]) in B)<<s for s,(i,j) in enumerate(Q))
for f in J:
    for i in faces[f]:
        L=link(f,i)
        assert mask(L) in codes
        assert {pair(a,b) for a,b in combinations(L,2)} & {pair(a,b) for tri in switches.values() for a,b,c in rot(tri)} == {pair(L[a],L[b]) for a,b in [(0,4),(1,2),(1,3),(2,3)]}
        x=next(x for x in codes if canon[x]==T[i])
        for d,(a,b) in enumerate(Q):
            if ((mask(L)^x)>>d)&1:
                for u,v,w in rot(switches[pair(L[a],L[b])]):
                    B.symmetric_difference_update([(u,v),(v,u)])
assert [score(rows) for rows in banks]==base
assert all(canon[mask(link(f,i))]==T[i] for f in J for i in faces[f])
for D in covers:
    assert sorted(canon[mask(link(f,i))] for f in D for i in faces[f])==T
print("Passed: 60 links, 240 switches, 10 covers; named scores stable at 72, 84, 132.")
```
