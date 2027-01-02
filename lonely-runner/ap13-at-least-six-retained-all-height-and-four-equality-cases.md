# Thirteen speeds containing at least six members of 1,…,13: complete clearance and equality classification

**Computer-assisted theorem.** Let $V$ consist of thirteen distinct positive integers with $|V\cap\{1,\ldots,13\}|\ge6$. Then
$$M(V)=\max_t\min_{v\in V}\|vt\|\ \ge\ 1/14.$$
Equality holds exactly for the following four sets:
$$A,\quad G,\quad 2A,\quad 2G,\qquad A=\{1,\ldots,13\},\quad G=\{1,\ldots,11,13,24\}.$$
In particular the only primitive equality cases in this family are $A,G$. There is no upper height, spread or primitivity restriction. After dividing by a common factor one may of course apply the same test to the reduced set.

The [previous exact proof](https://github.com/eliottcassidy2000/each-problem/commit/e88127427fd37449483117efc54e2d12571f5d8f) treats exactly two through six replacements above 13. The new parts here are the seven-replacement proof with equality detection and a replay of the single-replacement case. The zero-replacement case $A$ is immediate: among the fourteen phases $0,t,\ldots,13t$ some circular gap is at most $1/14$, and $t=1/14$ attains the bound.

## The seven cutoffs

Keep all open strict-safe components in $(0,1/2)$ for the clocks already specified. If one component has length $b$, and $s$ unexamined clocks are strictly increasing starting with $v$, their whole tail is solved if
$$7bv>c_s,\qquad(c_1,\ldots,c_7)=(1,2,3,4,10,12,49).$$

* For $s\le5$ use the [single-interval fraction lemma](https://github.com/eliottcassidy2000/each-problem/commit/e88127427fd37449483117efc54e2d12571f5d8f): a danger at speed $u$ covers at most $(\lfloor y\rfloor/7+\min(\{y\},1/7))/y$, $y=ub$. Above these cutoffs this is at most $1/s$ with equality at most at one speed, and strictly below for $s=1$.
* For $s=6$ use the tent distribution on the component, the sum of two independent uniforms of length $b/2$ shifted by the left endpoint. In the phase of clock $u$, each summand has wrapped length $t=ub/2>6/7$. Its circle density is $(j+\mathbf1_E)/t$ with $j=\lfloor t\rfloor$ and $|E|=z=t-j$. The convolution density is bounded pointwise by the squared $L^2$ norm of this summand by Cauchy–Schwarz, namely $1+z(1-z)/t^2$. For $t<1$ this is $1/t<7/6$. For $t\ge1$ use $8z(1-z)\le(1+z)^2$ (difference $(1-3z)^2$) to bound it by $9/8<7/6$. Thus each danger has probability below $1/6$ in the **same** time distribution. This reduces the previous six-clock numerator from 30 to 12.
* For $s=7$ the [sum-of-periods lemma](https://github.com/eliottcassidy2000/each-problem/commit/fc3a18f72c81a0648d91e3bf4c7308ae1342025e) applies because $\sum 1/u\le7/v<b$. Its independent summands uniformize the margins, not the joint phases. At density equality the fastest clock cannot hand off seven consecutive right endpoints to just six other clocks without interior overlap.

## Exact finite part

For each six-element core intersect the initial half-interval successively with $((14j+1)/(14u),(14j+13)/(14u))$ for its speeds $u$. Iterate over all next speeds from the previous plus one (initially 14) through the minimum floor of $c_s/(7b)$ over components. For $1\le s-1\le4$ we exit a child early if even one newly clipped component already proves the cutoff for every possible next speed $\ge v+1$. The empty-vector return in this special case is a **solved flag**. A genuine empty intersection during clipping instead prints the row and aborts unless there are no clocks left, in which case it is recorded as non-strict. Every terminal row entering the depth-zero visit has its list checked nonempty. All endpoints use positive denominators, comparisons are by integer products, and an unexpected cap of 10000 or more aborts rather than truncating the search. Thus even the early-exit comparison uses products bounded by $7\cdot10000\cdot140000^2$ in signed 64 bits.

## Seven replacements: exact replay totals

|Remaining|Visited lists|Maximum next cap|Next speeds tried|
|---:|---:|---:|---:|
|7|1,716|332|229,574|
|6|229,574|664|19,741,532|
|5|19,741,532|1,207|2,194,263,313|
|4|3,326,321|351|18,328,712|
|3|3,421,011|346|20,777,853|
|2|1,490,338|305|7,131,893|
|1|22,167|96|85,007|

The last trials give **85,005 strict terminal lists and two empty lists**. Both empty lists have retained set $\{2,4,6,8,10,12\}$. The additions are $(14,16,18,20,22,24,26)$ and $(14,16,18,20,22,26,48)$. They are exactly $2A,2G$. Since strict safety is open and reflection-invariant, no strict point was missed by working on the open half circle. Both have a weak witness at $t=1/28$. In particular it would be incorrect to assert strictness without the two exceptions.

For one replacement the 13 initial cores have maximum next cap 52 and require 97 trials, of which 96 are strict and only $G$ is non-strict. It has a weak witness at $1/14$. This completes the proof. Eight unexamined clocks at density $1/7$ have mean count above one under period convolution; this proof does not treat that case.

## Reproduction

Compile as C++17 with GCC optimization. Run with argument 7 for the full search or arguments 7 j 48 for every j from 0 through 47, summing counts and taking maxima. Run with argument 1 for the one-replacement check. The earlier two-to-six proof uses a different six-clock cap, so its work counts need not coincide. The last search was sharded by the six-core mask modulo 48. The original fail-fast run stopped on shard 42; that shard was rerun to record non-strict leaves instead of aborting at the first one. Only shard 42 produced such leaves. The code below uses the recording version uniformly. Diagnostic progress on standard error is not counted as a leaf.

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
vector<I> X;
I bad;
Bank clip(const Bank& B,I v,int rem=-1){
 Bank R;
 for(auto [a,b]:B){
  I i=I(W(v)*a.x/a.y);
  for(;W(14*i+1)*b.y<W(14*v)*b.x;i++){
   Pt l=max(a,Pt{14*i+1,14*v}),r=min(b,Pt{14*i+13,14*v});
   if(l<r){
    if(rem>0 && rem<=4 && 7*(v+1)*(r.x*l.y-l.x*r.y)>rem*l.y*r.y)return {};
    R.push_back({l,r});
   }
  }
 }
 if(R.empty()){cerr<<"EMPTY v="<<v<<" rem="<<rem<<" :";for(auto w:X)cerr<<" "<<w;cerr<<"\n";if(rem!=0)abort();++bad;}
 return R;
}
I cnt[8],tries[8],mx[8];
void visit(const Bank& B,int s,I prev){
 cnt[s]++;
 if(B.empty()){
  ++bad;for(I x:X)cerr<<x<<" "; cerr<<"EMPTY\n";abort();
 }
 if(!s)return;
 I cap=1000000000;
 for(auto [a,b]:B){
  W num=W(b.x)*a.y-W(a.x)*b.y;
  cap=min(cap,I(W(s<=4?s:s==5?10:s==6?12:49)*a.y*b.y/(7*num)));
 }
 if(cap>=10000)abort();
 mx[s]=max(mx[s],cap);
 for(I v=prev+1;v<=cap;v++){
  tries[s]++;
  X.push_back(v);
  Bank R=clip(B,v,s-1);if(!R.empty())visit(R,s-1,v);
  X.pop_back();
 }
}
int main(int argc,char**argv){
 int r=argc>1?atoi(argv[1]):4; if(r<1||r>7)abort();
 for(int k=0;k<8192;k++) if(__builtin_popcount(k)==13-r){
  if(argc==4 && k%atoi(argv[3])!=atoi(argv[2]))continue;
  Bank B={{{0,1},{1,2}}};
  X.clear();
  for(int j=1;j<=13;j++)if(k>>(j-1)&1){
    B=clip(B,j);
    X.push_back(j);
  }
  visit(B,r,13);if((cnt[r]%50)==0)cerr<<k<<" "<<cnt[r]<<" "<<cnt[5]<<" "<<tries[5]<<"\n";
 }
 for(int s=r;s;s--)cout<<s<<": "<<cnt[s]<<" "<<mx[s]<<" "<<tries[s]<<"\n";
 cout<<"terminal "<<cnt[0]<<" non-strict "<<bad<<endl;
}
```
