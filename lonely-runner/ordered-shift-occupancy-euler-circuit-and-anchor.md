# Which ordered occupancies can a shifted grid realize?

The [histogram criterion](https://github.com/eliottcassidy2000/each-problem/blob/6bea6cd24616d5cc21b7887164ff6bc4a55cce66/lonely-runner/lagrange-exact-grid-occupancy-histograms.md) lets us permute the observations. For the **ordered** problem the oscillation is replaced by cyclic variation, plus one connectivity test. The [four-shift cover observer](https://github.com/eliottcassidy2000/each-problem/commit/441a06ba786697e0a4408717bc3488ec2ebbf768) motivates a binary corollary below. This is an inverse theorem at a single time, not a claim about the trajectory of a fixed speed set.

## Exact theorem

Put $k$ distinct integer sites on a circle of circumference $qD$, $q\ge2$, $D\ge1$. For $j=0,\ldots,D-1$ let $N_j$ be the number of occupied bins $[j+iD,j+(i+1)D)$, $i\bmod q$. Prescribe this word in order, without requiring any site to be at the origin. Write
$$
b=\min N,\quad m=\max N,\quad W=\sum N_j,\quad
v=\tfrac12\sum_j|N_{j+1}-N_j|
$$
with cyclic indices and all entries integers between 1 and $q$.

For a nonconstant word, start with $K=\max(m,2v)$. **Only** when $K=m=q$ and $\{j:N_j<q\}$ has more than one cyclic run, increase $K$ by one. Then the exact criterion is
$$
 v\le b,\qquad K\le k\le W-(D-1)v .
$$

For $N\equiv m<q$, the interval is $[m,(m-1)D+1]$; for $N\equiv q$ it is $[q,qD]$. Use $m$ equally stepped sites with step $D$ and fill the intervening gaps, including the closing one only in the all-full case. The constant upper bound when $m<q$ follows from at least one long gap in the proof below.

Example: with $q=D=4$, the word $(3,3,4,4)$ costs 4 sites, e.g. $\{1,3,9,13\}$. Its rearrangement $(3,4,3,4)$ requires **5**, e.g. $\{2,3,8,9,14\}$. The latter passes the variation and four-site capacity tests but fails connectivity.

## Gap dictionary and necessity

On the phase circle of circumference $D$ label the unit edge $(j-1,j]$ by $j$. Count bin walls in each successive physical gap $(x,x+g]$. The sum of wall counts is $q$; the number of gaps with a wall is $N_j$. Consequently:

* A long gap $g=D+L$ contributes to $B_j=q-N_j$ by walking $L$ phase edges forward from $x$, with multiplicity even for multiple turns.
* A short gap $g=D-L$ contributes to $A_j=k-N_j$ by walking $L$ edges backward from $x$, where $0<L<D$. Equivalently record the forward arc $(x-L,x]$ and reverse it during traversal.
* A neutral gap $g=D$ contributes to neither. All three instructions end at the phase of the next site.

Thus the two edge profiles have the same jumps. Each long gap and each short gap contributes at most one unit of positive variation to its profile. There must be at least $v$ of each, so $k\ge2v$. Each long gap meets a wall for every shift, giving $b\ge v$. Also $k\ge m$ and $W=\sum_g\min(g,D)\ge k+(D-1)v$.

If $k=q=m$, the profiles coincide and have a zero edge. The physical traversal is a single closed walk supported on their common positive edges. These must form one run: a neutral gap cannot jump between components. This proves the extra obstruction.

## Construction at minimum cost

Assume $v\le b$. Use $A=K-N$, $B=q-N$, and cut the phase circle at a maximum observation. Write $H=m-N$, $a=m-b$, $d=K-m$. Then $A=H+d$ and $B=H+q-m$. We have $a\le v$ and $d+a\le v$: for $K=2v$ use $v\le b$; if the extra unit was required, $H$ has multiple positive runs so its tallest run uses at most $v-1$ rises.

Cut on the zero edge of $H$ so the rises $U_0,\ldots,U_{v-1}$ and falls $F_0,\ldots,F_{v-1}$ (with multiplicity, at phase vertices) occur in a linear interval. Extend both lists periodically, adding $D$ every $v$ indices. Use the forward arcs
$$
 (U_i,F_{i+d}],\qquad 0\le i<v.
$$
They cover exactly $A$. Indeed the unshifted queue pairs each rise with the corresponding later fall because $H\ge0$. Shifting the end list adds $d$ crossings at the cut and does not change the jumps. Each arc length lies strictly between zero and $D$: $U_i<F_i$, and at least $i+1-a$ falls precede or occur by the time of rise $i$ (no rise coincides with a fall). Hence $F_{i+d}<U_i+D$ when $d+a\le v$.

Build a directed multigraph with $B_j$ copies of each forward phase edge and **one indivisible reverse edge** for each of these $v$ arcs. Its degrees balance because $A,B$ have equal jumps. We need a single weak component after dropping isolated vertices.

1. If $q>m$, the forward edges cover the circle. If $q=m$ and $d=0$, they form one run by the test. In either case all reverse endpoints lie on this support.
2. Suppose $q=m$ and $d>0$. Both $U_i,F_i$ lie in the same positive run of $H$, since the unshifted queue empties at every zero. After contracting each forward run, the reverse edges therefore connect indices $i$ and $i+d$ modulo $v$, with indices of a common run identified. Put $g=\gcd(v,d)$. Before those identifications the cycles are precisely the $g$ residue classes. If $g=1$ we are done. If $d+a=v$, a run of height $a=v-d\ge g$ contains at least $g$ consecutive rise indices, joining all classes.
3. In the remaining case $g>1$ and $d+a<v$, interchange the assigned ends at disjoint neighboring pairs of starts. For $t=0,\ldots,g-2$ take indices $i=t+(t\bmod 2)g$ and $i+1$. These pairs are disjoint since they alternate between two blocks of size $g$, and $2g\le v$. Each exchange is legal: the later start still precedes the earlier end since $d\ge1$; the earlier start reaches the later end in less than one turn since $d+1+a\le v$. The lifted sum of the two interval indicators is unchanged. On the uncontracted index permutation the exchange joins the cycle containing residue $t$ to the next one, hence all cycles merge. Identifying indices in a common run cannot disconnect the result.

Take an Euler circuit. Two reverse edges cannot be consecutive because rises and falls are at disjoint vertices. Group the forward portions between them into exactly $v$ nonempty walks. Convert their lengths to long gaps by adding $D$; convert reverse arc lengths to short gaps by subtracting them from $D$. Insert $K-2v$ neutral gaps. Starting at the corresponding phase, the gaps fit because their sum is
$$
 KD+\sum_j(B_j-A_j)=qD.
$$
They are positive, so they define distinct sites. The gap dictionary gives the prescribed ordered word. All unused integer sites inside short or neutral gaps can be added independently: a bin cannot fit strictly between two consecutive sites at distance at most $D$. There are exactly $W-(D-1)v-K$ such slots. This proves every intermediate cardinality as well.

## Continuous binary masks

Now allow arbitrary real sites on circumference $q$ and bins of width 1. Prescribe the full-occupancy shifts on the phase circle as a nonempty proper union of half-open arcs, with the same left-open, right-closed shift convention. If the missing set has $r$ connected runs of positive length, this mask is possible exactly when
$$
 r\le q-1,\qquad k\ge\max(q,2r),\qquad k=q\ \Longrightarrow\ r=1 .
$$
Indeed the actual occupancy has $v\ge r$ and $b\le q-1$, so necessity follows from the same gap argument. Conversely choose $N=q-1$ on missing shifts and $q$ elsewhere. The construction uses only cyclic order and positive lengths: replace the unit phase edges by the successive cells between prescribed endpoints, of total circumference 1. Use actual lengths for the walks and replace $D$ by 1 in converting them to gaps. The gap sum uses cell lengths as weights. A short gap accepts arbitrarily many additional distinct real sites.

In particular with seven bins and eight sites **every** binary answer pattern on any eight distinct shift probes is possible: interpolate between successive probes with at most four missing runs. All-full uses the seven equally spaced sites plus one; all-missing uses a short cluster. On ten probes, alternating answers force five missing runs and are impossible. This is for free sites: no fixed origin, shared integer speed bank, or common-time trajectory is guaranteed.

## What changes when a site is fixed at zero?

Suppose $q\ge3$ is odd, $k=q+1$, and use the real-site model above. For a nonconstant binary mask with $r$ missing runs we have the sharp rule:

* $2r<k$: always possible with the anchor.
* $2r=k$: possible with the anchor **iff 0 is a transition phase**.
* $2r>k$: impossible.

Here a transition at phase $x$ means the value at $x$ differs from the value just to its right. Indeed, changes occur only at site residues modulo 1. At saturation all $k$ sites must give distinct transitions, so the anchor must give one. Conversely, any realization with a transition at zero already has a site at an integer; subtract that integer without changing any answer.

For $2r<k$ with no transition at zero, first take $r\ge2$. The minimum construction has $K=k$ with $k-2r>0$ neutral gaps. Its reverse and forward profiles are $A=1+\mathbf1_{\rm missing}$ and $B=\mathbf1_{\rm missing}$. A reverse arc passes through phase zero in its interior (all nonneutral endpoints of the construction are transitions). Split it there, replacing gap $1-L$ by $1-L_1$ and $1-L_2$ with $L_1+L_2=L$. This creates a site at residue zero. Remove a neutral gap to restore the same total length and count; phases, hence the word, are unchanged.

For $r=1$ start with $K=q$ and $q-2$ neutral gaps. If zero lies in the full region, the single short physical gap passes through zero modulo 1: its skipped arc is exactly the missing region. Insert the extra site there. Otherwise split the single forward walk at zero into two positive lengths and use a neutral gap to pay for the split, as above. Insert one more site inside the short physical gap. In both cases translate by an integer to put the marked site at zero. The constant masks are immediate by equal spacing or clustering.

**Sharp shattering consequence.** The family of sets of full shifts has VC dimension $q+2$ without the anchor and $q+1$ with it. For the free case any pattern on $q+2$ distinct probes has at most $q+1$ cyclic changes, while alternation on $q+3$ fails. For the anchored case any pattern on $q+1$ probes works: only full alternation saturates, and then one can place the transition in the inter-probe interval containing 0 exactly at 0. Use intervals $[s_i,s_{i+1})$ for transition locations, including the case where 0 itself is a probe. Conversely on any $q+2$ probes make that one pair equal and all other adjacent pairs different. This forces saturation with no transition available at zero. Thus for seven bins and eight sites the anchor drops the dimension from nine to eight.

For odd $q\ge5$ the same nonconstant mask rule works on an integer grid of width $D\ge2$, where a transition at 0 means the readings at 0 and 1 differ. All splits at an interior integer phase have positive integer lengths. In the one-run case after splitting a forward walk, at least one neutral gap remains, so put the last extra site inside that gap. An anchored all-missing mask uses consecutive sites $0,\dots,q$ (at most $\lceil q/D\rceil+1<q$ occupied bins); all-full uses the equally spaced sites plus a spare. The restriction matters: $q=3,D=2$ cannot give the all-missing mask with four sites since a constant-two word has capacity only three.

In particular at $q=7,D=8$ every one of the 256 answers on the eight probes occurs with integer sites including 0. After rescaling, these give integer offsets at time $1/56$; they are not required to have width 14, or to work together at any second time.

## Checks

Literal enumeration below compares every $k$ for all 6,023 candidate words over 46 grids with $qD\le20$ (7,654,494 nonempty subsets). The constructor reproduces all 1,579 realizable grid/word pairs at minimum cost; the larger stress cases include the two-cycle splice $q=6$, $N=(5,6,5,6,5,6,5,6)$, realized by sites $2,5,14,19,28,31,40,41$.

```python
from math import gcd
def build(q,N):
 D=len(N)
 b,m=min(N),max(N)
 if b==m: return list(range(0,b*D,D))
 v=sum(max(0,N[i]-N[i-1]) for i in range(D))
 assert v<=b
 K=max(m,2*v)
 if K==m==q and sum(N[i]==m and N[i-1]<m for i in range(D))>1: K+=1
 d=K-m
 cut=N.index(m)
 H=[m-N[(i+cut)%D] for i in range(D)]
 U=[];F=[];adj=[[] for i in H]
 for i in range(D):
  j=(i+1)%D
  U.extend([i]*(H[j]-H[i]))
  F.extend([i]*(H[i]-H[j]))
  adj[i].extend([(j,1)]*(q-m+H[j]))
 P=[i+d for i in range(v)]
 g=gcd(d,v)
 if d>0 and q==m and g>1 and d+max(H)<v:
  for t in range(g-1):
   a=t+(t%2)*g
   P[a],P[a+1]=P[a+1],P[a]
 for u,i in zip(U,P):
  f=F[i%v]+D*(i//v)
  assert 0<f-u<D
  adj[f%D].append((u,u-f))
 stack=[(U[0],0)];w=[]
 while stack:
  u,cost=stack[-1]
  if adj[u]:stack.append(adj[u].pop())
  else:w.append(stack.pop()[1])
 assert not any(adj)
 w=w[-2::-1]
 a=next(i for i,x in enumerate(w) if x<0)
 start=(cut+U[0]+sum(w[:a]))%D
 gaps=[]
 for x in w[a:]+w[:a]:
  if x<0:gaps.extend([D+x,D])
  else:gaps[-1]+=1
 assert len(gaps)==2*v and min(gaps[1::2])>D
 gaps.extend([D]*(K-2*v))
 assert sum(gaps)==q*D
 pts=[]
 for x in gaps:
  pts.append(start%(q*D));start+=x
 return pts
def check(q,N):
 P=build(q,N)
 D=len(N)
 assert tuple(len({(x-j)//D%q for x in P}) for j in range(D))==tuple(N)
 return P
if __name__=='__main__':
 from itertools import product
 import random
 random.seed(116)
 c=0
 for D in range(1,11):
  for q in range(2,20//D+1):
   for N in product(range(1,q+1),repeat=D):
    v=sum(max(0,N[i]-N[i-1]) for i in range(D))
    if v<=min(N):
     check(q,N);c+=1
 print(c)
 for q,N in [(6,[5,6]*4),(4,[3,4]*2),(4,[3,3,4,4]),(4,[3,4,3,4,3,4]),(6,[4,6,4,6])]:
  print(q,N,check(q,N))
 for _ in range(10000):
  D=random.randint(2,22)
  H=[random.randrange(6) for i in range(D)]
  m=max(H)+sum(max(0,H[i]-H[i-1]) for i in range(D))+random.randrange(7)+1
  N=[m-x for x in H]
  check(m+random.choice([0,0,1,3]),N)
 print('PASS')
from itertools import product,combinations
def test(q,D,A):
 b,m=min(A),max(A)
 v=sum(max(0,x-y) for x,y in zip(A,A[-1:]+A[:-1]))
 if not v: return [m, q*D if m==q else (b-1)*D+1]
 if v>b:return [1,0]
 k=max(m,2*v)
 if k==q==m and sum(1 for i,x in enumerate(A) if x==m and A[i-1]!=m)>1:k+=1
 return [k,sum(A)-(D-1)*v]
cnt=tot=miss=0
for D in range(1,11):
 for q in range(2,20//D+1):
  obs={}
  for k in range(1,q*D+1):
   for P in combinations(range(q*D),k):
    A=tuple(len({(x-j)//D%q for x in P}) for j in range(D))
    obs.setdefault(A,set()).add(k)
    tot+=1
  for A in product(range(1,q+1),repeat=D):
   lo,hi=test(q,D,A)
   a=obs.get(A,set())
   if set(range(lo,hi+1))!=a:
    miss+=1
    if miss<=14:print(q,D,A,lo,hi,sorted(a),flush=True)
   cnt+=1
  print('test',q,D,len(obs),tot,cnt,miss,flush=True)

```

A separate anchored mask replay (the single small mismatch is explained above):

```python
from itertools import combinations,product
for q in [3,5,7]:
 for D in range(2,{3:9,5:7,7:4}[q]):
  m=set()
  for t in combinations(range(1,q*D),q):
   p=(0,)+t
   m.add(tuple(len({(x-j)//D%q for x in p})==q for j in range(D)))
  pred=set()
  for w in product([False,True],repeat=D):
   r=sum(w[i] and not w[i-1] for i in range(D))
   if 2*r<q+1 or (2*r==q+1 and w[0]!=w[1]):pred.add(w)
  print(q,D,len(m),len(pred),len(pred^m),list(pred^m)[:3])
```
