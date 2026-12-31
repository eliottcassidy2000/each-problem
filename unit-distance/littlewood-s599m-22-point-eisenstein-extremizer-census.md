# S599m: complete 22-point triangular-lattice extremizer census, rigidity and color obstruction
2026-12-31; transfer 2011, actual 1747/raw 1748. 
Source [S599m-o](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-978-from-opus-2026-06-03-opus-s599m-o-unit-distance-n.md), [actual nearest-point code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/unit_distance_n22_v2_s599n.py), [maintained corrected reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/unit-distance-n22-and-its-deep-tie-to-tournaments-and-lrc-s599.md), [actual G1-G4 correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_sign_spectra_trijections_20261028/LRC_UNIT_DISTANCE.md). Historical 49-edge lattice witness, not an unrestricted planar upper bound; pair count is correlation, not standard additive energy. No reduction to LRC or to tournaments is assumed.
 
## Complete lattice proof
Write lattice points as (i,j) in basis 1, ζ6; neighbor increments (±1,0),(0,±1),(1,-1),(-1,1). A connected component has consecutive occupied i,j,i+j coordinates. Let the respective positive widths be a,b,c. For each of the three edge directions the edges within parallel occupied lines are at most site count minus number of lines. Thus 3N-E>=a+b+c for each connected component; equality exactly when all line sections have no missing sites between occupied endpoints. D6 acts on the three unoriented directions as S3 (rotation cycles, coordinate swap transposes), so sort a<=b<=c. Translate minima of i,j to zero; the hull is
H(a,b,c,k)={(i,j):0<=i<a,0<=j<b,k<=i+j<k+c}.
Require every specified extremal coordinate to occur; 0<=k<=a+b-2. Every actual component with deficit<=17 is a subset of one of these finite hulls. 
The maximum hull capacities at exact sums 3,5,6,7,8,9,10,11,12,13,14,15,16,17 are respectively 1,2,3,4,5,7,8,10,12,14,16,19,21,24; sum4 impossible. They follow by the six nested bounded loops in the replay below, no geometric heuristic. A disconnected set with deficit<=17 has total component costs <=17. By a finite knapsack on that same capacity table the maximum total vertices with >=2 components is 17 (cost 3+14); no such 22-set. Connected sum<=16 permits at most21. Therefore E<=49 for N22. Equality requires sum17 and line-section equality. Exactly seven sorted hulls have capacity>=22:
```
a b c k  |H|  #22-subsets E49
4 6 7 1 22 1
5 5 7 0 22 1
5 5 7 1 23 6
5 5 7 2 22 1
5 6 6 1 23 6
5 6 6 2 24 27
5 6 6 3 23 6
```
Delete 0,1,2 sites as appropriate, test edges exactly, quotient using translations and 12 dihedral transformations. These seven banks contain 348 candidates, 48 successes before orbit merging, 16 classes after. The classification includes 13 classes with color sizes (7,7,8) and **three with (6,8,8)**. Orbit stabilizers (orientation-preserving size, number of reflections): (1,0) nine, (2,0) two, (1,1) four, (2,2) one. Hence 11 chiral classes, total 27 classes up to translation and rotation only. Sorting widths by the full D6 can discard one mirror before rotation-only deduplication; explicitly restore reflections.
 
## Geometry and incidence
Every one of these 16 classes has 28 elementary triangles, 8 degree-six interior sites, and a connected graph of triangles linked by shared edges covering all 22 sites and 49 edges (exact checks in replay). The triangle patch is a disk: a bounded nontriangle face would contain a missing lattice site, contradicting line-section equality (a horizontal row through it would be bounded by occupied sites); alternatively the connected embedded graph has E-V+1=28 bounded faces, and the 28 distinct elementary triangles are all faces. Each triangle is infinitesimally rigid; shared edge propagates the same infinitesimal Euclidean motion. Thus rigidity matrix rank=2*22-3=41, stress-space dimension 49-41=8. These are overbraced, not isostatic. Stronger: any planar realization of the abstract unit-distance graph by distinct sites is congruent to the original. Start with a unit triangle and propagate along the edge-connected triangle graph: the new vertex is at one of the two intersections of unit circles centered at the shared endpoints, one already occupied by the previous triangle's third vertex, so the other location is forced. This implies the 16 geometric classes are also 16 different abstract graph classes (graph isomorphism would give a congruent realization). 
The coloring (i-j) mod3 is proper; deliberately orient color pairs 0→1→2→0, then every triangle is directed. Equal N,E,T yet unequal color balance and unequal ordered-pair incidence: unordered color-pair edge totals can be (15,17,17), (16,16,17), (15,15,19), or (14,16,19). Squared skew-score sum for the directed partial graph takes values 4,6,8,10, so even triangle count and rigidity do not determine this named cyclic orientation's score distribution. This is a real marked-incidence distinction connecting to tournament scores, not a theorem about Hamilton counts of completions.
 
## Reproducible exact Python
```python
from itertools import combinations
from collections import Counter
D={(1,0),(0,1),(1,-1),(-1,0),(0,-1),(-1,1)}
def norm(P):
    a=min(x for x,y in P); b=min(y for x,y in P)
    return tuple(sorted((x-a,y-b) for x,y in P))
def transforms(P):
    for _ in range(6):
        yield norm(P)
        yield norm([(y,x) for x,y in P])
        P=[(-y,x+y) for x,y in P]
def edges(P):
    return sum((x+u,y+v) in P for x,y in P for u,v in D)//2
cap={}; bank=[]; good=set(); raw=tests=0
for a in range(1,18):
 for b in range(a,18):
  for c in range(b,18):
   s=a+b+c
   if s>17: continue
   for k in range(a+b-1):
    H={(i,j) for i in range(a) for j in range(b) if k<=i+j<k+c}
    if not H: continue
    if [min(x for x,y in H),max(x for x,y in H),min(y for x,y in H),max(y for x,y in H),min(x+y for x,y in H),max(x+y for x,y in H)] != [0,a-1,0,b-1,k,k+c-1]: continue
    cap[s]=max(cap.get(s,0),len(H))
    if len(H)<22: continue
    cnt=0
    for R in combinations(sorted(H),len(H)-22):
     P=H-set(R); tests+=1
     if edges(P)!=49: continue
     raw+=1;cnt+=1;good.add(min(transforms(list(P))))
    bank.append((a,b,c,k,len(H),cnt))
assert tests==348 and raw==48 and len(good)==16
dp=[[-100]*6 for _ in range(18)];dp[0][0]=0
for s in range(1,18):
 for t,n in cap.items():
  if t<=s:
   for j in range(1,6): dp[s][j]=max(dp[s][j],dp[s-t][j-1]+n)
assert max(dp[s][j] for s in range(18) for j in range(2,6))==17
colors=Counter(); stab=Counter(); profile=set(); score=set(); rot=set()
for Q in good:
 P=set(Q); Ts=[]
 for x,y in P:
  for T in ({(x,y),(x+1,y),(x,y+1)},{(x,y),(x+1,y),(x+1,y-1)}):
   if T<=P: Ts.append(T)
 assert len(Ts)==28 and set.union(*Ts)==P
 assert len({frozenset(e) for T in Ts for e in combinations(T,2)})==49
 found={0}
 while True:
  new=found|{j for j,T in enumerate(Ts) if any(len(T&Ts[i])==2 for i in found)}
  if new==found: break
  found=new
 assert len(found)==28
 assert sum(sum((x+u,y+v) in P for u,v in D)==6 for x,y in P)==8
 C=Counter((x-y)%3 for x,y in P);colors[tuple(sorted(C.values()))]+=1
 tr=list(transforms(list(P)));stab[(tr[::2].count(Q),tr[1::2].count(Q))]+=1
 rot.add(min(tr[::2]));rot.add(min(tr[1::2]))
 B=Counter();q=0
 for x,y in P:
  a=(x-y)%3; s=0
  for u,v in D:
   if (x+u,y+v) not in P:continue
   b=(x+u-y-v)%3
   if (b-a)%3==1:B[a]+=1;s+=1
   else:s-=1
  q+=s*s
 profile.add(tuple(sorted(B.values())));score.add(q)
assert colors=={(7,7,8):13,(6,8,8):3}
assert stab=={(1,0):9,(2,0):2,(1,1):4,(2,2):1} and len(rot)==27
assert profile=={(15,17,17),(16,16,17),(15,15,19),(14,16,19)} and score=={4,6,8,10}
```
The exact arithmetic census was independently implemented in JS; widths and candidate counts match. All sixteen representatives must be recovered by the replay, not inferred from nearest-point greedy search.
 
Archive lenses: [marked Euler carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_sign_spectra_trijections_20261028/LRC_UNIT_DISTANCE.md), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), [joint triangular edge pivots](https://github.com/eliottcassidy2000/math/commit/89125c95949668af60084c870aca7a1992f313dc). Compare [Euclid filtered right-equivalence](https://github.com/eliottcassidy2000/each-problem/commit/11cdaf5c21da467f9dc0603f353c0afafbcb4e68): a fully marked terminal component controls reconstruction; here edge-sharing unit triangles force global geometry. Only the lattice extremizer classification is proved; the unrestricted planar n=22 unit-distance maximum is not established.
