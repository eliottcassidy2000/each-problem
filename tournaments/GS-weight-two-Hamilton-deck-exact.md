# GS pin-code weight two: exact all-order Hamilton deck and unique maximum
Transfer 534, S76 (kind-pasteur, March 14): [archived session](https://github.com/eliottcassidy2000/math/commit/5268de1cd863b2bbbe74994a8dda2fb834b13db3). Its weight enumerator (1+z)^f(1+z²)^p and n=5,7,9 census motivate retaining the actual reflected edges instead of scalar weight.

Use vertices 0,...,n−1, default arcs descending. Backbone adjacent arcs fixed; a flipped arc a→b has b−a≥2. GS reflection takes (a,b) to (n−1−b,n−1−a). Weight counts flipped arcs, not orbit bits.

**Weight one:** a centered fixed edge of span L produces H=1+2^(L−1). Indeed the path with no up-arc is unique; if it uses a→b the vertices strictly between a and b can be assigned independently to the decreasing run before or after the ascent. Exterior vertices are forced. Fixed spans are precisely L≥2 of parity n−1, L≤n−1.

**Weight two** has exactly two types:
* Two fixed edges (nested centered intervals), spans L>l:
  H=1+2^(L−1)+2^(l−1)+2^(L−l−1)(3^(l−1)−1).
* One reflected nonfixed pair, arcs a→b,c→d, a<c, b<d, equal span L=b−a=d−c, displacement s=c−a=d−b:
  If s≥L, H=(1+2^(L−1))².
  If 1≤s<L, H=1+2^L−2·1[s=1]+2^(2s−1)3^(L−s−1).

Proof: classify Hamilton paths by ordered sequence of ascending arcs, which are exactly the flips. Between consecutive ascents the runs are uniquely descending once their assigned vertices are known. For a single ascent the unconstrained bank has 2^(L−1) possibilities; remove paths using the other flipped edge in its old downward direction. For nested intervals only the outer ascent can do this: both inner endpoints must be in the same run, the l−1 interior vertices in the other, giving 2^(L−l−1) forbidden possibilities. Each order of two ascents gives 2^(L−l−2)3^(l−1): the inner interior vertices may use any of three runs, the two side intervals use two runs each. Add both and subtract the forbidden count, giving the first formula.

For the reflected pair, when s≥L, each single ascent is unaffected; with disjoint intervals only the higher ascent first is legal, independently allocating the two interiors to their neighboring runs. If touching, only the two consecutive ascents in increasing order are legal, and the two interiors can each be put in either outer run. Both give 2^(2L−2) double-ascent paths. If s<L, each order of ascents is legal, with three choices for the r−1 overlap interiors (r=L−s), two choices for each of the 2s−2 side interiors. A single ascent makes the other downward edge invalid in precisely one assignment if s=1: the two endpoints lie in one run and all intervening vertices in the other (the exterior gap has no forced intermediate integer). If s>1 a forced vertex in that run between the other edge endpoints prevents adjacency. By symmetry subtract one per single-ascent case only for s=1.

**Unique maximum at weight two for every n≥5:** two nested centered edges of spans n−1 and n−3. Its value is
M₂(n)=2·3^(n−4)+5·2^(n−4)−1.
Both variables in the nested formula strictly increase in steps of two, so the nested maximum is unique. For the reflected pair s+L≤n−1. If s≥L, H≤(1+2^((n−3)/2))²≤1+2^(n−2)<M₂. If s<L, the double-ascent term is ≤2^(2s−1)3^(n−2−2s)≤2·3^(n−4), decreasing geometrically with s; 2^L≤2^(n−2). Therefore H≤1+2^(n−2)+2·3^(n−4)≤M₂ for n≥5, strictly except possibly n=5, where s=1 subtracts 2, or s>1 makes the double term strictly smaller. This proves unique optimization in the labeled GS chart, not unrestricted Hamilton extremality.

Direct subset-DP replay on all weight-two tilings for n=5,7,9,11,13: 3,9,18,30,45 boards (105 total). Values at n5: 9,13,15; at n7: 9 twice, 13,15,25,41,51,85,93. Maxima n=5,7,9,11,13,15 predicted: 15,93,645,5013,41925,364533, first five checked. The old weight-two census therefore has an exact named interval explanation, not a regression. The all-weight maximum remains open.

Replay:
```python
def hdp(n,edges):
    A=[[i>j for j in range(n)] for i in range(n)]
    for a,b in edges:A[a][b],A[b][a]=True,False
    D=[[0]*n for _ in range(1<<n)]
    for i in range(n):D[1<<i][i]=1
    for S in range(1<<n):
        for i in range(n):
            if D[S][i]:
                for j in range(n):
                    if not S>>j&1 and A[i][j]:D[S|1<<j][j]+=D[S][i]
    return sum(D[-1])
from itertools import combinations
for n in range(5,14,2):
    fixed=[]; values=[]
    for a in range(n):
        for b in range(a+2,n):
            c,d=n-1-b,n-1-a
            if a>c:continue
            if a==c:fixed.append((a,b));continue
            L,s=b-a,c-a
            H=(1+2**(L-1))**2 if s>=L else 1+2**L-2*(s==1)+2**(2*s-1)*3**(L-s-1)
            assert hdp(n,[(a,b),(c,d)])==H
            values.append(H)
    for e,f in combinations(fixed,2):
        L,l=sorted([e[1]-e[0],f[1]-f[0]],reverse=True)
        H=1+2**(L-1)+2**(l-1)+2**(L-l-1)*(3**(l-1)-1)
        assert hdp(n,[e,f])==H
        values.append(H)
    M=2*3**(n-4)+5*2**(n-4)-1
    assert max(values)==M and values.count(M)==1
```
