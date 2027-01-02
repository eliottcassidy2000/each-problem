# One deleted offset: exact minimax and worst deletion. Two deletions: the unique dense exception

Write $G_E(x)$ for the maximum circular gap between distinct phases $ex\bmod1$, and $M(E)=\min_x G_E(x)$. This is a covering statistic, not the largest minimum distance to the origin. The [regular-contact argument](https://github.com/eliottcassidy2000/each-problem/commit/e8753586bd6730063d66fcbef680dfbe655cc569) and the missing-residue independence test lead to two different sharp objectives. All intervals of labels below are integral.

## A. One missing label, every position

Let $N\ge3$, $1\le j<N$, $E=[0,N]\setminus\{j\}$, $h=\min(j,N-j)$. Define
$$
 D(h)=\max\left(\{2(N-h)\}\cup
 \{d:\ N+2\le d\le N+1+h,\ \exists s\in[d-N-1,h],\ \gcd(s,d)=1\}\right).
$$
Then
$$
 M(E)=2/D(h),\qquad
 \max_{1\le j<N} M([0,N]\setminus\{j\})=\frac{2}{\lfloor 4N/3\rfloor+1}.
$$
A worst deletion is $j=\lfloor(N+1)/3\rfloor$ or its reflection. Thus it is not the middle deletion that one needs to test for worst behavior. For example $N=10$ gives $D(1),\ldots,D(5)=18,16,14,15,16$.

**Corner and grid facts.** With endpoints 0 and $N$, the minimum occurs at a reduced rational $a/d$ with $d\le2N$. On each open phase-order cell the gaps are affine with integer intercepts and slopes of magnitude at most $N$. Collision endpoints have denominator at most $N$, crossings of lines at most $2N$, and zero gaps disappearing at collision do not change the limiting maximum. At $a/d$ every gap is an integer number of grid steps. Maximum gap at most two steps is equivalent to no adjacent pair of missing residues. In the original label coordinates the step is $\pm a^{-1}\bmod d$, so we use its representative $1\le s\le d/2$. For $d> N+1$, the missing block $J=[N+1,d-1]$ itself needs $s\ge |J|=d-N-1$. This is also sufficient for independence inside $J$ since $s\le d/2$.

**Attainability.** Reflect so $j=h$. At $x=1/(N-h)$ the deleted label has a surviving representative $N$, so the grid is full. For each other candidate $d$, take $a=s^{-1}\bmod d$. The missing set is $J\cup\{h\}$, and both $h-s,h+s$ are in $[0,N]$ and not missing. Hence $M\le2/D(h)$.

**Why no third grid step is needed.** In fact $D(h)\ge\lfloor4N/3\rfloor+1$ for every $h$. The least possible $D(h)$ equals that bound, as seen in three cases:

* $N=3t$. Below $h=t$ use $2(N-h)$; at and above $t$ use $(d,s)=(4t+1,t)$. At $h=t$ the formula cannot exceed $4t+1$.
* $N=3t+1$. Up to $h=t$ use $2(N-h)$; at and above $t+1$ use $(4t+3,t+1)$. At $h=t$ the value is exactly $4t+2$.
* $N=3t+2$. Up to $h=t$ use $2(N-h)$; at and above $t+1$ use $(4t+3,t+1)$. At $h=t+1$ the sole way to reach $4t+4$ would require $s=t+1$, not a unit.

Thus $2/D(h)<3/(2N)$. At a minimizing rational, the largest gap can only have one or two steps.

**Converse.** Full residue coverage requires $d\le N-h$, since otherwise $h$ has no surviving copy. In the two-step case only $d>D(h)$ could improve the answer. Then $d>2(N-h)$ and $d>N+1$. If $s>h$, the label $h-s$ wraps to $d+h-s>N$, inside $J$, impossible. Thus $s\le h$, and independence of $J$ forces $d-N-1\le s$. This is an admitted denominator after all. This proves both assertions.

## B. Two missing labels at width q+2

Fix $q\ge6$, $N=q+2$ and $E=[0,N]\setminus\{u,v\}$, $1\le u<v<N$. Assume E has **no** regular q-subset at any time. Equivalently, E misses a residue modulo q: any q-subset contains consecutive integers because $\lceil(q+3)/2\rceil<q$, so a regular q-gon forces $qx$ integral and the multiplier coprime to q.

There is exactly **one** deletion pair with $M(E)\le 1/q$: $(1,q+1)$. It has $M=1/(q+1)$ by covering all residues modulo $q+1$. Among **all other** no-core pairs, the sharp minimum of $M$ is
$$
 \begin{cases}
 2/(2q-1),&6\le q\le9,\\
 1/(q-1),&q\ge10.
 \end{cases}
$$

For $q\ge11$, any nonexceptional no-core pair must delete a label at distance $h\ge3$ from the nearer endpoint: among $\{1,2,q,q+1\}$ only deleting both copies of 1 can lose a residue modulo q, since 0 and $q+2$ remain. Reflect this label to $h$. Suppose $M<1/(q-1)$. At a minimizing denominator $d\le2N$, three grid steps are too many. One step requires $d\ge q$ and full coverage. This is impossible at q by hypothesis, at $q+1$ by the interior missing label, and beyond that by cardinality. Two steps require $d\ge2q-1$. The missing interval has length at least $q-4>N/2$. Thus $s>h$, yet $d>2(N-h)$, so $h-s$ wraps into the missing interval, a contradiction. Equality is realized by deleting 1 and 3 at time $1/(q-1)$: 3 has the copy $q+2$, and 1 has the copy $q$.

For $q=6,\ldots,10$ the second short replay below is an exhaustive finite proof using the corner bound. The counts of no-core pairs **including** the exception are $16,23,31,40,50$. The first nonexceptional minimizers are $(1,4),(3,4),(4,5),(5,6),(1,3)$ respectively. The cutoff is real: at $q=5$, deleting 3 and 4 gives $M=2/11<1/5$ as well.

**Several holes.** The same obstruction has a useful range. For $N=q+r$, $r$ internal deletions and $q>3r+2$, assume there is no full residue system modulo q and a label at depth $h\ge r+1$ is deleted. Then $M\ge1/q$: a strict improvement requires either the full $(q+1)$-grid (that label has no copy), or $d>2q$, whose missing tail is longer than $N/2$ and whose step wraps the label into that tail. In fact equality also fails: at $d=2q$ the tail still has length $q-r-1>N/2$ and $d>2(N-h)$. This condition is sufficient, not a classification of the shallow deletions.

## Replays

For A the check below uses all reduced fractions through denominator $2N$, sorting the full orbit and merging the two incident gaps, **not** the proposed residue test. It compares 2,555 deleted sets at 8,294,122 marked fraction/deletion pairs through $N=72$. For B the Python check sorts the surviving phases directly.

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
 long long tests=0, cases=0;
 for(int N=3;N<=72;N++){
  vector<int> best(N,3*N),low(N,1),den(N,1);
  for(int j=1;j<N;j++){
   int h=min(j,N-j),D=2*(N-h);
   for(int b=1;b<=h;b++)for(int d=N+2;d<=N+1+b;d++)if(gcd(b,d)==1)
    D=max(D,d);
   best[j]=D;
  }
  for(int d=1;d<=2*N;d++)for(int a=0;a<d;a++)if(gcd(a,d)==1){
   vector<pair<int,int>> P;
   for(int i=0;i<=N;i++)P.emplace_back(i*a%d,i);
   sort(P.begin(),P.end());
   vector<int> gap;
   for(int i=0;i<=N;i++)gap.push_back(i?P[i].first-P[i-1].first:d-P.back().first);
   int G=*max_element(gap.begin(),gap.end());
   for(int i=0;i<=N;i++){
    int j=P[i].second;
    if(j==0||j==N)continue;
    int g=max(G,gap[i]+gap[(i+1)%(N+1)]);
    if(g*den[j]<low[j]*d)low[j]=g,den[j]=d;
    tests++;
   }
  }
  for(int j=1;j<N;j++){assert(low[j]*best[j]==2*den[j]);cases++;}
  assert(*min_element(best.begin()+1,best.end())==4*N/3+1); if(N<=12){cout<<N<<":";for(int j=1;j<=N/2;j++)cout<<" "<<best[j];cout<<endl;}
 }
 cout<<cases<<" "<<tests<<endl;
}
```

```python
from math import gcd
from itertools import combinations
from fractions import Fraction as F
for q in range(5,13):
 N=q+2
 cells=[(a,d) for d in range(1,2*N+1) for a in range(d) if gcd(a,d)==1]
 def val(E,a,d):
  X=sorted(e*a%d for e in E)
  return F(max(t-s for s,t in zip(X,X[1:]+[d])),d)
 freq=0; L=[]
 for u,v in combinations(range(1,N),2):
  E=[i for i in range(N+1) if i not in (u,v)]
  if len({e%q for e in E})==q:continue
  freq+=1
  if u==1 and v==q+1:continue
  L.append((min(val(E,a,d) for a,d in cells),u,v))
 print(q,freq,min(L),[x for x in L if x[0]<F(1,q-1)])
```
