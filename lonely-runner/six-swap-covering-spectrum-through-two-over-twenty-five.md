# Six swaps: the all-height covering minimum drops to 1/13

Delete six distinct members of $\{1,\ldots,13\}$ and adjoin six distinct integers $\ge14$. Require each $q=2,\ldots,14$ to divide at least one resulting speed. Put $M(U)=\max_t\min_{v\in U}\|vt\|$.

**Theorem.** The unique minimum is **$1/13$**, attained by $2\{1,\ldots,12\}\cup\{13\}$. The second distinct value is **$2/25$**, attained by exactly seven sets. Every other admissible set has a positive-width interval with all distances strictly greater than $2/25$.

Here are all eight rows, grouped into families. Times list every maximizer on $(0,1/2]$; reflect for the other half.

|retained old speeds|new speeds|$M$|times|
|---|---|---|---|
|2,4,6,8,10,12,13|14,16,18,20,22,24|1/13|$j/26$ for odd $1\le j\le11$|
|2,4,6,8,10,12,13|14,16,18,20,22,48|2/25|1/25|
|1,4,6,7,10,11,13|16,17,19,23, $a,b$ with $a=18,27$ and $b=84,168,252$ independently|2/25|8/25|

The winner is easy to see once identified: among the 13 points $0,2t,\ldots,24t$ some pair has circular distance at most $1/13$. At equality they must be equispaced. Of their lifts $t=j/26$, the additional speed 13 discards exactly the even ones, with multiples of 13 excluded by the grid already.

Thus the [four/five-swap plateau](https://github.com/eliottcassidy2000/each-problem/commit/88f93be67ad4497d82bb0e67f07393b3ddbfc046) ends at six. This is not the full covering minimum or unrestricted Lonely Runner.

## Certificate and pruning argument

Use $\theta=p/d=2/25$. At each node let $A$ be the disjoint positive-width intervals in $(0,1/2)$ on which every speed so far clears $\theta$ strictly. Endpoints are rational and discarded. Write $W$ for total width and $m$ for component count. With $r$ new speeds remaining, an extension with $M\le\theta$ has some remaining speed removing at least $W/r$ from $A$. A strip with period $1/w$ and bad fraction $2\theta$ removes at most
$$2\theta W + m\cdot 2\theta(1-2\theta)/w,$$
by the oscillation of its centered primitive. Hence only
$$w\le m\cdot2pr(d-2p)/(d(d-2pr)W)$$
need be tested. This still works at $r=6$ since $d-2pr=1$. The [four-box method](https://github.com/eliottcassidy2000/each-problem/commit/ae1a86e78819f2add3840988d22584b6a7d560c6) gives a smaller first height cutoff using a different measure. Here the decisive reduction is in *how many times the same completion is paid for*.

Compute a list of all unused candidates possibly removing the requisite fraction, excluding choices already forbidden by ancestors. At $r=1$ enforce divisibility by the lcm of the remaining missing moduli. Order the list by an estimate of increasing retained mass, breaking ties by speed. At each branch forbid the chosen speed **and all its earlier siblings** for the whole descent. Unmark only the list this node created when returning. This is sound even though the measure and order change at each step: for any failing completion choose its first member in the current candidate list. It loses no other member to these new exclusions. At the next step existence of a qualified member follows anew. Thus every failing completion follows one unique path. No speed is required to be the smallest in its completion. A blank safe bank with slots remaining would be an unresolved obstruction, explicitly counted.

### Certified arithmetic

Store exact interval endpoints. Set $B=2^{33}$. For each component $(a,b)$ sum $\lfloor Bb\rfloor-\lfloor Ba\rfloor-1$ to form $W_-$, so $W_-\le BW\le W_-+2m$. Use this lower width for the cutoff. For a candidate $w$, integrate the good indicator on the phase line from 0 to $wt$, using whole periods and one clipped remainder:
$$F(x)=(1-2\theta)\lfloor x\rfloor+\min(1-2\theta,\max(0,\{x\}-\theta)).$$
The routine len computes $\lfloor BF(wt)\rfloor$ exactly; flooring the nonnegative remainder numerator just before final integer division does not change the quotient. Sum the analogous floored right minus floored left minus one to get a lower bound on $Bw$ times retained width. Compare that lower bound with $(W_-+2m)(r-1)w/r$ and reject only by strict inequality. Rounded ordering keys play no role in feasibility. For the displayed runs the maximum tested height is below 5,000, $m<10^4$, endpoints have denominators at most $25\cdot5000$, and the scaled products fit signed 64 bits.

### Replay

Run the C++17 code with argument 6 and assertions enabled, optionally compiling with OpenMP. Pipe standard output into the Python checker. The first row below is the main run; the second checks the unique floor again with different rounding, a different threshold and numerical speed order (replace $B$ by $2^{34}$, set $p=1,d=13$, and omit the sort of pick). The second run also used undefined-behavior sanitization. All node counts go from six slots remaining down to none.

~~~text
threshold  nodes by remaining slots                                  early empty   terminal empty
2/25       1716 123782 235144 166697 36556 1932 8                       0              8
1/13       1716  54539 141938 112798 22850  698 1                       0              1
max cutoffs, 2/25: 2746 4750 2231 969 498 539
max cutoffs, 1/13: 1277 2743 1245 617 393 264
~~~

The independent terminal evaluation tests every denominator $v+w$ for distinct speeds. A positive maximum below $1/2$ has opposite active slopes, forcing $(v+w)t$ integral. There are both even and odd speeds, ruling out simultaneous distance $1/2$. This last test also recovers isolated times that were deliberately dropped in the width calculation.

~~~cpp
#include<bits/stdc++.h>
using namespace std;
using L=long long;
const L B=1LL<<33;
const L p=2,d=25;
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
L len(Q t,int v){
 L x=t.a*v;
 return (B*((d-2*p)*(x/t.b)) + B*clamp(d*(x%t.b)-p*t.b,0LL,(d-2*p)*t.b)/t.b)/d;
}
struct Search{
 L cnt[7]={},maxc[7]={},fail=0;
 set<vector<int>> leaves;
 bool forbidden[100000]={};
 void go(vector<int> &v,int r,const Bank& A){
    cnt[r]++;
    if(A.empty()){
        if(r){fail++;return;}
        auto z=v;sort(z.begin(),z.end());leaves.insert(z);return;
    }
    if(!r)return;
    L m=A.size(),W=0;
    for(auto [a,b]:A)W+=B*b.a/b.b-B*a.a/a.b-1;
    assert(W>0 && m<10000);
    L M=B*m*2*p*r*(d-2*p)/(d*(d-2*p*r)*W);
    assert(M<100000);maxc[r]=max(maxc[r],M);
    L q=1;
    if(r==1)for(int i=2;i<=14;i++){
       bool ok=false;for(int x:v)if(x%i==0)ok=true;
       if(!ok)q=lcm(q,L(i));
    }
    vector<pair<L,int>> pick;
    for(int w=(13/q+1)*q;w<=M;w+=q){
       if(forbidden[w])continue;
       L good=0;
       for(auto [a,b]:A)good+=len(b,w)-len(a,w)-1;
       if(good*r>(W+2*m)*(r-1)*w)continue;
       pick.push_back({good/w,w});
    }
    sort(pick.begin(),pick.end());
    for(auto [h,w]:pick){
       forbidden[w]=true;
       v.push_back(w);
       go(v,r-1,add(A,w));
       v.pop_back();
    }
    for(auto [h,w]:pick)forbidden[w]=false;
 }
};
int main(int argc,char**argv){
 int n=atoi(argv[1]);
 assert(n>0&&n<=6);
 L counts[7]={},cuts[7]={},fail=0,done=0;
 set<vector<int>> all;
 #pragma omp parallel for schedule(dynamic,1) num_threads(5)
 for(int s=0;s<8192;s++)if(__builtin_popcount(s)==13-n){
   Bank A={{{0,1},{1,2}}};vector<int> v;
   for(int w=1;w<=13;w++)if(s>>(w-1)&1){A=add(A,w);v.push_back(w);}
   Search S; S.go(v,n,A);
   #pragma omp critical
   {
     all.insert(S.leaves.begin(),S.leaves.end());
     for(int i=0;i<=n;i++)counts[i]+=S.cnt[i],cuts[i]=max(cuts[i],S.maxc[i]);
     fail+=S.fail;
     if(++done%100==0)cerr<<done<<" "<<counts[1]<<" "<<fail<<endl;
   }
 }
 for(auto v:all){cout<<"0:";for(int x:v)cout<<" "<<x;cout<<endl;}
 cout<<n<<" fails "<<fail<<" leaves "<<all.size();
 for(int i=0;i<=n;i++)cout<<" "<<counts[i]<<":"<<cuts[i];cout<<endl;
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
