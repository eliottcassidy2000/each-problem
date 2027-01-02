# AP13 with two through six arbitrary replacements: a one-interval proof

**Computer-assisted theorem.** Keep any $13-r$ different speeds from $\{1,\ldots,13\}$ and add any $r$ distinct integers above 13, for $2\le r\le6$. There exists an open interval of times on which every distance to the nearest integer is **strictly greater than $1/14$**. No upper height, ratio or primitivity hypothesis. The [three-replacement chord argument](https://github.com/eliottcassidy2000/each-problem/commit/890f1b5441ad35dcfc67f45c552c5d91d289edda) motivated the question. We need no moment polynomial in the proof.

## The interval cutoff

Suppose the already imposed clocks leave an open safe interval of length $b>0$. On this interval an unexamined speed $v$ covers with danger at most the fraction
$$
F(y)=\frac{\lfloor y\rfloor/7+\min(\{y\},1/7)}{y},\qquad y=vb.
$$
Indeed in its phase coordinate each whole period pays exactly $1/7$, and the remainder at most its length or $1/7$. The convention that equality is dangerous does not change lengths.

For $s=1,\ldots,6$ put $c_s=1,2,3,4,10,30$ respectively. On $y>c_s/7$ one has $F(y)\le 1/s$, strictly except possibly at a single point for each $s$. To check, within a period the peak at $j+1/7$ is $(j+1)/(7j+1)$ and these peaks decrease. For the first four cases start on the decreasing part of period zero; the next peak is $1/4$. For five start at $10/7$, after the first post-zero peak, where the value is $1/5$; the peak at $2+1/7$ equals $1/5$. For six start at $30/7$, where the value is $1/6$, and the next peak at $5+1/7$ equals $1/6$. For $s=1$ the inequality is strict throughout the stated open range.

Thus if the **least** of the $s$ remaining speeds exceeds $c_s/(7b)$, the sum of their covered fractions is strictly below one, using distinctness in the equality cases. The complement has positive length and contains a strict open subinterval. No independence assumption is involved.

## Complete recursion

Work on $(0,1/2)$ and keep the exact list of open intervals. Imposing speed $v$ means intersecting each interval with the disjoint intervals
$$
\left(\frac{14j+1}{14v},\frac{14j+13}{14v}\right).
$$
Starting the iteration at $j=\lfloor v\cdot\text{left endpoint}\rfloor$ skips no intersection. Reject zero-length intersections. For every nonempty list with $s$ speeds still to insert, compute the smallest floor $\lfloor c_s/(7b)\rfloor$ over its intervals. This uses its longest component. All larger choices are solved at once. Recurse over each smaller or equal next speed strictly greater than the previous one (initially 13). Empty lists at **any** depth are failures; nonempty lists at depth zero are literal terminal certificates.

| Replacements | Initial cores | Largest cap at each successive stage | Terminal lists | Failures |
|---:|---:|---|---:|---:|
|2|78|45,62|595|0|
|3|286|58,62,76|2,324|0|
|4|715|52,68,74,71|7,321|0|
|5|1,287|100,78,81,80,84|17,720|0|
|6|1,716|268,446,297,156,109,99|39,317|0|

For six the nonterminal list counts by stage are 1,716; 160,640; 7,328,372; 962,508; 2,016,094; 1,382,897. A stage with no explicit child can be successful because the next speed is already above its cap. The sharp distinction here is between a cutoff for the **next** speed and an unsupported bound on the largest speed.

The one-replacement strict statement is intentionally absent (e.g. replacing 12 by 24). At seven remaining clocks, the limiting sum of the individual danger fractions is one, so the strict proof needs another ingredient. No unrestricted LRC is asserted.

## Exact replay

Compile with GCC, e.g. g++ -O3 -std=c++17, and run once with each argument 2 through 6. The cap guard is a failure exit, not a truncation. While it holds, all endpoint denominators are at most 14 million and endpoints lie in the half interval. The signed 64-bit intermediate integers and 128-bit cross products have ample room; even the cap division before taking the minimum is below $30(14\cdot10^6)^2$. The finite visit totals above also fit signed 64-bit integers.

```cpp
#include <algorithm>
#include <cstdlib>
#include <cassert>
#include <iostream>
#include <vector>
using namespace std;
using I=long long;
using W=__int128_t;
struct Pt{I x,y;};
bool operator<(Pt a,Pt b){return W(a.x)*b.y<W(b.x)*a.y;}
struct Gap{Pt a,b;};
using Bank=vector<Gap>;
Bank clip(const Bank& B,I v){
 Bank R;
 for(auto [a,b]:B){
  I i=I(W(v)*a.x/a.y);
  for(;W(14*i+1)*b.y<W(14*v)*b.x;i++){
   Pt l=max(a,Pt{14*i+1,14*v}),r=min(b,Pt{14*i+13,14*v});
   if(l<r) R.push_back({l,r});
  }
 }
 return R;
}
I cnt[8],tries[8],mx[8],bad;
vector<I> X;
void visit(const Bank& B,int s,I prev){
 cnt[s]++;
 if(B.empty()){
  ++bad;for(I x:X)cerr<<x<<" "; cerr<<"EMPTY\n";abort();
 }
 if(!s)return;
 I cap=1000000000;
 for(auto [a,b]:B){
  W num=W(b.x)*a.y-W(a.x)*b.y;
  cap=min(cap,I(W(s<=4?s:s==5?10:30)*a.y*b.y/(7*num)));
 }
 if(cap>=1000000)abort();
 mx[s]=max(mx[s],cap);
 for(I v=prev+1;v<=cap;v++){
  tries[s]++;
  X.push_back(v);
  visit(clip(B,v),s-1,v);
  X.pop_back();
 }
}
int main(int argc,char**argv){
 int r=argc>1?atoi(argv[1]):4; if(r<2||r>6)abort();
 for(int k=0;k<8192;k++) if(__builtin_popcount(k)==13-r){
  Bank B={{{0,1},{1,2}}};
  X.clear();
  for(int j=1;j<=13;j++)if(k>>(j-1)&1){
    B=clip(B,j);
    X.push_back(j);
  }
  visit(B,r,13);
 }
 for(int s=r;s;s--)cout<<s<<": "<<cnt[s]<<" "<<mx[s]<<" "<<tries[s]<<"\n";
 cout<<"terminal "<<cnt[0]<<" failed "<<bad<<endl;
}
```

## Separate check on the original chord question

For the two original stencils A,B, the unmodified leading numerator $E$ of the [source](https://github.com/eliottcassidy2000/each-problem/commit/890f1b5441ad35dcfc67f45c552c5d91d289edda) is positive on all 715 initial nine-clock cores with $s=4$. Its minima at scale 5045040 and multiplier 12 are 39973869826560 and 48020748424704, both on $(1,2,3,5,7,8,9,11,13)$. This initial test is separate from, and unnecessary for, the interval proof above.

```python
from math import prod,lcm
from itertools import combinations
L=14*lcm(*range(1,14))
for roots in [(1,2,3,5,6,9,10,12,13),(1,2,3,5,6,10,11,12,13)]:
 Q=[prod(i-j for i in roots) for j in range(14)]
 W=[84*Q[i]+4*min(12*(Q[i+j]-Q[i])//j for j in range(1,5)) for i in range(10)]
 tests=[]
 for row in combinations(range(1,14),9):
  E=0;k=9;old=0
  for x,d in sorted(((14*i+h)*L//(14*v),d) for v in row for i in range(v) for h,d in [(1,-1),(13,1)]):
   E+=(x-old)*W[k];old=x;k+=d
  E+=(L-old)*W[k];tests.append((E,row))
 print(min(tests))
```
