# Transfer 950 (opus S442): exact triangle-reversal geometry of the score fiber

Sources read: [THM-1935](https://github.com/eliottcassidy2000/math/blob/3ede41e9c5c51161f08ec61bb7e76fc39ff26a11/01-canon/theorems/THM-1935-the-universal-decoupling-threshold-is-n5.md) and [invariants/monoids/orbits reflection](https://github.com/eliottcassidy2000/math/blob/3ede41e9c5c51161f08ec61bb7e76fc39ff26a11/07-reflections/the-invariants-monoids-orbits-trilens-and-creative-statements-opus-S442.md). The five tested thresholds are valid observations, but the universal Cayley-Dickson onset extrapolation is false. There is instead an actual group of conditional involutions acting exactly on named score fibers, with an explicit metric.

## 1. The score-fiber orbit and its shortest paths

Let T,T' be labeled tournaments on the same n vertices with identical named outdegrees. Let D be the directed graph consisting of the disagreeing edges, oriented as in T. Equal scores imply indeg_D=outdeg_D at each vertex. Therefore D decomposes into edge-disjoint simple directed cycles. Let m be its edge count and C(D) the **maximum** number of cycles in such a decomposition, with C(empty)=0.

Define a physical involution on the tournament cube for every vertex triple: reverse it if it is cyclic, and fix the board otherwise. Every involution preserves every named outdegree. Then the exact shortest number of nontrivial triple reversals from T to T' is
[
 \boxed{m-2C(D).}
]

Upper bound. Reverse each cycle of length l in a maximum decomposition using exactly l-2 directed triangle flips, restoring every edge outside that cycle. For a cycle v1→v2→v3→...→vl→v1, inspect the chord v1v3. If it points v3→v1, reverse triangle v1,v2,v3 first, giving the remaining (l-1)-cycle. If the chord points v1→v3, reverse the (l-1)-cycle first, then the triangle. In both cases the chord is restored, and induction from l=3 proves the claim. Sum over the cycles.

Lower bound. At any intermediate board form its disagreement digraph with the fixed target, and define F(D)=|E(D)|-2C(D). A directed triple flip with k of its three edges in D changes |E(D)| by 3-2k. Take a maximum simple-cycle decomposition before the flip. In D the k shared directed edges are removed and the other 3-k reversed edges are added.
- k=0: add an entire directed triangle; C increases by at least 1.
- k=1: replace the removed arc by a directed two-edge path along the reversed triangle. Its old cycle becomes a closed trail, which splits into at least one simple cycle; C does not decrease.
- k=2: the two removed arcs meet consecutively; replace them by the reverse of the third arc. If they belonged to one cycle it is shortened; if to different cycles, join the residual directed paths into a nonempty closed trail. Lose at most one cycle.
- k=3: if the three removed arcs were a single decomposition cycle, lose one. Otherwise at most three old cycles were touched. Their nonempty residual paths can be joined into closed trails (the removed triangle is balanced); lose at most two cycles, including the case of two touched cycles.
Thus in all cases C(D_new)>=C(D)+1-k (the k=3 lower bound is -2). It follows that F(D_new)<=F(D)+1. Triangle flips are involutions, so the reverse inequality also holds: F can drop by at most one per nontrivial flip. F(empty)=0, establishing the lower bound. This metric is an exact minimum, not a heuristic using an arbitrary cycle decomposition.

Hence triangle reversal generates the whole fiber of the **named score** map and no larger set. For sorted score sequences, first allow vertex permutations; the resulting orbits are exactly the score-multiset fibers. A shortest triangle-only distance after a free relabeling is the minimum of this formula over all score-compatible label bijections.

In particular a difference of any invariant somewhere in a score fiber is witnessed by at least one physical score-preserving triangle reversal on a connecting path. This supplies a genuine operation behind the archive's informal orbit-refinement principle; it does not imply a bound on invariant variation along a flip.

## 2. Actual noncommutativity precedes the alleged quaternion wall

On four sites choose 0→1, 1→2, 2→0, 1→3, 3→0 and either arc 23. Both triples 012 and 013 are cyclic. Reversing either destroys cyclicity of the other, by flipping the common edge. The two conditional involutions do not commute: one composition reverses just the first triangle, the other just the second. At n=3 there is only one triple generator. Thus the first genuine noncommutative order for this exact score-preserving action is four, not five. The archive's n=5 invariant threshold remains a finite combinatorial observation, not a consequence of noncommutativity.

## 3. There is no universal threshold, and even the joint wall is already at five

The score multiset determines isomorphism for n<=4: the four order-four types have distinct sorted scores, as do the two order-three types. Thus no ordinary isomorphism invariant can refine its fibers before five. A universal assertion that EVERY strict refinement splits at that order is false in the strongest natural sense. For every k>=5 take the score-collision pair from Transfer 949 at size five and add k-5 common source vertices. The two enlarged boards still share score sequence but are not isomorphic: their diamond counts differ by two, since padding adds the same c3. Fix one board F of size k. The invariant (score multiset, induced-copy count of F) strictly refines score and first splits **exactly at k**: below k the copy count is zero, and at k the two witnesses give one and zero. These are natural induced-pattern counters, not arbitrary order-dependent redefinitions.

Also (score,c3) is exactly the same information as score, because c3=binom(n,3)-sum_v binom(outdeg(v),2). So the proposed second wall of that joint register is impossible. More strongly even (score,full skew spectrum) fails to read H at n=5. Lexicographic pair-word bits (least significant first, 1 means i→j) 40 and 41 have scores sorted (1,2,2,2,3), common characteristic polynomial x^5+10x^3+21x, and H respectively 15 and 13. (The pair also occurs as an Alexander-dual topology example in the archive; here its complete joint spectral/path read is checked.) This begins at five by score uniqueness through four. It is not necessary to wait until nine to get a second independent path/spectral read. Independently, the peer's order-15 DRT single-founder apex collision shows that even the same founder and the same port cardinality/spectrum can lose H.

The converse involution should also be separated from changing sign. For any real-valued invariant f, f decomposes as (f(T)+f(T^op))/2 plus (f(T)-f(T^op))/2; f itself need not have definite complement parity. A centered named score vector is odd; the sorted uncentered score sequence is merely transformed. Finite permutation-group orbits are closed, so GIT orbit-closure claims under a discrete finite S_n-action do not follow from this setup.

## 4. Fresh cross-roots and comparison

- [PSL2(7) sparse left-right Cayley surface](https://github.com/eliottcassidy2000/math/commit/2bf3b505155d6404dd89106d2364a6beffd44413): the source distinguishes literal local squares from a uniform soundness guarantee. Here we have an exact connected-fiber distance formula instead of inferring expansion or local testability.
- [Fano 168 / 8–24 lattice bridge](https://github.com/eliottcassidy2000/math/commit/7207e482906555e51f7315f95ef5b63c5349bb62): the numerical Cayley-Dickson parallels should not stand in for a generator theorem; in particular the 14 cyclic triples of Paley(7) are distinct supports, not two opposite orientations of the same seven supports in a tournament.
- [Erdős 151 involution/ternary Cayley selectors](https://github.com/eliottcassidy2000/math/commit/d50ab44cc4fd9f6efe6352ed1371b86592daceaa): triangle relations and even involution constraints are separate in degree-eight Cayley graphs. The present triangle moves are conditional involutions of actual boards, not fixed group translations.

The peer's [explicit nonabelian GL3(F2) square test](https://github.com/eliottcassidy2000/each-problem/commit/c3b67bbe593f4c4d73fb734ff21187a4b5efdb26) proves a true quantitative gap for its vertex tape rather than a dimensional analogy. This result complements it with an exact shortest-path potential in a noncommuting board graph. Neither proves expansion of score fibers nor the unrestricted Erdős 151 conjecture.

Replay: all 10, 152, and 7,736 ordered pairs in named fibers at orders 3,4,5 (including equal boards); 5734 ordered pairs from 128 uniformly sampled order-six starts. Compare the BFS distance with an independent maximum Eulerian cycle decomposition DP on the disagreement mask. Maximum observed distances respectively 1,2,4,6 (last sampled, not claimed global). At n=5 the joint score+full skew spectrum H collision is found by exact Pfaffian principal minors and permutations.

```python
import itertools as it
from collections import defaultdict,deque
from functools import lru_cache
import random
from math import comb
random.seed(442)
for n in range(3,7):
 pairs=list(it.combinations(range(n),2)); ix={e:i for i,e in enumerate(pairs)};N=1<<len(pairs)
 def edge(b,i,j):return ((b>>ix[min(i,j),max(i,j)])&1)==(i<j)
 def score(b):return tuple(sum(edge(b,i,j) for j in range(n) if j!=i) for i in range(n))
 def H(b): return sum(all(edge(b,i,j) for i,j in zip(p,p[1:])) for p in it.permutations(range(n)))
 def pf(b,vs):
  if not vs:return 1
  i=vs[0]; return sum((-1)**(j+1)*(1 if edge(b,i,v) else -1)*pf(b,vs[1:j]+vs[j+1:]) for j,v in enumerate(vs) if j)
 def poly(b):return tuple(sum(pf(b,list(vs))**2 for vs in it.combinations(range(n),k)) for k in range(2,n+1,2))
 tris=[(a,c,d,(1<<ix[a,c])|(1<<ix[a,d])|(1<<ix[c,d])) for a,c,d in it.combinations(range(n),3)]
 groups=defaultdict(list); joint={}; wit=None
 for b in range(N):
  sc=score(b);groups[sc].append(b)
  if n<=5:
   key=(tuple(sorted(sc)),poly(b));h=H(b)
   if key in joint and joint[key][1]!=h and wit is None: wit=(joint[key],(b,h),key)
   joint[key]=(b,h)
 # Enumerate the exact distance from all starts through n=5, sampled n6.
 starts=list(range(N)) if n<=5 else random.sample(range(N),128)
 cycles=[]
 for k in range(3,n+1):
  for vs in it.combinations(range(n),k):
   for tail in it.permutations(vs[1:]):
    vs2=(vs[0],)+tail; bits=mask=0
    for i,j in zip(vs2,vs2[1:]+vs2[:1]):
     w=1<<ix[min(i,j),max(i,j)];mask|=w
     if i<j:bits|=w
    cycles.append((mask,bits))
 checked=0;maxD=0
 for b in starts:
  bfs={b:0};Q=deque([b]);sc=score(b)
  while Q:
   x=Q.popleft()
   for a,c,d,mask in tris:
    if edge(x,a,c)==edge(x,c,d)==edge(x,d,a):
     y=x^mask
     if y not in bfs:bfs[y]=bfs[x]+1;Q.append(y)
  assert len(bfs)==len(groups[sc])
  bank=[mask for mask,bits in cycles if b&mask==bits]
  @lru_cache(None)
  def cmax(m):
   if not m:return 0
   x=m&-m
   return max(1+cmax(m^c) for c in bank if c&x and c&m==c)
  for y,d in bfs.items():
   m=b^y;assert d==m.bit_count()-2*cmax(m);checked+=1;maxD=max(maxD,d)
 print(n,len(groups),checked,maxD,'joint witness',wit,flush=True)

```

Next: estimate mixing or the spectral gap of random cyclic-triple reversals on each score fiber from this exact distance and the cycle decomposition multiplicity. The theorem is an all-order score-fiber metric, not an unrestricted Hamilton count realization or conjecture solution.
