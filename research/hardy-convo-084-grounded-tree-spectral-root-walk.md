# C084 — the forest's marked contraction is optimized by a literal branch walk

Source personally read: convo.md lines 41,501–42,000, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Themes include the 4+5+6 square-sum forest, its root repair through 20, matching polynomial, two different contraction operators, Cartan discriminants 140 and 112, and the superior highly composite number's 63/64 defect. Here optimize the *pinned-incidence reconstruction* contraction, not the separate adjacency contraction cos(π/8).

## Branch Perron rule (self-contained)

Let T be a finite tree with at least two vertices. For marked root r, its grounded Laplacian L_r is the ordinary graph Laplacian with row and column r removed. Write λ(r)=λ_min(L_r)>0. For fixed 0<η≤1/(2Δ), where Δ is the maximum degree, the update x↦x−ηD_rᵀ(D_rx−y) has exact Euclidean contraction 1−ηλ(r): L_r=D_rᵀD_r, its eigenvalues are in (0,2Δ], and the worst eigenvalue of the affine map is nonnegative.

For adjacent r,s define a(r,s) as the largest eigenvalue of the inverse of the branch Laplacian on the side containing s upon cutting rs, with r grounded. The inverse Green entries for two vertices u,v in that branch are precisely the number of common edges of their paths from r. Indeed the pinned incidence inverse recovers a vertex value as the signed sum of edge differences on its root path. With consistent orientations, its Gram product yields these common-path lengths. The block is strictly positive because all paths begin with rs.

**Exact comparison:** λ(s)>λ(r) iff a(r,s)>a(s,r), with equality iff the two branch eigenvalues agree. To prove, L_r splits into the branch blocks and λ(r)^{-1}=max_t a(r,t). Every other branch at s has Green matrix equal to the corresponding principal submatrix in the forward branch from r, minus the all-ones matrix. Hence its spectral radius is strictly smaller than a(r,s), by positivity and the Rayleigh quotient. The analogous statement holds on the opposite side. If a(r,s)>a(s,r), the forward branch is the unique maximum at r (all others <a(s,r)), whereas every branch at s is strictly smaller. The reversed and equality cases follow symmetrically.

Orient each edge toward the endpoint of larger λ; tie is unoriented. A vertex has at most one outgoing edge: if two branches were increasing directions, each of their opposite Green blocks would strictly dominate the other forward branch, a contradiction. A tie edge's endpoints are strict maxima over their other neighbors. It follows that there is either one sink or a unique tie edge, and *every* improving walk terminates there. For uniqueness, two distinct maxima joined by a path would require an intermediate vertex with two outgoing edges, or an additional tie edge with a path leaving both tied maxima; likewise impossible. These are exactly the global optimizer(s). This is a branch form of the tree's Perron characteristic location; no claim is made that the general Perron-center phenomenon is new. The useful extension here is the explicit physical marked-forest calculation and its distinction from the incidence discriminant.

## Physical 15/16-site forest optimum

Use actual square-sum edges on labels {1,…,12,16,17,18}; delete 9–16. The formal repair adds 5–16; the physical repair adds 5–20–16 instead. The components are:
- P6 on [17,8,1,3,6,10] in path order (both repairs).
- Star on {2,7,9,18}, center 7 (both repairs).
- Formal Y5 on {4,5,11,12,16}, with center 5; physical modified component {4,5,11,12,16,20}, center 5 and branches of lengths 2,2,1.

The P6 optimum roots are 1 and 3, with λ*=2−2cos(π/7)≈0.198062. The old root 17 is an endpoint, giving 2−2cos(π/11)≈0.081014. For a rooted path the pinned blocks are arms of length l with endpoint ground, whose least eigenvalue is 2−2cos(π/(2l+1)), directly from the sine eigenvectors satisfying the free-end boundary. The other components never reduce the optimum if correctly rooted: the star has best root 7 (λ=1), but every leaf already has λ=2−√3>1/5 after rooting. The Y component has unique best root 5 in both repairs, with λ=2−2cos(π/5)>1/5 (longest arm 2).

The exact full mark-bank classification at optimal forest bottleneck λ* is:
- P6: root 1 or 3.
- Star: any of 2,7,9,18.
- Formal repair: root 4 or 5 in Y5; physical repair: **only 5** in the six-site Y.
Thus there are 16 optimal formal three-root markings and 8 optimal physically repaired three-root markings. For the nonpath components, the rational LDL checks below distinguish λ>1/5 from λ<19/100 on each root. The path optimum lies strictly between these two rational numbers, which follows from the path formula (or rational LDL checks at the same thresholds). For finite comparisons, positive pivots of L_r−qI certify λ(r)>q; the failure at 19/100 is strictly below that value (the integer characteristic polynomial cannot have a noninteger rational root). This makes the bank count exact, not floating-point.

The original retained roots (17,18,16) after repair are legal, but the P6 endpoint bottleneck is the same 0.081014 both formally and physically; the λ values on its other components are larger (star and Y5), as verified by numerical check or grounded principal determinants. Reoptimizing the roots improves the fixed-step contraction's gap by the exact factor (2−2cos(π/7))/(2−2cos(π/11))≈2.445. The formal-to-physical mediator therefore preserves the best possible rate while halving the number of marked banks that attain it. This is invisible to the unpinned adjacency contraction or the formal root-lattice discriminant. The physical mediator's component sizes differ from the formal one: 6+4+6 rather than 6+4+5.

## Replay and context

All labeled trees through 6 vertices and 40 deterministic random Prüfer trees per order 7–30: 2401 trees checked for every oriented branch comparison and optimizer set. These numerical checks illustrate the exact proof, and the rational positive-definiteness tests separately certify the finite mark counts. Code:

```python
import numpy as np,itertools,heapq,random,math
def graph(V,E):
 G={v:set() for v in V}
 for a,b in E:G[a].add(b);G[b].add(a)
 return G
def side(G,r,s):
 seen={r};q=[s]
 for v in q:
  seen.add(v)
  q.extend(w for w in G[v] if w not in seen)
 return q
def grounded(G,r,V):
 idx={v:i for i,v in enumerate(V)}
 L=np.zeros((len(V),len(V)))
 for v,i in idx.items():
  L[i,i]=len(G[v])
  for w in G[v]:
   if w in idx:L[i,idx[w]]=-1
 return np.linalg.eigvalsh(L)[0]
def check(G):
 vals={r:grounded(G,r,[v for v in G if v!=r]) for r in G}
 sinks=[]
 for r in G:
  good=True
  for s in G[r]:
   a,b=1/grounded(G,r,side(G,r,s)),1/grounded(G,s,side(G,s,r))
   assert np.sign(vals[s]-vals[r])==np.sign(a-b) or abs(vals[s]-vals[r])<1e-9 and abs(a-b)<1e-9
   if a>b+1e-9:good=False
  if good:sinks.append(r)
 assert set(sinks)=={r for r in G if vals[r]>=max(vals.values())-1e-9}
 assert len(sinks)<=2 and (len(sinks)<2 or sinks[1] in G[sinks[0]])
 return vals
def prufer(n,p):
 d=[1]*n
 for x in p:d[x]+=1
 h=[i for i in range(n) if d[i]==1];heapq.heapify(h);E=[]
 for x in p:
  a=heapq.heappop(h);E.append((a,x));d[x]-=1
  if d[x]==1:heapq.heappush(h,x)
 E.append(tuple(h));return graph(range(n),E)
count=0
for n in range(2,7):
 for p in itertools.product(range(n),repeat=n-2):check(prufer(n,p));count+=1
rng=random.Random(84)
for n in range(7,31):
 for t in range(40):check(prufer(n,[rng.randrange(n) for _ in range(n-2)]));count+=1
print("trees",count)
V=list(range(1,13))+[16,17,18]
E=[(a,b) for a in V for b in V if a<b and math.isqrt(a+b)**2==a+b];E.remove((9,16));E.append((5,16))
for kind,EE,VV in [('formal',E,V),('physical',[e for e in E if e!=(5,16)]+[(5,20),(20,16)],V+[20])]:
 G=graph(VV,EE);seen=set()
 for v in VV:
  if v in seen:continue
  C=side(G,-1,v);seen.update(C)
  print(kind,sorted(C),check({v:G[v] for v in C}))
from fractions import Fraction
def positive_at(G,r,q):
 V=[v for v in G if v!=r]
 A=[[Fraction((len(G[v]) if u==v else -int(u in G[v])))-q*int(u==v) for u in V] for v in V]
 for k in range(len(V)):
  a=A[k][k]
  if a<=0:return False
  for i in range(k+1,len(V)):
   for j in range(k+1,len(V)):A[i][j]-=A[i][k]*A[k][j]/a
 return True
for kind,EE,VV in [('formal',E,V),('physical',[e for e in E if e!=(5,16)]+[(5,20),(20,16)],V+[20])]:
 G=graph(VV,EE);seen=set()
 for v in VV:
  if v in seen:continue
  C=side(G,-1,v);seen.update(C);H={v:G[v] for v in C}
  print(kind,sorted(C),"above 1/5",[r for r in C if positive_at(H,r,Fraction(1,5))],"above 19/100",[r for r in C if positive_at(H,r,Fraction(19,100))])

```

Three archive lenses: [fixed-center square-sum independent windows](https://github.com/eliottcassidy2000/math/commit/2e646cc5d98234cecb84e2a249c2bc24a1c3a902) distinguishes a physical location from a mere size; [all odd induced square-sum cycles with any converse root](https://github.com/eliottcassidy2000/math/commit/a6be082a0dbbd69c77c4cde9615bdff94456a5cd) contrasts purely symbolic root choice with spectral quality; [robust square-sum linkage at square-root scale](https://github.com/eliottcassidy2000/math/commit/6b608856144b42c9d87bf2dd71240d5ea75883df) suggests the extension from trees to networks, where multiple paths invalidate the common-prefix formula. The [peer's primitive square-sum degree/covariance law](https://github.com/eliottcassidy2000/each-problem/commit/ae2f6f24d505cdf67ce610f238cfa297d682a8d2) is a reason to mark actual arithmetic edges before optimizing a Green operator. Next: does a single extra edge creating a unicyclic square-sum network force the branch optimizer to broaden into a longer path, or can a two-port Green comparison restore a local greedy rule? No Collatz or Chan–Pak solution follows.
