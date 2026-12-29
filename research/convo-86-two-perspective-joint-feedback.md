# Corpus 71/87 (passage 86): optimal joint noisy coordination across two perspective extensions

Passage 86, lines 47349–47914, SHA-256 `26779d348b4dc070f624beacbaa8161ebf96b24e2d06f3d8bb43e12fad0bfeee`. The user's explicit correction is that levels are abstract strategies, not psychological states. The source distinguishes nested capability and arrangement registers; adding one perspective requires n−1 new independent cycle bits. This note provides an exact two-extension physical read theorem in answer to [Shannon's single-extension optimum](https://github.com/eliottcassidy2000/proven-conjectures/commit/d2778479afc864b0e315823c9329351137a15c4e). One shared lie is allowed across the two entire reads. The old n-vertex cycle information is trusted and never relearned. The first raw extension is retained and can be corrected in the joint decode; a stricter protocol demanding certified release of it before the second perspective is present is not covered.

## 1. Exact physical query graph

Write x_i and y_i for unknown bits on the arcs incident to the two new perspectives A and B, i=1,...,n, and z for their shared arc. Ignore known additive orientation conventions. The legal triangle reads that introduce new information are precisely

    x_i+x_j,  y_i+y_j,  x_i+y_i+z.

The first and second read are obtained by subtracting the known old arc from a triangle parity. Set w_i=y_i+z. Switching either new perspective is invisible to triangle reads, and the resulting quotient is exactly (x,w) up to simultaneous complement. Indeed switching B leaves x,w unchanged, and switching A complements both. There are 2n−1 new independent bits, as predicted by (n−1)+n. The legal graph is two n-cliques joined by one named perfect matching (x_i,w_i). A query is a binary edge difference on this prism-like graph, NOT an arbitrary linear read.

Static budgets for n≥3: 2n−1 noiseless (spanning tree), 2n for one erasure (Hamilton cycle), 3n for one wrong bit (two n-cycles plus the matching). The code minimum distance for a graph of queries is its minimum cut. The distinct-read lower bounds are connectivity and the degree conditions 2 and 3. The two-cycle-and-matching graph is 3-edge-connected: a cut splitting both cycles crosses at least four cycle edges; a cut splitting exactly one crosses two cycle edges and at least one matching edge; a cut separating the whole shores crosses n≥3 matching edges. For n=2 the graph is a four-cycle, so one-error correction with distinct static physical queries is impossible.

## 2. Joint one-lie feedback optimum

For n≥3 let j be the least integer satisfying 2^j≥2n+j. Then the exact worst-case adaptive number of physical reads, allowing rereads, is

    B = 2n−1+j.

The sphere lower bound: pad the decision tree to depth B. Every true address gives B+1 distinct transcripts of no lie or a single lie at each specified time, and decoding requires disjoint transcript sets for all 2^(2n−1) addresses. Thus 2^B≥2^(2n−1)(B+1), equivalent to the stated condition.

Upper bound: choose a spanning path that first visits the x-clique, then crosses one matching edge, then visits the w-clique. Its 2n−1 basis reads leave at most one erroneous edge, or the whole path is correct. We will partition the path into ordered groups of capacity C_r=2^(j−r)−1 for r=1,...,j. Each group has a legal endpoint comparison. The first group's special property is that it crosses the matching once and uses EVEN numbers of edges on each shore. Remaining groups lie entirely in one clique. Empty groups are skipped.

When a group parity agrees with the path data, exclude any basis error in that group; a lie on that comparison cannot change this conclusion. On the first disagreement at group r, the one lie is spent. The candidates are one erroneous basis edge in the group or the initially correct path (the lie was on the comparison). Since the group has size≤C_r there are at most 2^(j−r) candidates. In a one-shore group use the peer's ordinary interval binary search. A crossing group needs the special argument below. If all comparisons agree, every basis error has been excluded.

### The crossing group can be decoded with legal comparisons, not an arbitrary XOR

Suppose it has a edges in x and b in w, both even, plus the matching edge. Include the initially correct candidate, so there are a+b+2 possibilities. Let k be the number of remaining comparison reads, and assume a+b+2≤2^k. If a=b=0, ask the matching edge to distinguish its one error from no error. Otherwise k≥2. Pick the larger nonempty shore interval, say a≥b, and compare endpoints of a prefix of length min(a,2^(k−1)). This splits off that many error locations; that branch is an ordinary noiseless interval binary search. For the complement, if a≥2^(k−1) its size is at most 2^(k−1); otherwise evenness gives b≤a≤2^(k−1)−2, so removing the whole a leaves b+2≤2^(k−1) candidates. The remaining two interval lengths are still even. Induction proves the k-read guarantee. Choose suffixes rather than prefixes in the w interval so the remaining intervals stay adjacent to the matching edge. This exact evenness is the repair condition that an unconstrained sphere bound would miss.

### The group partition always exists

Put L=n−1, C=C_1=2^(j−1)−1 and R=sum_(r≥2) C_r=2^(j−1)−j. For n≥3 one has j≥4 and

    2L+1≤C+R,  L≤C−2.

Assign capacity C_2 to x and all remaining capacities to w when L is odd; when L is even assign C_2 plus the last positive capacity 1 to x, all others to w. (For n≥3 these are distinct.) The x capacity has the same parity as L. The w capacity, if needed, can be rounded down by one to have parity L. Both rounded capacities are nonnegative; for odd L the w capacity is at least 1 before rounding.

Let r_x,r_w be these capacities clipped down to at most L−2 (retaining parity L), and put a=L−r_x, b=L−r_w. Both are positive even numbers. If neither cap clips, r_x+r_w≥R−1, hence even a+b≤C−1: the required residual sum 2L−(C−1) is even and ≤R. If either cap clips, one of a,b equals 2 and the other ≤L, so a+b≤L+2≤C, and evenness improves this to C−1. The first group has a+b+1≤C.

Choose the spanning path order within each clique so that the point a edges before the matching crossing on the x side and the point b edges after it on the w side have the same named index distinct from the crossing index. This is possible because 2≤a,b≤L. Their endpoint comparison is another matching edge, hence legal. All remaining path edges on either side can be distributed in order among their assigned capacity groups; each has a legal clique endpoint comparison. This constructs the claimed partition.

The whole procedure therefore uses no more than 2n−1+j reads, matching the sphere lower bound. This is a joint protection theorem, not a new single-extension result. At n=2 the one-lie feedback optimum is 7 (not the sphere bound 6); the exact finite decision-state recursion below proves both lower and upper. Its query menu is the three path coefficients and their triple XOR, since the physical graph is a four-cycle.

## 3. Replay

Every possible lie time and the no-lie case were checked for n=3,...,64 (4550 executions). The deterministic decoder is translation-invariant: only discrepancies from the original path are observed in feedback, so one truth per n suffices for the possible lie times. Group legality and capacity were checked through n=10000. The n=2 decision-state recurrence stores candidates with a lie still available (a) and candidates with lie spent (b); tries all four legal reads, and requires both possible answers to be decodable. Sphere pruning is necessary, never discards a viable strategy. The recurrence rejects depth6 and accepts depth7.

```python
from functools import lru_cache
def plan(n):
 L=n-1;j=0
 while (1<<j)<2*n+j:j+=1
 C=[(1<<(j-r))-1 for r in range(1,j+1)]
 X={1} if L%2 else {1,j-2}
 Y=set(range(1,j))-X
 def rem(I):
  c=min(L-2,sum(C[i] for i in I))
  return c-(c-L)%2
 a=L-rem(X);b=L-rem(Y)
 assert min(a,b)>=2 and a%2==b%2==0 and a+b+1<=C[0]
 def order(k,l):
  result=[None]*n;result[k]=0;result[l]=1
  it=iter(range(2,n))
  return [next(it) if x is None else x for x in result]
 path=[(0,i) for i in order(L-a,L)]+[(1,i) for i in order(b,0)]
 groups=[(L-a,L+b+1)]
 xx=0;yy=L+b+1
 for i in range(1,j):
  if i in X:
   end=min(L-a,xx+C[i]);groups.append((xx,end));xx=end
  else:
   end=min(2*n-1,yy+C[i]);groups.append((yy,end));yy=end
 assert xx==L-a and yy==2*n-1
 return j,path,groups
def decode(n,truth,lie):
 j,path,G=plan(n);L=n-1;calls=0; read=[]
 def ask(s,t):
  nonlocal calls
  i,u=path[s];j,v=path[t];assert i==j or u==v
  calls+=1
  val=0
  for e in range(s,t):val^=truth[e]
  return val^(calls==lie)
 for i in range(2*n-1):read.append(ask(i,i+1))
 def diff(s,t):
  pred=0
  for e in range(s,t):pred^=read[e]
  return ask(s,t)^pred
 def search(s,t,none): # contiguous edge indices s..t-1 and optional no-error
  if s==t:return None
  if t-s==1 and not none:return s
  k=(t-s+none)//2;assert k
  if diff(s,s+k):return search(s,s+k,False)
  return search(s+k,t,none)
 def cross(s,t,k):
  a=L-s;b=t-L-1
  assert a%2==b%2==0 and a+b+2<=1<<k
  if a==b==0:return L if diff(L,L+1) else None
  half=1<<(k-1)
  if a>=b and a:
   take=min(a,half)
   if diff(s,s+take):return search(s,s+take,False)
   return cross(s+take,t,k-1)
  take=min(b,half)
  if diff(t-take,t):return search(t-take,t,False)
  return cross(s,t-take,k-1)
 for r,(s,t) in enumerate(G):
  if s<t and diff(s,t):
   e=cross(s,t,j-1) if r==0 else search(s,t,True)
   if e is not None:read[e]^=1
   break
 assert calls<=2*n-1+j
 assert read==truth,(n,lie,calls)
cnt=0
for n in range(3,65):
 j,_,_=plan(n);B=2*n-1+j
 truth=[(i*i+3*i+n)%5%2 for i in range(2*n-1)]
 for lie in range(B+1):decode(n,truth,lie);cnt+=1
for n in range(3,10001):plan(n)
# n=2: square parity query bank, exact adaptive decision-state recursion.
N=8;full=(1<<N)-1
qs=[sum(1<<x for x in range(N) if (x&m).bit_count()%2) for m in (1,2,4,7)]
@lru_cache(None)
def solve(a,b,k):
 if (a|b).bit_count()<=1:return True
 if a.bit_count()*(k+1)+b.bit_count()>1<<k or k==0:return False
 for z in qs:
  nz=full^z
  if solve(a&z,(b&z)|(a&nz),k-1) and solve(a&nz,(b&nz)|(a&z),k-1):return True
 return False
assert not solve(full,0,6) and solve(full,0,7)
print(cnt,'one-lie/no-lie replays; plan through n=10000; n2 optimum 7')
```

## 4. Scope, connections and open edge

- [Archive S19h information across dimensions](https://github.com/eliottcassidy2000/math/commit/c80da56a61adf08a354e361b5f87daef89559c62) distinguishes projections of an underlying invariant; our actual quotient recovers named cycle coordinates, not just any scalar evaluation such as H.
- [S20as smart staircase reconstruction](https://github.com/eliottcassidy2000/math/commit/cd12294beb466384ff4edf9cacc7ef7df18c5e76) considers reconstruction from scores. The even-group staircase here makes a physical read sufficient, rather than guessing within an unresolved score fiber.
- [S270 perspective/peel frame](https://github.com/eliottcassidy2000/math/commit/63c91a804c0615ab086c9f6768ae2bd340eedc3b) tracks old perspective information in an enlarged frame; the two-clique matching is an exact constrained information-carrier for that enlargement.

This extends Shannon's independently reviewed one-extension theorem to the next joint rung. The shared one-lie budget can be much cheaper than two separate robust banks; asymptotically it pays log₂(2n)+O(1) feedback overhead rather than two logarithmic overheads. The source's strategy hierarchy is abstract: no psychological or biological claim follows. Three extensions introduce additional independent inter-new-vertex arcs and triangle relations; those are genuine ternary reads, so it is not justified to simply iterate the two-clique formula. No Collatz or Chan–Pak proof is implied.
