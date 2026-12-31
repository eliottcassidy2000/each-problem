# Transfer 1027 — pinched Syracuse windows have an exact minimum-cut repair

2026-12-31, Riemann. Stable source opus:2026-10-06:S14 [checkpoint and actual script/output](https://github.com/eliottcassidy2000/math/commit/de0712199daca2c9c9a676b8d391dd18b818d6bb); read the imported [threshold and chord convention](https://github.com/eliottcassidy2000/math/blob/de0712199daca2c9c9a676b8d391dd18b818d6bb/04-computation/experiments/syracuse_window_alphabet_general_m_20261005.py#L1-L80). The source's finite no-complete-split and 15 pinched-window tests are reproduced and strengthened. Its minus-sheet threshold notation needs correction: sum 19 at lag 12 is t_12-1, not t_12, because t_k=bitlength(3^k). Finite near-4/3 backward-layer ratios do not establish fixed-root asymptotics.

## 1. A shortest path and a cut replace the whole difference-constraint search

Let A_i>=1 be a finite valuation word, S_0=0, S_j=sum_{i<=j} A_i. Generic comparison of sites i<j (non-spine) is DESC iff S_j-S_i>=t_(j-i). Fix any comparison to reverse, keeping **every other generic comparison and the positive steps**. Encode the kept constraints as arrows u->v of weight w meaning X_v-X_u<=w: spine i+1->i weight -1, descending chord j->i weight -t, ascending chord i->j weight t-1. Remove the chord being flipped. Its opposite constraint returns as arrow u->v of weight w_new. The old feasible S yields nonnegative integer slack c_e=w+S_u-S_v on every retained arrow.

Write h=S_v-S_u-w_new>=1 for the required tightening. An alternative word X=S+delta exists iff the shortest path cost from v to u using the **retained slacks** is at least h (infinite if unreachable). Necessity: add the slack inequalities along any path v to u; the new arrow requires delta_u-delta_v>=h. Sufficiency: let delta_i=min(h,dist(v,i)), with infinite distances mapped to h. The nonnegative slack triangle inequalities give delta_b-delta_a<=c_(a,b) even after clipping; delta_v=0, delta_u=h. Thus the candidate X is integral and satisfies all constraints. No other physical starting integer is asserted to have the new word; this is generic finite-word realizability.

In particular for a **unit pinch** h=1, the old word lies exactly at the chord threshold. The flip is impossible iff there is a directed path v to u using only zero-slack retained arrows. The path itself is a short explicit infeasibility certificate. For a possible pinch we can restrict to delta_i in {0,1} without any loss of optimality for either weighted number of changed valuations or weighted sum of absolute valuation changes. Indeed normalize any feasible delta by its value at v, then clip into [0,1]. Every zero-slack arrow retains its ordering, each positive slack is at least one, and the new endpoint constraint still holds. The coordinatewise monotone 1-Lipschitz clip cannot enlarge an adjacent difference or turn equality into inequality. Differences of delta are exactly the changes in the original valuations; adding a common constant has no effect.

The exact minimum edit cost is now one directed s-t mincut: put u on the 1-shore (source) and v on the 0-shore (sink). For every retained tight arrow a->b, add an infinite-capacity reverse arrow b->a (forbids delta_b=1,delta_a=0). Each consecutive pair gets two opposite arrows of capacity equal to the cost of editing that valuation. Choose infinity larger than the sum of finite costs. Any finite cut is a feasible binary repair and its cut cost is precisely both objectives. The clipped representative also proves optimality against arbitrary integer repairs, not merely binary competitors.

## 2. All fifteen archived windows, with literal witnesses

At plus sheet lag17 there are eleven infeasible flips. The zero-slack paths, in chronological prefix-index coordinates, are:
- start165: 17->11->10->0;
- start171: 17->1->0;
- starts231,257,259,387,389,391,581,587,589: 17->16->0.

Start437 is realizable by decreasing its last valuation from 2 to 1 (cost exactly one). At minus sheet lag12, start309 is impossible because 0->7->6->12 is tight. Start165 is repaired by increasing its last valuation from 1 to 2; start549 by increasing valuation number 11 from 1 to 2. Both cost exactly one.

These are 12 distinct plus and 3 distinct minus patterns (direct dedup confirms the archive count), not just repeated samples of one pattern. Infeasibility only needs at most three retained arrows in every archived hostile; no full Bellman-Ford execution is needed to certify those twelve failures. All successful repairs preserve every short chord and positivity. All are word-level repairs, not edits to the Collatz map.

## 3. Correct meaning of the 4/3 tower growth

For the compressed map T(x)=x/2 on even x and (3x+1)/2 on odd x, write E(y)=2y and O(y)=(2y-1)/3, the latter defined on y=2 mod3. The source's no-complete-binary-subtree depth2 proof is exact because E(y)=1 mod3 at a branching y.

There is a separate exact **averaged** backward layer law. A specified depth-D inverse E/O word with j O letters is feasible on precisely one residue class modulo 3^j. Induct: a feasible inverse prefix maps its allowed roots y=y0+3^j t affinely to z=z0+2^h t, where h is its length. An E extension preserves the domain; an O extension extracts one more digit because 2^h is a unit mod3. Thus over a complete root block of length 3^D, that word contributes exactly 3^(D-j) endpoints. Distinct inverse words at fixed depth cannot arrive at the same integer, since forward T is a function and each inverse step parity is determined by its preimage.

The mean of the depth-D preimage count over roots in any such block is therefore **exactly (4/3)^D**. Conditional on unit roots (3 not dividing y) the mean is (3/2)(4/3)^D-1/2: any word with j>=1 starts at a unit because the initial E run preserves nonzero residue, whereas the all-E word accepts all roots. Conditional on nonunits the count is one. In the uniform *root–endpoint pair* ensemble (size-biased relative to uniform roots), the marked number J of O letters has exactly Bin(D,1/4) distribution. This is a literal residue/word counting law, not an independent branching model for a fixed physical root. Counting distinct earlier depths together requires removing periodic repeats; the fixed-depth word argument does not assert a cumulative-tree formula for periodic roots.

## 4. Exact checks and scope

285 critical word/cut comparisons (15 actual pinches plus all critical long-chord words of lengths 2..6 with letters 1..4), comparing reachability/brute binary repair with literal flow and independent Bellman-Ford. 54 marked root-count identities for D<=9 over complete residue blocks (324 checks in the combined critical-symbolic/marked-root loop including the 270 critical words). The physical checks reproduce the marked window and unique pattern groups. This is a finite replay of formulas proved above, not evidence by numerical fit.

```python
from collections import deque
from itertools import product
def threshold(k):return (3**k).bit_length()
def carrier(x,k,sign):
 vals=[x];A=[]
 for _ in range(k):
  y=3*vals[-1]+sign;a=(y&-y).bit_length()-1;A.append(a);vals.append(y>>a)
 return A,vals
def proper(A):
 s=[0]
 for a in A:s.append(s[-1]+a)
 n=len(s);edges=[(i+1,i,-1) for i in range(n-1)]
 for i in range(n):
  for j in range(i+2,n):
   if (i,j)==(0,n-1):continue
   t=threshold(j-i)
   edges.append((j,i,-t) if s[j]-s[i]>=t else (i,j,t-1))
 return s, [(u,v,w+s[u]-s[v]) for u,v,w in edges]
def solve(A):
 s,es=proper(A);n=len(s);t=threshold(n-1)
 if s[-1]==t:u,v=0,n-1
 elif s[-1]==t-1:u,v=n-1,0
 else:raise ValueError('not critical')
 # new edge u->v reduced weight -1; need delta_u=1, delta_v=0
 adj=[[] for _ in s]
 for i,j,w in es:
  assert w>=0
  if w==0:adj[i].append(j)
 pred={v:None};q=deque([v])
 while q:
  i=q.popleft()
  for j in adj[i]:
   if j not in pred:pred[j]=i;q.append(j)
 if u in pred:
  seq=[u]
  while seq[-1]!=v:seq.append(pred[seq[-1]])
  return ('blocked',seq[::-1])
 # enumerate binary potential for exact min support in this small example
 allowed=[(i,j) for i,j,w in es if w==0]
 best=n;sol=None
 for mask in range(1<<n):
  if not mask>>u&1 or mask>>v&1:continue
  val=[mask>>i&1 for i in range(n)]
  if any(val[j]>val[i] for i,j in allowed):continue
  cost=sum(val[i]!=val[i+1] for i in range(n-1))
  if cost<best:
   best=cost;sol=[A[i]+val[i+1]-val[i] for i in range(n-1)]
 return ('repair',best,sol)
for sign,starts,k in [(1,[165,171,231,257,259,387,389,391,437,581,587,589],17),(-1,[165,309,549],12)]:
 dic={}
 for x in starts:
  A,V=carrier(x,k,sign)
  assert len(set(V))==len(V)
  dif=[(i,j) for i in range(k+1) for j in range(i+2,k+1) if (sum(A[i:j])>=threshold(j-i))!=(V[i]>V[j])]
  assert dif==[(0,k)]
  pat=tuple(V[i]>V[j] for i in range(k+1) for j in range(i+2,k+1))
  out=solve(A);dic.setdefault(pat,[]).append(x)
  print(sign,x,out)
 print('unique patterns',len(dic),'groups',list(dic.values()))
def bellman(E,n):
 d=[0]*n
 for _ in range(n):
  change=False
  for u,v,w in E:
   if d[v]>d[u]+w:d[v]=d[u]+w;change=True
  if not change:return True
 return False
checks=0
for k in range(2,7):
 for A in product(range(1,5),repeat=k):
  S,E=proper(A);T=threshold(k)
  if S[-1] not in (T-1,T):continue
  u,v=(0,k) if S[-1]==T else (k,0)
  a=solve(A)
  good=bellman(E+[(u,v,-1)],k+1)
  assert good==(a[0]=='repair')
  if good:
   B=a[2]
   assert min(B)>0 and sum(B)==(T-1 if S[-1]==T else T)
   for i in range(k+1):
    for j in range(i+2,k+1):
     if (i,j)!=(0,k):assert (sum(A[i:j])>=threshold(j-i))==(sum(B[i:j])>=threshold(j-i))
  checks+=1
print('critical words',checks)
from math import comb
for depth in range(1,10):
 counts=[0]*(depth+1);unit=[0]*(depth+1)
 for y in range(1,3**depth+1):
  layer=[(y,0)]
  for _ in range(depth):
   layer=[p for x,j in layer for p in ([(2*x,j),((2*x-1)//3,j+1)] if x%3==2 else [(2*x,j)])]
  assert len({x for x,j in layer})==len(layer)
  for x,j in layer:
   counts[j]+=1
   if y%3:unit[j]+=1
 for j in range(depth+1):
  assert counts[j]==comb(depth,j)*3**(depth-j)
  assert unit[j]==(counts[j] if j else counts[j]*2//3)
  checks+=1
print('plus marked backwards exact tests',checks)
def mincut(A):
 S,E=proper(A);n=len(S);k=n-1;T=threshold(k)
 u,v=(0,k) if S[-1]==T else (k,0)
 C=[[0]*n for _ in range(n)]
 for a,b,w in E:
  if w==0:C[b][a]+=n
 for i in range(k):C[i][i+1]+=1;C[i+1][i]+=1
 f=0
 while True:
  P={u:None};Q=deque([u])
  while Q and v not in P:
   i=Q.popleft()
   for j,c in enumerate(C[i]):
    if c>0 and j not in P:P[j]=i;Q.append(j)
  if v not in P:return f if f<n else None
  p=v;cap=n*n*n
  while p!=u:cap=min(cap,C[P[p]][p]);p=P[p]
  p=v
  while p!=u:C[P[p]][p]-=cap;C[p][P[p]]+=cap;p=P[p]
  f+=cap
for k in range(2,7):
 for A in product(range(1,5),repeat=k):
  if sum(A) not in (threshold(k)-1,threshold(k)):continue
  z=solve(A);assert mincut(A)==(z[1] if z[0]=='repair' else None)
for sign,starts,k in [(1,[165,171,231,257,259,387,389,391,437,581,587,589],17),(-1,[165,309,549],12)]:
 for x in starts:
  A,_=carrier(x,k,sign);z=solve(A);assert mincut(A)==(z[1] if z[0]=='repair' else None)
print('mincut verified 285 cases')

```

## 5. Fresh archive lenses and peer result

- [All-height signed-gradient repair via a parity gauge](https://github.com/eliottcassidy2000/math/commit/797bca2d143a0e577f48253047131a97fc4ff2e6): exact mincut for binary reports after a gauge. Here tight-slack clipping explains why an unrestricted integer repair reduces to binary **without** a parity assumption.
- [Andrica shared-middle chain mincut](https://github.com/eliottcassidy2000/math/commit/5f04c2e7daa542eab3a9ba1b86c6703bbb898423): two locally good seams need not glue; here a named tight path gives precisely the obstruction to one long chord.
- [One-backward-arc nonbacktracking branching grammar](https://github.com/eliottcassidy2000/math/commit/893bf8c7c2d03a9f9fdce3e03b56329b24dc7f5a): marked compositions count actual presentations. In the inverse Collatz layer, retaining j odd inverse steps gives the binomial law after root averaging instead of guessing a fixed-root branching rate.
- [Euler's strict ordinal testing bounds](https://github.com/eliottcassidy2000/each-problem/commit/adec9561df673b7bf28021d22100d636ccd140d8) distinguish adjacent signs from extra ordinal comparisons quantitatively. Here a single non-generic long chord can invalidate an entire valuation chamber while every short comparison is generic. A mincut certifies distance to that altered chamber, not the asymptotic Bayes exponent.

Next question: can all first exceptional pinches at further semiconvergent lags be classified by a bounded number of tight-short-chord witnesses? Three-arrow certificates suffice here; no general absolute path-length bound or Collatz convergence follows.
