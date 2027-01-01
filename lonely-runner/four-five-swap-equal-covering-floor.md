# The four- and five-swap covering minima coincide at 2/25

Let $U$ be formed by deleting $n$ distinct speeds from $1,\ldots,13$ and adjoining $n$ distinct integer speeds at least 14. Impose the covering condition: each of $2,\ldots,14$ divides at least one member of $U$. Let $M(U)=\max_t\min_{v\in U}\|vt\|$, using distance to the nearest integer.

**Theorem.** For $n=4$ or $5$ the exact minimum is $2/25$. There are four and seven minimizers respectively, listed below. Times give **all** maximizers in the first half-period; reflect about $1/2$ for the rest. In rows parameterized by $a$, take each indicated value separately.

|deleted|adjoined|times|
|---|---|---|
|3,4,10,12|17,19,20,a with a=84,168,252|6/25, 8/25|
|3,4,10,12|19,20,42,48|6/25, 8/25|
|2,3,8,10,12|16,17,20,25,84|13/100|
|2,3,5,8,12|16,17,19,23,a with a=84,168,252|8/25|
|2,3,5,8,12|16,17,19,46,a with a=84,168|8/25, 12/25|
|2,3,5,8,12|16,17,19,46,252|8/25|

Compare the [one-swap floor](https://github.com/eliottcassidy2000/each-problem/commit/1a421640b456d398512943c477a5072d39905872), [two-swap classification](https://github.com/eliottcassidy2000/each-problem/commit/61f40b3b0d5f3bc73acae252fe122ee990fa5949) and [three-swap floor](https://github.com/eliottcassidy2000/each-problem/commit/1a579b87e65046f1916b2089504d2ead511ca13b). The minima through five swaps are $14/183,7/89,22/277,2/25,2/25$. These are restricted strata, not a classification of all covers.

## Promote the largest loss, not necessarily the smallest speed

Set $\theta=2/25$. Keep **all** intervals $A$ in the open half period where the named speeds so far have distance strictly greater than $\theta$. Write $m$ for their number, $W$ for total width. At the start there are $\binom{13}{n}$ base cores. Clip the intervals at each added speed by intersecting with $((i+\theta)/v,(i+1-\theta)/v)$ and discarding pieces of zero width.

With $r$ outsiders still unknown, a completion with $M\le\theta$ must have some outsider $w$ removing at least $W/r$. This applies [single-coordinate promotion](https://github.com/eliottcassidy2000/each-problem/commit/88277a6c9257abc19f869a98a1603de88082f254) to a different observable. The centered primitive of the bad strip has oscillation $2\theta(1-2\theta)$: over the bad arc of length $2\theta$ it rises with slope $1-2\theta$ and elsewhere it falls. Thus the loss on all components is at most
$$2\theta W+\frac{m\,2\theta(1-2\theta)}{w}.$$
In particular, when $2r\theta<1$ only
$$14\le w\le\frac{m\,2r\theta(1-2\theta)}{W(1-2r\theta)}$$
can qualify. Even inside this range skip each speed that leaves strictly more than $(1-1/r)W$ safe. Promote the others individually and recurse with the updated set, reallowing *smaller* unused outsiders. Repeated sets have identical continuation problems. At $r=1$ the speed must be a multiple of the lcm of all uncovered moduli. Empty safe sets with remaining speeds would be unresolved cases, but none occur. Consequently the terminal list is exhaustive at arbitrary heights.

### Directed rounding and audit

Interval endpoints are exact. To avoid denominator blowup when adding widths, set $B=2^{43}$. For each interval subtract its floored scaled left endpoint from its floored scaled right endpoint and subtract one more. Summing gives a lower bound $W_-$ on $BW$ and $W_-+2m$ an upper bound. The height cutoff uses $W_-$. For the retained width integrate the good indicator from phase zero to $wt$ by full periods and a clipped remainder. Applying the same floor-and-subtract-one to these primitives gives a lower bound on $Bw$ times the retained width. Thus neither skip can discard a solution, and no precision assumption is made. The integers below are within signed 64-bit bounds at the observed speed maxima; intermediate scaled products use 128 bits. Both rows were also replayed with undefined-behavior sanitization.

|swaps|visited sets, from $r=n$ down to 0|max cutoffs, from $r=n$ down to 1|premature empty banks|
|---|---|---|---:|
|4|715, 3704, 5354, 1624, 4|346, 393, 424, 344|0|
|5|1287, 14730, 48761, 48502, 8282, 7|565, 691, 642, 491, 473|0|

We independently evaluate the terminal sets by opposition of slopes. At a positive maximum below $1/2$ some increasing and decreasing linear pieces are both active; their speeds $v,w$ are distinct and $(v+w)t$ is integral. A common height $1/2$ is impossible here since every covering set has an even speed and at least one odd speed (at most five deletions). Test all such denominators without capping them. The table above gives the outputs.

Compile with C++17 and assertions enabled. Run once with arguments 4 2 25 and once with 5 2 25; feed both outputs to the Python checker.

~~~cpp
#include<bits/stdc++.h>
using namespace std;
using L=long long;using I=__int128_t;
const L B=1LL<<43;
L p,d,cnt[7],leaf,fail,cutoff[7];
struct Q{L a,b;bool operator<(Q y)const{return a*y.b<b*y.a;}};
using Bank=vector<pair<Q,Q>>;
Bank add(const Bank& A,int v){
 Bank C;
 for(auto [l,u]:A)for(int i=l.a*v/l.b;i<=u.a*v/u.b;i++){
    Q a=max(l,Q{d*i+p,d*v}),b=min(u,Q{d*(i+1)-p,d*v});
    if(a<b)C.push_back({a,b});
 }
 return C;
}
// floor of B times the good phase length from 0 to v*t
L len(Q t,int v){
 L x=t.a*v;
 return I(B)*((x/t.b)*(d-2*p)*t.b+clamp(d*(x%t.b)-p*t.b,0LL,(d-2*p)*t.b))/(d*t.b);
}
set<vector<int>> seen;
void go(vector<int> v,int r,const Bank& A){
 sort(v.begin(),v.end());if(!seen.insert(v).second)return;
 cnt[r]++;
 if(A.empty()){
    if(r)fail++;else leaf++;
    if(fail+leaf<=100){cout<<r<<":";for(int w:v)cout<<" "<<w;cout<<endl;}
    return;
 }
 if(!r)return;
 L m=A.size(),W=0;
 for(auto [a,b]:A)W+=I(B)*b.a/b.b-I(B)*a.a/a.b-1;
 assert(W>0);
 I M=(I(B)*m*2*p*r*(d-2*p))/(I(d)*(d-2*p*r)*W);
 assert(M<100000);cutoff[r]=max(cutoff[r],L(M));
 L q=1;
 if(r==1)for(int i=2;i<=14;i++){
   bool ok=false;for(int x:v)if(!(x%i))ok=true;
   if(!ok)q=lcm(q,L(i));
 }
 for(int w=(13/q+1)*q;w<=M;w+=q){
   if(binary_search(v.begin(),v.end(),w))continue;
   L good=0;
   for(auto [a,b]:A)good+=len(b,w)-len(a,w)-1;
   if(I(good)*r>I(W+2*m)*(r-1)*w)continue;
   auto z=v;z.push_back(w);
   go(z,r-1,add(A,w));
 }
}
int main(int argc,char**argv){
 int n=atoi(argv[1]);p=atoi(argv[2]);d=atoi(argv[3]);assert(d>2*n*p && d<=300);
 for(int s=0;s<8192;s++)if(__builtin_popcount(s)==13-n){
   Bank A={{{0,1},{1,2}}};vector<int> v;
   for(int w=1;w<=13;w++)if(s>>(w-1)&1){A=add(A,w);v.push_back(w);}
   go(v,n,A);
 }
 cout<<n<<" "<<p<<"/"<<d<<" fails "<<fail<<" leaves "<<leaf;
 for(int i=0;i<=n;i++)cout<<" "<<cnt[i]<<":"<<cutoff[i];cout<<endl;
}
~~~

~~~python
from itertools import combinations
from fractions import Fraction as F
import sys
for line in sys.stdin:
    if not line.startswith('0:'):continue
    V=list(map(int,line.split()[1:]))
    assert len(set(V))==len(V)==13 and all(any(v%q==0 for v in V) for q in range(2,15))
    D={v+w for v,w in combinations(V,2)}
    E={F(t,d):F(min(min(t*v%d,d-t*v%d) for v in V),d) for d in D for t in range(1,d//2+1)}
    z=max(E.values())
    print(sorted(set(range(1,14))-set(V)),[v for v in V if v>=14],z,','.join(str(t) for t in E if E[t]==z))
~~~
