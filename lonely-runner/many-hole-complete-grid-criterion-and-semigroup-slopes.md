# A complete grid or nothing: several holes, the exact time measure, and a numerical semigroup

This sharpens the [one- and two-hole minima](https://github.com/eliottcassidy2000/each-problem/blob/8f7c97f75fd774ea85efb8b45fa8198b4e893376/lonely-runner/exact-minimax-single-hole-and-two-hole-exception.md) in a different direction. Start with $q+1$ distinct labels $E\subset[0,N]$ including both endpoints, where $N=q+r$, $r\ge2$. Thus exactly $r$ internal labels are missing. Write $G(x)$ for the largest circular gap of the phases $ex\bmod 1$. Suppose

* $q\ge 2r+4$;
* $E$ does not contain a regular q-gon of phases at any time.

The second condition just says E misses a residue modulo q. Indeed any q-subset contains adjacent labels since it exceeds the independence number of the path on $N+1$ vertices. If that subset forms a regular q-gon, its adjacent labels force $qx$ integral, and all q residues are needed.

## The classification

Put $Q=q+1$. Then
$$
 \min G\le 1/q\quad\Longleftrightarrow\quad
 E\text{ is a complete residue system modulo }Q .
$$
The minimum on the right is $1/Q$. There are **exactly $2^{r-2}$** such sets. In fact for $0\le i<r$ take $e_i=i+Qc_i$ with bits $c_0=0,\ c_{r-1}=1$, and for $r\le i<Q$ take $e_i=i$. These are all the complete lifts respecting the endpoints. A transition $c_i=0,c_{i+1}=1$ necessarily occurs. Then the two possible representatives $i+1$ and $Q+i$ of one residue modulo q are both missing. Thus every lift really does satisfy the second hypothesis.

## Why there are no hidden minima

By the [gap corner bound](https://github.com/eliottcassidy2000/each-problem/commit/e8753586bd6730063d66fcbef680dfbe655cc569), order changes and genuine corners have reduced time denominator $d\le2N$: collisions are at denominators at most $N$, and intersections compare two integer-affine gaps with slopes of magnitude at most $N$. Each affine piece has nonzero slope. For a corner of height at most $1/q$, each gap uses at most two steps of the d-grid since $2N<3q$. A one-step maximum needs all grid sites, forcing $d=q$ or $Q$. Only $Q$ is possible.

For two steps we need $d\ge2q>N+1$. In the original labels the missing residues are the r holes together with the tail $[N+1,d-1]$. They must be independent in the cycle with step $s=\pm a^{-1}\bmod d$ chosen in $[1,d/2)$ for time $x=a/d$. In particular $s\ge d-N-1$. Write $b=N-d+s$.

A hole $x_0$ needs both neighbors $x_0\pm s\bmod d$ outside the tail. Its only possible ranges are
$$
 [1,b],\qquad [s,N-s],\qquad [N-b,N-1],
$$
by considering which neighbors wrap. Empty ranges count zero. If $s\le N/2$ the total capacity is at most
$$
 N-2s+1+2\max(b,0)\ \le\ 3N-2d+3
 \ \le\ 3r-q+3<r.
$$
For $b>0$ substitute its formula; otherwise use $s\ge d-N-1$. Thus only the two end strips survive.

Record their deleted depths as $L,R\subset[1,b]$, from the left and right respectively. We have $b\le r-1$ since $d-s>d/2\ge q$. No pair $\ell\in L,\rho\in R$ can sum to $b$, for the holes would differ by $d-s$. On depths $1,\ldots,b-1$ this pairs each left slot with one forbidden right slot, leaving only the two depth-b slots free. Consequently $r\le b+1$, so **$b=r-1$**. The two strips only delete from the duplicate pairs modulo Q and cannot delete both members of any such pair. They must leave each residue once.

There is more: $d-s=Q$ forces $d=2q$ or $2q+1$. The latter would forbid holes at distance $s=q$, contradicting the missing q-residue just proved. At $d=2q$ we have $s=q-1$. Every forward two-step phase gap then has literal signed offset difference congruent to the same choice of $2$ or $-2$ modulo $2q$; because $N<2q-2$ there is just one possible signed difference. All active slopes agree and there is no collision. This is an ordinary crossing, **not a corner**. This proves the classification and excludes all other genuine corners up to and including the threshold.

## Exact time measure

Write
$$
 J=\{j-i:0\le i<j<r,\ c_i=0,\ c_j=1\},
 \qquad A(u)=u+Q\,\mathbf1_{u\in J}.
$$
For $1/Q\le t\le 1/q$ on a complete lift the sublevel is a disjoint union of intervals centered at the unit times $a/Q$. In the interval at $a/Q$ put $u=a^{-1}\bmod Q$ in $1,\ldots,Q-1$. Its right and left radii are $(t-1/Q)/A(u)$ and $(t-1/Q)/A(Q-u)$. In particular
$$
 \mu\{G\le t\}= (t-1/Q)\,2\sum_{\substack{1\le u<Q\\(u,Q)=1}}\frac1{A(u)} .
$$
Indeed all gaps at the center are regular. The next residue is obtained by adding $u$ modulo Q; the largest forward difference is $u+Q$ precisely when an unwrapped low-to-high jump occurs, otherwise $u$ (a positive difference must exist). The backward formula reverses the order. No other corner below threshold can change these lines or merge two intervals. The same formula extends to $t<1/q+1/(2qN)$ above the threshold since a distinct corner height of denominator at most $2N$ is separated from $1/q$ by at least $1/(2qN)$.

For example $r=4,q=12$: the words 0001 and 0011 have identical J and thickness coefficient $81523/27720$; 0101 avoids the surcharge at 2 and gives $105547/27720$.

## Exactly which slope penalties can occur?

The complements $S=\mathbb N_0\setminus J$ are **exactly the additive numerical semigroups of Frobenius number $r-1$**. For $u,v\in S$ there can be no low-to-high jump of length $u+v$: the intermediate bit would force a forbidden jump at one of the two lengths. Also $0\in S$, all integers $\ge r$ lie in S and $r-1\notin S$. Conversely, for any such semigroup, take $c_i=\mathbf1_{i\notin S}$ for $0\le i<r$. Each gap is witnessed from 0, and addition closure forbids a jump of any length in S. The inverse is a canonical representative, not a unique word. Only lengths coprime to Q are seen by the actual slope list.

## A sharp failure just outside the range

For odd $r\ge3$, let $q=2r+3$, $N=3r+3$ and delete the middle interval $[r+2,2r+1]$. The missing labels are unique residues both modulo q and modulo Q. Yet at $d=2q$, $s=r+2$ is a unit since $\gcd(r+2,4r+6)=1$. The missing tail has length s; the central holes lie in $[s,N-s]$, and their two s-neighbors lie in the surviving end blocks. Thus their union with the tail is independent and $G(s^{-1}/d)=1/q$, using the inverse modulo d. No strict improvement is possible: a larger denominator for two steps would leave insufficient central or end capacity by the same bound. These are equality wells, not positive-measure samples at the threshold.

## Exact checks

Independent boundary enumeration tested 1,275 lifts ($r=2,\ldots,9$ and five q values per r), with literal contact and two-sided derivatives, against the measure and both slopes. A separate check for $r=2,\ldots,5$, three q values each, tested all 41,944 no-core sets against all high-denominator grids; only eight marked bank/time pairs passed and all were the predicted ordinary crossings.

```python
from itertools import combinations
from collections import defaultdict,Counter
from math import gcd,lcm
from fractions import Fraction as F
def contacts(E,q):
 D=set(y-x for x,y in combinations(E,2))
 seen=set()
 for d in D:
  for i in range(d):
   n=i*q+1
   g=gcd(n,q*d)
   n//=g
   M=q*d//g
   if (n,M) in seen:continue
   seen.add((n,M))
   seen.add((M-n,M))
   r=M//q
   P=sorted((n*x%M,x) for x in E)
   if any(P[i+1][0]-P[i][0]>r for i in range(q)) or M-P[-1][0]>r:continue
   Z=defaultdict(list)
   for t,x in P:Z[t].append(x)
   k=len(Z)
   assert k==q or k==q+1
   S=list(Z)
   a=[];b=[];dd=[]
   for i in range(k):
    j=S[i-1];l=S[i]
    f=(l-j)%M; dd.append(f)
    if f==r:
     a.append(min(Z[l])-max(Z[j]))
     b.append(min(Z[j])-max(Z[l]))
   if len(a)==0:continue
   typ='C' if k==q else ('R' if min(dd[j-1]+dd[j] for j in range(k))==r else 'N')
   for num,u,v in [(n,max(a),max(b)),(M-n,max(b),max(a))]:
    yield num,M,typ,u,v,dd
def data(E,q):
 z=Counter()
 for n,m,t,u,v,D in contacts(E,q):
  z[t]+=1
  z['mass']+=F(n,m)*((v<0)-(u<0))
  for w in (u,v):
   if w>0:z[t+'+']+=F(1,w)
   else:z[t+'-']+=F(-1,w)
 z['plus']=sum(z[t+'+'] for t in 'CRN')
 z['minus']=sum(z[t+'-'] for t in 'CRN')
 return z
from itertools import product
def sem(q,r,w):
 Q=q+1
 E=tuple(sorted([i+Q*c for i,c in enumerate(w)]+list(range(r,Q))))
 J={j-i for j in range(r) for i in range(j) if w[i]==0 and w[j]==1}
 L=sum((F(2,u+Q*(u in J)) for u in range(1,Q) if gcd(u,Q)==1),F(0))
 z=data(E,q)
 assert z['mass']==L/(Q*q) and z['plus']==L==z['minus'] and not z['R']+z['C'],(E,q,r,w,z,L)
 return L
if __name__=='__main__':
 total=0
 for r in range(2,10):
  q=2*r+4
  a=[]
  for q in range(2*r+4,2*r+9):
   z=[sem(q,r,(0,)+w+(1,)) for w in product([0,1],repeat=r-2)]
   total+=len(z)
   a.append(len(set(z)))
  print(r,a,flush=True)
 print(total)
 for r in range(2,7):
  n=0;q=2*r+3;N=q+r
  E=tuple(i for i in range(N+1) if not r+2<=i<=2*r+1)
  print('sharp?',r,q,E,data(E,q))
from itertools import combinations
from math import gcd
count=hit=0
for r in range(2,6):
 for q in range(2*r+4,2*r+7):
  N=q+r
  clocks=[(a,d) for d in range(2*q,2*N+1) for a in range(1,d) if gcd(a,d)==1]
  need=0
  for holes in combinations(range(1,N),r):
   E=[j for j in range(N+1) if j not in holes]
   if len({i%q for i in E})==q:continue
   count+=1
   good=len({i%(q+1) for i in E})==q+1
   need+=good
   for a,d in clocks:
    Y=sorted(i*a%d for i in E)
    if max(t-u for u,t in zip(Y,Y[1:]+[d]))<=2:
     assert good and d==2*q and (a in (q-1,q+1))
     hit+=1
  assert need==2**(r-2)
print(count,hit)

```
