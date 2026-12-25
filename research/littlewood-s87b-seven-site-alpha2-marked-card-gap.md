# S87b transfer — Seven-site marked deletion law and the exact triangle-pair gap

Source [Opus March 14 S87b](https://github.com/eliottcassidy2000/math/commit/2f9891d02244a6a2637abb495cb81380862d0a65), pass 623 raw ordinal 360. The previous [Steiner two-color completion](https://github.com/eliottcassidy2000/each-problem/commit/ca96cc35c838bdb389747a97018e91f37964e01b) proved the six-site alpha2=4 structure. Here alpha2 counts unordered disjoint pairs of directed triangles (at seven sites disjoint odd cycles are necessarily triangles). The source's random search for a gap at 13 is replaced with exact classification of the upper band and a closed local formula retaining the named deletion cards.

## Exact one-apex law

Suppose T has seven vertices and a six-card T−x with alpha2=4. By the six-site result, write that card as cyclic T2 blocks A0→A1→A2→A0. Define s_i as the number of vertices of A_i pointing to x, an integer in {0,1,2}. Then
    alpha2(T−v) = (2−s_(i+1)) s_(i+2), for EVERY v∈A_i,
with indices cyclic, and alpha2(T−x)=4. Indeed in a six-card omitting v, one triangle must avoid x. It must use the remaining vertex of A_i and one from each other block: no triangle can use two of one transitive pair and a site from another. Its complementary triangle consists of x and one site each from A_(i+1), A_(i+2). Since those shores point forward, this triangle exists exactly when x points to the first and the second points to x. Count the actual remaining choices. This is independent of the ordering of each two-site block, even though full Hamilton counts are not.

Every disjoint triangle pair on seven sites leaves a unique deleted vertex, hence alpha2(T)=Σ_v alpha2(T−v), and the literal deletion profile is
    4 + 2 Σ_i (2−s_(i+1))s_(i+2).
Consequently the alpha2 value is even. For s values in {0,1,2}, the bracketed sum takes 0,2,3,4 (counts 2,6,7,12 of the 27 count triples). Thus all such parents have alpha2 in {4,8,10,12}. In particular all one-max-card parents have even alpha2, without a seven-site census.

If a second maximal card exists, its value 4 forces s_(i+1)=0,s_(i+2)=2. Thus x has uniform contacts matching the A_i block to both others. The actual parent is C3[T3,T2,T2], T3 arbitrary (transitive or cyclic); exactly the three vertices of the larger fiber yield maximal cards, and the other four yield zero. This proves there cannot be precisely two maximal cards. Conversely every such parent has the indicated profile. The labeled count is binom(7,3)·3·2·8·4=6720: choose the larger fiber, pair the remaining four, pick either cyclic orientation and all within-fiber arcs.

## Complete seven-site upper band

The independent exact 2^21 census, using a 2^15 local table and seven mark-retaining extraction maps, gives the alpha2 histogram
```
0 293664    1 171920    2 228480    3 105840
4 270480    5 231840    6 263760    7 146400
8 241920    9 35280    10 79968    11 5040
12 21840   13 0       14 720
```
All other values vanish. Among parents with no maximal six-card, the bound fourteen is immediate since each card has at most two. Exact exhaustion rules out the only remaining possible 13-profile (six twos and one one).

Six upper-band isomorphism classes realize alpha2≥12. The 720 maximizers form a single orbit, the cyclic interval tournament. The five alpha2=12 classes split into three types: two cyclic substitutions of widths (3,2,2), two with only one maximal card (s triple a cyclic rotation of (1,2,0), moving the 1-count contact across the marked pair can change H), and one residual class without any maximal card (five 2-cards and two 1-cards). Their deletion multisets distinguish the three types. This gives a named local classification of the near maximum, not merely a scalar count.

All classes with alpha2≥11, lex upper-edge masks, orbit size, named deletion profile in vertex order, H, scores:
```
mask     orbit  deletion profile       H    sorted scores
1584     5040   0,0,4,4,4,0,0         137  2,2,3,3,3,4,4
1592     5040   0,0,2,2,4,2,2         151  2,3,3,3,3,3,4
1593     5040   0,0,2,2,4,2,2         145  2,2,3,3,3,4,4
5680     1680   0,0,4,4,4,0,0         159  2,3,3,3,3,3,4
9780     5040   2,1,2,2,1,1,2         145  2,2,3,3,3,4,4
9784     5040   2,1,2,1,2,2,2         157  2,3,3,3,3,3,4
17976     720   2,2,2,2,2,2,2         175  3,3,3,3,3,3,3
```
The residual class is why it is unsafe to identify 12 solely with the local four-card completion. For alpha2=11 the single class has four twos and three ones.

## Paley conflict question

In any doubly regular tournament of order q=4t+3, total directed triangle count b=q(q²−1)/24, each vertex lies on r=(q²−1)/8 directed triangles and each arc on λ=(q+1)/4. For any directed triangle, inclusion-exclusion gives precisely b−3r+3λ−1 vertex-disjoint triangles. The vertex load follows by regularity (sum of outdegrees of the out-neighbors minus internal arcs); the arc load follows from the doubly regular common-neighbor counts. This equals 1 at q=7, 18 at 11, 325 at 23; at q≥11 the disjoint degree is strictly increasing. Hence Paley23 is *not* a cocktail-party conflict graph even though its triangle count 506 is even. Existence of a cocktail-party graph requires unique disjoint partner, not merely parity of b. This is only a triangle-conflict result; it does not identify full odd-cycle conflict graphs. Also the claimed Petersen independent-four-set model in S87b is numerically wrong: four pairwise-intersecting edges of K5 have a common vertex, so there are exactly five independent 4-sets in Kneser KG(5,2), not fifteen.

## Replay

All values above checked with integer arithmetic in hosted JS. Here is a standalone equivalent Python enumeration (the 7-site loop uses seven compressed local-table reads).
```python
from itertools import combinations
from collections import Counter
def E(n): return list(combinations(range(n),2))
e6,e7=E(6),E(7)
def tri_list(n):
    edges=E(n); out=[]
    for i,j,k in combinations(range(n),3):
        a,b,c=[edges.index(e) for e in [(i,j),(j,k),(i,k)]]
        out.append(((1<<i)|(1<<j)|(1<<k),(1<<a)|(1<<b)|(1<<c),(1<<a)|(1<<b)))
    return out
ts=tri_list(6)
splits=[s for s,_,_ in ts if s&1]
pairs=[(next(i for i,t in enumerate(ts) if t[0]==s),
        next(i for i,t in enumerate(ts) if t[0]==63^s)) for s in splits]
F=[]
for m in range(1<<15):
    z=sum(1<<i for i,(_,M,T) in enumerate(ts) if m&M in (T,M^T))
    F.append(sum(bool(z>>i&1 and z>>j&1) for i,j in pairs))
tabs=[]
for d in range(7):
    ix=[k for k,(i,j) in enumerate(e7) if d not in (i,j)]
    tabs.append([[sum(1<<t for t,k in enumerate(ix)
                     if k//7==b and v>>(k%7)&1) for v in range(128)] for b in range(3)])
def profile(m):
    a,b,c=m&127,(m>>7)&127,(m>>14)&127
    return tuple(F[T[0][a]|T[1][b]|T[2][c]] for T in tabs)
hist=Counter();profiles=Counter();hi=set()
for m in range(1<<21):
    p=profile(m);h=sum(p);hist[h]+=1;profiles[tuple(sorted(p))]+=1
    if h>=11:hi.add(m)
assert hist=={0:293664,1:171920,2:228480,3:105840,4:270480,5:231840,
             6:263760,7:146400,8:241920,9:35280,10:79968,11:5040,12:21840,14:720}
assert len(profiles)==35
def swap(m,i):
    def g(j):return i+1 if j==i else i if j==i+1 else j
    return sum((((m>>k)&1)^(g(a)>g(b)))<<e7.index(tuple(sorted((g(a),g(b)))))
               for k,(a,b) in enumerate(e7))
classes=[]
while hi:
    m=min(hi);orb=[m];hi.remove(m)
    for x in orb:
        for i in range(6):
            y=swap(x,i)
            if y in hi:hi.remove(y);orb.append(y)
    classes.append((m,len(orb),profile(m)))
assert [x[:2] for x in classes]==[(1584,5040),(1592,5040),(1593,5040),(5680,1680),
                              (9780,5040),(9784,5040),(17976,720)]
```

## Historical links and further test

- [Six-wheel S6 marked incidence](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/research/gilbreath-six-wheel-holes-s6-incidence-and-unpaid-replay.md) gives actual matching groups; here the deletion formula retains which of the three pairs is removed.
- [Component C3 reduction](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md) distinguishes triangle count from Hamilton count; the same contact-count profile can differ in H by six.
- [Complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) keeps the named complement, essential since a disjoint triangle pair leaves exactly one site.

The peer's [seven-site spectral collision](https://github.com/eliottcassidy2000/each-problem/commit/ad2b5771a86f89feab1880a38ae9334b6b6390eb) shows a different mechanism by which a common spectral read can miss Hamilton paths. The near-maximal alpha2 classes here provide a small, explicitly named card bank for future spectral and deletion testing. The next test is whether the residual (2 five times,1 twice) shape at 12 admits an intrinsic local proof without the full seven-site census. No global bound for arbitrary n is implied.
