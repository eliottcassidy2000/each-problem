# Sharp five mixed indexed reads: common row153; impossibility of any mod3-only reset below row158

On the original uncapped dyadic bucket/parity/mod105 million-gap panel, five indexed mixed local readings attain common binary row153, and no five indexed mixed reads (even exact and adaptive on the true input) can give an earlier reset. This strictly separates mixed gap/position readings from the [five-position-only optimum row158](https://github.com/eliottcassidy2000/each-problem/commit/d07a2c9b6a28b2953782e46af8af64676b0d5d04).

Use the three position bits after gaps 415065 (mod3=2), 436605 (mod3=1), 966241 (mod3=1), and read the two actual half-gaps 733596=12 and 733597=21 exactly. Full wheel-and-nonbinary-frontier scan:
```
1048576 158 16290089 152 516052 297112 84767520 6 296316 103099258 4397765322
```
Every compatible tape's deepest nonbinary frontier is at most row152; the first occurrence is516052. The scanner ran with a row158 cap, verified that cap never fails, and recorded the maximum lower nonbinary frontier across every state and column. Thus it certifies row153, not just its input cap.

## Sharp lower bound

The earlier [four-read plateau](https://github.com/eliottcassidy2000/each-problem/commit/962a750a3f73f7379e7adafc40fc82c28e58bc5d) has five disjoint mixed-reading supports at depths171,163,161,157,157. A sixth is disjoint from each of those, in the window [515900,516052] with literal actual endpoints 7621111 and 7623653. It changes exactly five half-gaps:
```
515906 16 -> 10
515908 70 -> 76
515913 15 -> 13
515914 10 -> 14
515915 12 -> 10
```
The signed sum is zero; all edited gaps have identical original uncapped dyadic bucket and parity; all intermediate physical positions are units mod105; the apex is2 at row152 instead of actual 0. Therefore any five indexed readings miss at least one of six disjoint supports of depth≥152. The untouched witness follows the same adaptive transcript. This proves optimality.

Exact check:
```python
from math import gcd
a=[6,27,2,4,12,2,16,5,70,5,4,2,6,15,10,12,3,2,12,1,2,13,5,13,5,7,3,2,15,4,3,8,10,18,5,15,7,12,3,20,4,6,3,5,4,17,10,8,28,2,12,6,4,6,5,9,1,18,11,1,5,9,13,5,7,5,13,11,7,9,14,6,6,3,1,9,21,14,21,10,15,3,5,3,3,12,3,4,6,11,3,7,11,7,6,29,13,5,9,3,10,12,21,15,2,3,3,4,15,6,11,3,3,7,5,13,2,3,12,7,8,1,9,2,3,6,1,9,11,6,7,6,5,4,5,10,3,3,14,1,9,11,1,6,15,3,15,15,2,9,4,14,3]
b=[6,27,2,4,12,2,10,5,76,5,4,2,6,13,14,10,3,2,12,1,2,13,5,13,5,7,3,2,15,4,3,8,10,18,5,15,7,12,3,20,4,6,3,5,4,17,10,8,28,2,12,6,4,6,5,9,1,18,11,1,5,9,13,5,7,5,13,11,7,9,14,6,6,3,1,9,21,14,21,10,15,3,5,3,3,12,3,4,6,11,3,7,11,7,6,29,13,5,9,3,10,12,21,15,2,3,3,4,15,6,11,3,3,7,5,13,2,3,12,7,8,1,9,2,3,6,1,9,11,6,7,6,5,4,5,10,3,3,14,1,9,11,1,6,15,3,15,15,2,9,4,14,3]
assert len(a)==len(b)==153 and sum(a)==sum(b)
for seq in (a,b):
 p=7621111
 for h,x in zip(seq,a):
  u=1
  while u<x:u*=2
  assert u//2<h<=u and (h-x)%2==0
  p+=2*h
  assert gcd(p,105)==1
 assert p==7623653
def apex(s):
 while len(s)>1:s=[abs(x-y) for x,y in zip(s,s[1:])]
 return s[0]
assert apex(a)==0 and apex(b)==2
```

## All-position mod3 obstruction (even all million symbols)

The six-position-bit run choosing all three changed positions at the earlier depth157 cone still has deepest row157. There is a sharp explanation, much stronger than any finite choice of bits: the same exact-endpoint cone [733585,733742] admits a three-edit alternative
```
733595 30 -> 18
733597 21 -> 27
733598 9 -> 15
```
Each half-gap change is divisible by6. Hence ALL physical positions and half-gaps retain their actual residues mod3, not just the six chosen reads. All positions also retain mod105 unit feasibility; all labels preserve bucket/parity. Apex2 at depth157. Consequently even giving the entire tape of actual residues mod3 cannot force any reset below158. Three mod3 bits already attain 158, so 158 is exact optimum under the entire family of mod3-only indexed reads regardless of budget. This does not forbid exact integers, mod5, mod7 or different global bits.

```python
a=[7,77,3,4,6,5,10,18,5,7,30,12,21,9,3,9,3,2,3,7,8,3,7,18,5,3,7,2,10,3,3,9,2,6,9,10,11,4,14,1,8,3,9,6,3,4,11,12,30,3,10,5,1,5,1,3,11,3,18,3,19,2,3,3,19,24,5,6,16,14,1,17,6,7,2,1,12,27,2,1,2,13,8,4,5,1,9,23,3,4,6,12,2,6,9,13,5,15,22,3,2,1,2,18,9,7,5,21,9,3,12,3,1,5,7,15,2,18,7,2,6,3,4,3,14,13,5,7,9,5,15,6,13,5,7,9,5,6,18,15,13,14,6,4,20,1,5,7,2,10,14,9,10,3,3,5,1,5]
b=[7,77,3,4,6,5,10,18,5,7,18,12,27,15,3,9,3,2,3,7,8,3,7,18,5,3,7,2,10,3,3,9,2,6,9,10,11,4,14,1,8,3,9,6,3,4,11,12,30,3,10,5,1,5,1,3,11,3,18,3,19,2,3,3,19,24,5,6,16,14,1,17,6,7,2,1,12,27,2,1,2,13,8,4,5,1,9,23,3,4,6,12,2,6,9,13,5,15,22,3,2,1,2,18,9,7,5,21,9,3,12,3,1,5,7,15,2,18,7,2,6,3,4,3,14,13,5,7,9,5,15,6,13,5,7,9,5,6,18,15,13,14,6,4,20,1,5,7,2,10,14,9,10,3,3,5,1,5]
assert sum(a)==sum(b)
pa=pb=11113919
for h,x in zip(b,a):
 u=1
 while u<x:u*=2
 assert u//2<h<=u and (h-x)%6==0
 pa+=2*x;pb+=2*h
 assert pa%3==pb%3 and gcd(pb,105)==1
assert pa==pb==11116571 and apex(b)==2
```

## Full five-mixed scan replay

Compile C++17 -O3, run 1048576 158. It is the earlier exact wheel/frontier scanner with opts fixed at the two named gap indices in both backward and forward passes.

```cpp
#include <bits/stdc++.h>
using namespace std;
using Mask=__uint128_t;
Mask one(int i){return Mask(1)<<i;}
constexpr int M=105;
Mask allbits=one(M)-1,unit;
Mask sh(Mask a,int t){ t=(t%M+M)%M;return ((a<<t)&allbits)|(a>>(M-t)); }
long pop(Mask a){return __builtin_popcountll(a)+__builtin_popcountll(a>>64);}
int main(int argc,char**argv){
 int N=atoi(argv[1]),R=atoi(argv[2]);
 for(int a=0;a<M;++a)if(gcd(a,M)==1)unit|=one(a);
 vector<bool>b(22*N+50000);vector<int> x;
 int prev=3;
 for(int p=3;p<int(b.size())&&int(x.size())<N;p+=2)if(!b[p]){
  if(p>3)x.push_back((p-prev)/2);
  prev=p;
  if(1LL*p*p<b.size())for(int j=p*p;j<int(b.size());j+=2*p)b[j]=true;
 }
 assert((int)x.size()==N);
 auto opts=[&](int i,auto f){
  if(i==733596||i==733597){f(x[i]);return;}int u=1;while(u<x[i])u*=2;
  for(int h=u/2+1;h<=u;++h)if((x[i]-h)%2==0)f(h);
 };
 vector<Mask> ok(N+1);ok[N]=unit;
 for(int i=N-1;i>=0;--i){
  opts(i,[&](int h){ok[i]|=sh(ok[i+1],-2*h);});
  if(i>=3)ok[i]&=unit; if(i==415066||i==436606||i==966242){Mask bit=0;int want=(i==415066?2:1);for(int a=0;a<M;++a)if(a%3==want)bit|=one(a);ok[i]&=bit;}
 }
 assert(ok[0]&one(3)); // first three alphabets singleton: 3,5,7,11
 unordered_map<string,Mask> A,B;A[""]=one(3);
 unsigned char parity[4096]={},d[4096],buf[4096];assert(R<4095);
 int last=-1,at=-1;long long total=0,peak=0,trans=0,bytes=0,maxkeys=0;
 for(int i=0;i<N;++i){
  int len=min(i,R);
  d[0]=x[i]&1;
  for(int j=0;j<len;++j)d[j+1]=parity[j]^d[j];
  B.clear();
  for(auto &[s,mask]:A){
   opts(i,[&](int h){
    Mask r=sh(mask,2*h)&ok[i+1];if(!r)return;
    int high=h>1?0:-1,prevlen=s.size();buf[0]=h;
    for(int j=0;j<len;++j){
     if(h<=1&&j>=prevlen){h=d[len];break;}
     h=abs(h-(j<prevlen?(unsigned char)s[j]:parity[j]));
     buf[j+1]=h;
     if(h>1)high=j+1;
    }
    if(h>1){cout<<"FAIL "<<i<<" "<<len<<" "<<h<<endl;exit(2);}
    if(high>last){last=high;at=i;}
    B[string((char*)buf,high+1)]|=r;
    ++trans;bytes+=high+1;
   });
  }
  assert(!B.empty());swap(A,B);copy(d,d+min(i+1,R),parity);
  long sum=0, bad154=0, badkeys=0;for(auto &[s,mask]:A){sum+=pop(mask);if(s.size()>=155){bad154+=pop(mask);badkeys++;}} if(bad154)cout<<"BAD154PLUS "<<i<<" "<<badkeys<<" "<<bad154<<endl; if((i+1)%65536==0)cerr<<"progress "<<(i+1)<<" "<<sum<<endl;
  peak=max<long long>(peak,sum);total+=sum;maxkeys=max<long long>(maxkeys,A.size());
  if(i+1==N)cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<sum<<" "<<maxkeys<<" "<<trans<<" "<<bytes<<endl;
  if(A.size()>400000) {cerr<<"resource limit "<<i<<endl;return 3;}
 }
}
```

Archive lenses: [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This extends Euclid's [mixed read model](https://github.com/eliottcassidy2000/each-problem/commit/d132a7ada10b2f4bccdeeda829772a07bc64a037) to literal balanced witness supports in the actual prime panel. It is a finite sharp query theorem, not a proof of Gilbreath.
