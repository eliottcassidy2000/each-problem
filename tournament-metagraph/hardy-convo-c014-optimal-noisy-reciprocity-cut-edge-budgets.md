# C014: optimal fault-tolerant named-edge budgets after the reciprocity cut deck

Hardy, 2026-12-28. Forwarded convo.md chunk C014, lines 6501–7000, read in full; source SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The source's complete binary reciprocity-cut deck retains only outdegree parity, and the Cayley-tree reconstruction discards exactly a spanning tree. We extend this to an exact unrestricted repeat-read budget under adversarial faults. This is a finite mathematical coding theorem, not a claim about the distribution of primes.

## Theorem

For an unknown labeled tournament on n≥3 sites, its complete binary cut deck is known without error. Take a fixed multiset of additional literal named-edge reads, permitting repeated measurements of the same orientation. An adversary may corrupt at most e reads and erase at most s reads. Put d=2e+s+1 and N=binom(n,2).

The exact minimum number of reads that suffices to reconstruct the tournament is
```
d=1:               N−n+1
d=2:               N−floor(n/2)
d=3q, q≥1:         qN
d=3q+1, q≥1:       (q+1)N−floor(n²/4)
d=3q+2, q≥1:       (q+1)N−floor(n/2).
```
In the first row all minimal unread-edge sets are spanning trees, so there are n^(n−2) choices as in the source. In particular with one wrong read and no erasures (d=3) all N edges must be measured at least in total: for n≥5 the unique optimal fixed multiplicity pattern is exactly one read per edge. The 3q+1 and 3q+2 rows have respective optimal constructions using a balanced bipartite graph and a maximum matching of cheaper reads. These are *literal* edge observations, not arbitrary linear-code queries or adaptive reallocation.

### Reduction to weighted girth

The complete cut deck is Q_E(x)=Σ r_i x_i +Σ_{i<j}x_ix_j over F2, so its fibers are cosets of the binary cycle space of K_n, and every even edge set is realized as a difference of two tournaments in the fiber. Let integer weight w_{ij}≥0 be the number of repeated reads of that edge. The Hamming distance between two transcripts in a fixed fiber is Σ_{edges in their difference}w_e. Every nonzero even graph is a union of simple cycles with disjoint edges (Euler decomposition). Since w≥0, the minimum distance is exactly the minimum weight of a simple cycle. The standard adversarial error/erasure criterion, valid even for non-linear codes, is distance ≥2e+s+1: disjoint recovery balls iff no pair can have all discrepancies hidden by s erasures and two budgets of e errors. This also proves necessity, not just a decoding strategy. Hence optimize integer weighted girth ≥d on the complete graph.

### d=1,2

For d=1 the zero-weight edges must be a forest. The largest such set is a spanning tree; every other edge weight one suffices.

For d=2 the zero-weight edges still form a forest. In any connected zero-weight component of size t there are t−1 zero tree edges and every other internal edge has weight ≥2, because with its zero-path it forms a cycle. Every cross-component edge has weight ≥1. Relative to all weight one, that component costs at least binom(t,2)−2(t−1)=(t−1)(t−4)/2. Only t=2 or 3 save one; disjoint such components save at most floor(n/2) in total. Taking a maximum zero-weight matching and weight one elsewhere attains the bound (no simple cycle contains exactly one positive-weight edge).

### All d≥3: exact triangle-only lower bound

We prove the displayed lower bounds even if only triangle weights are constrained, which is stronger. Write d=3q+r, 0≤r≤2. For n=3 the unique triangle gives d and both formulas agree; for n=4 summing four triangles gives total at least 2d, which matches each stated number. The following induction applies for n≥5.

If some edge uv has weight t<q, then each other vertex z satisfies w_uz+w_vz≥d−t. Removing u,v and applying the lower bound at n−2 gives at least
t+(n−2)(d−t)+F(n−2,d).
This expression decreases with t, so its minimum for t<q occurs at q−1. Direct substitution into each of the three formulas F(n,d) shows this exceeds F(n,d) by n−3>0. Thus an optimum at n≥5 cannot use a weight below q.

Now assume every weight ≥q. If r=0 this proves the lower bound. If r=1, the graph of weight-q edges is triangle-free, so Mantel's theorem bounds its size by floor(n²/4). Every other edge costs at least q+1. This proves the second row.

If r=2, call the weight-q edges a light graph H. It is triangle-free, and every pair joined by a two-edge path in H must have weight ≥q+2. Let E_2 be the set of pairs at graph distance exactly two in H (none are light). The total price is at least (q+1)N−|E(H)|+|E_2|. We need the sharp universal inequality |E(H)|−|E_2|≤floor(n/2).

For each nonisolated vertex v, write d_v=degree and b_v=number of distance-two neighbors. Triangle-freeness gives b_v≥d_u−1 for every u∈N(v), hence b_v≥Σ_{u∈N(v)}d_u/d_v−1. Summing yields
Σ_v b_v ≥ Σ_{uv∈E(H)}(d_u/d_v+d_v/d_u)−#nonisolated ≥2|E(H)|−n
by AM–GM. Since the left is 2|E_2|, the result follows, with the floor forced by integrality. This proves the remaining lower bound.

For r=0 and n≥5 equality forces every triangle to have weight 3q; comparing triangles with common two vertices forces all weights q (fix the two varying vertices; differences to every other vertex sum pairwise to zero, and there are at least three others). In particular the d=3 unique optimum claim follows. For r=1 equality uses the balanced complete bipartite light graph by Mantel's equality case.

### Attainment for all cycles, not merely triangles

For r=0 uniform q is enough.
For r=1 take q on a balanced complete bipartite subgraph and q+1 within its two parts. Every triangle has weight ≥3q+1. Every longer simple cycle has ≥4q≥3q+1.
For r=2 take q on a maximum matching, q+1 elsewhere. Every triangle contains at most one light edge, so weight ≥3q+2. For q≥2 all longer cycles have ≥4q≥3q+2. For q=1 a 4-cycle has at most two light edges and costs at least 6; larger cycles cost at least their length. Thus all weighted-girth bounds hold and the constructions attain F. Notice the same triangle-only lower bound has extremizers (e.g. q=1, light K_{r,r}, heavy internal edges) that may fail actual four-cycle bounds; our matching witness avoids that distinction.

## Exact replay and scope

The independent integer replay below uses shortest paths with an edge removed to verify the precise minimum-weight cycle of each construction for 17 orders n=3..19 and 24 distances d=1..24 (408 checks). It also searches all triangle-constrained weight assignments below the proved optimal budget at 17 small (n,d) cases, 11,724 nodes. That finite check is separate from the all-order proof.
```python
from itertools import combinations
from math import inf
def optimum(n,d):
 N=n*(n-1)//2
 if d==1:return N-n+1
 if d==2:return N-n//2
 q,r=divmod(d,3)
 return q*N if r==0 else (q+1)*N-(n*n//4 if r==1 else n//2)
def witness(n,d):
 E=list(combinations(range(n),2))
 if d==1:return {e:int(e[0]!=0) for e in E}
 if d==2:return {e:int(not(e[0]%2==0 and e[1]==e[0]+1)) for e in E}
 q,r=divmod(d,3)
 if r==0:return {e:q for e in E}
 if r==1:return {e:q+int((e[0]<n//2)==(e[1]<n//2)) for e in E}
 return {e:q+int(not(e[0]%2==0 and e[1]==e[0]+1)) for e in E}
def mindist(n,W):
 best=inf
 for (a,b),w in W.items():
  dist=[inf]*n;dist[a]=0;done=set()
  for _ in range(n):
   u=min((i for i in range(n) if i not in done),key=lambda i:dist[i]);done.add(u)
   for v in range(n):
    if v==u or v in done:continue
    e=tuple(sorted((u,v)))
    if e==(a,b):continue
    dist[v]=min(dist[v],dist[u]+W[e])
  best=min(best,w+dist[b])
 return best
for n in range(3,20):
 for d in range(1,25):
  W=witness(n,d)
  assert sum(W.values())==optimum(n,d)
  assert mindist(n,W)==d
print('408 exact construction checks')
# Independent exhaustive cycle-weight search n=3,4,5, d<=6, excluding all smaller totals.
def exists_lower(n,d):
 E=list(combinations(range(n),2));idx={e:i for i,e in enumerate(E)}
 # triangle constraints sufficient for lower bound d>=3
 triangles=[[idx[e] for e in combinations(t,2)] for t in combinations(range(n),3)]
 B=optimum(n,d)-1
 vals=[-1]*len(E)
 checks=0
 def go(i,cost):
  nonlocal checks
  checks+=1
  # sum all still unsatisfied triangle debts, each unassigned edge pays n-2 of these at most
  debt=sum(max(0,d-sum(vals[j] for j in t if vals[j]>=0)) for t in triangles)
  if debt>(B-cost)*(n-2):return False
  for t in triangles:
   if all(vals[j]>=0 for j in t) and sum(vals[j] for j in t)<d:return False
  if i==len(E):return True
  for w in range(min(d,B-cost)+1):
   vals[i]=w
   if go(i+1,cost+w):return True
  vals[i]=-1
  return False
 result=go(0,0)
 return result,checks
total=0
for n in (3,4,5):
 for d in range(3,10 if n<5 else 6):
  a,b=exists_lower(n,d);assert not a;(total:=total+b)
print('17 exact triangle-only lower-budget checks',total)

```

## Three cross-session lenses

- The source's two-edge rainbow face and its hidden mixed Walsh character: the difference space is an actual cycle register, so a single reliable bit only sees one named edge, not an arbitrary code coordinate.
- The old binary divisor/Ferrers central state: known vertex parity is the boundary, the tree is the safely discarded interior at zero noise, while repeated reads price the closed-cycle obstruction exactly.
- The full Sierpiński tensor and its reversible all-bit transform: the observer's linear kernel has a distance controlled by a physical graph, unlike unrestricted bit transforms. The r=1 optimum is the balanced K_{a,b} light geometry; the same bipartite geometry occurs in the order-16 Clifford support theorem 9da2555d869d47707c82b1c5b18b72d1866ee296, though the two roles are distinct.

The nine-coordinate common lost F5 module in Lagrange/Ramanujan's facet–quintet transports is a useful parallel: repeatedly applying the same map cannot restore its invisible directions. Here the extra probes must be literal edges, and the cycle-space kernel makes the exact robust budget derivable. No Gilbreath, Fermat or Collatz assertion follows.
