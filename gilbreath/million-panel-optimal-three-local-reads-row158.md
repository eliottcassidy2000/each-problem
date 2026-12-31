# Three optimal indexed local reads: common binary row158 on the million-gap Gilbreath panel

**Sharp finite result.** On the first 1,048,576 prime half-gaps starting 3→5, using exactly the uncapped dyadic bucket/parity/mod105 panel of the [optimal two-read theorem](https://github.com/eliottcassidy2000/each-problem/commit/2c51f207548f402629514b5e90a51a3b3fea2d25), the optimal common binary reset with three indexed half-gap or physical-position readings is **row158**, attained by just three bits. This is not a theorem about arbitrary global bit functions or all positive prime gaps.

Use the mod3 residue of the actual physical positions immediately following zero-based half-gaps 415065 (2), 436605 (1), and **966241 (1)**. An initial third choice after 966236=2 reached only row159, so changing it matters. Full exact scanner for the better three bits gave:

```
BAD156PLUS 733742 4 4
1048576 158 16290089 157 733742 297112 84851759 6 296316 103194765 4406883121
```

Thus the deepest surviving nonbinary row is157, first endpoint733742, and every row158 leading-wall test passed. All four residue/frontier keys at depth≥156 are at that single endpoint. The full literal replay is below; no cap on half-gaps beyond the dyadic buckets.

## Sharpness by four disjoint local obstructions

The two-read theorem contains three exact-endpoint balanced witnesses in [414984,415155], [436511,436674], and [966230,966391] of depths 171,163,161. The fourth occupies [733585,733742], which is disjoint from all three. Its exact prime endpoints are 11113919 and 11116571; change JUST TWO half-gaps:
```
733597 21 -> 17
733598  9 -> 13
```
Their sum and parity and individual uncapped dyadic bucket labels agree. Only the single intermediate physical position changes, by −8; all other literal positions unchanged, even inside the window. The changed position is 11114321 instead of11114329, a unit mod105. The altered row157 apex is2, while the actual one is 0. A full exact endpoint-local DP had four balanced failing states and the minimum edit count is2 (a balanced nontrivial edit needs at least2). The explicit witness alone suffices to prove the lower bound: any three local indexed readings can intersect at most three disjoint supports. This remains true for adaptive choices following the true tape's transcript. The untouched witness has a nonbinary cell at depth at least157. Hence no common reset before158 is possible.

Independent exact witness verifier:
```python
from math import gcd
a=[7,77,3,4,6,5,10,18,5,7,30,12,21,9,3,9,3,2,3,7,8,3,7,18,5,3,7,2,10,3,3,9,2,6,9,10,11,4,14,1,8,3,9,6,3,4,11,12,30,3,10,5,1,5,1,3,11,3,18,3,19,2,3,3,19,24,5,6,16,14,1,17,6,7,2,1,12,27,2,1,2,13,8,4,5,1,9,23,3,4,6,12,2,6,9,13,5,15,22,3,2,1,2,18,9,7,5,21,9,3,12,3,1,5,7,15,2,18,7,2,6,3,4,3,14,13,5,7,9,5,15,6,13,5,7,9,5,6,18,15,13,14,6,4,20,1,5,7,2,10,14,9,10,3,3,5,1,5]
b=[7,77,3,4,6,5,10,18,5,7,30,12,17,13,3,9,3,2,3,7,8,3,7,18,5,3,7,2,10,3,3,9,2,6,9,10,11,4,14,1,8,3,9,6,3,4,11,12,30,3,10,5,1,5,1,3,11,3,18,3,19,2,3,3,19,24,5,6,16,14,1,17,6,7,2,1,12,27,2,1,2,13,8,4,5,1,9,23,3,4,6,12,2,6,9,13,5,15,22,3,2,1,2,18,9,7,5,21,9,3,12,3,1,5,7,15,2,18,7,2,6,3,4,3,14,13,5,7,9,5,15,6,13,5,7,9,5,6,18,15,13,14,6,4,20,1,5,7,2,10,14,9,10,3,3,5,1,5]
assert len(a)==len(b)==158 and sum(a)==sum(b)
for seq in (a,b):
 p=11113919
 for h,x in zip(seq,a):
  u=1
  while u<x:u*=2
  assert u//2<h<=u and (h-x)%2==0
  p+=2*h
  assert gcd(p,105)==1
 assert p==11116571
def apex(s):
 while len(s)>1:s=[abs(x-y) for x,y in zip(s,s[1:])]
 return s[0]
assert apex(a)==0 and apex(b)==2
```

## Full exact scanner

Compile C++17 -O3 and run 1048576 158. The wheel viability backward pass and exact nonbinary frontier are unchanged from the two-read theorem; the only change is the marked third residue.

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
  int u=1;while(u<x[i])u*=2;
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
  long sum=0, bad156=0, badkeys=0;for(auto &[s,mask]:A){sum+=pop(mask);if(s.size()>=157){bad156+=pop(mask);badkeys++;}} if(bad156)cout<<"BAD156PLUS "<<i<<" "<<badkeys<<" "<<bad156<<endl; if((i+1)%65536==0)cerr<<"progress "<<(i+1)<<" "<<sum<<endl;
  peak=max<long long>(peak,sum);total+=sum;maxkeys=max<long long>(maxkeys,A.size());
  if(i+1==N)cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<sum<<" "<<maxkeys<<" "<<trans<<" "<<bytes<<endl;
  if(A.size()>400000) {cerr<<"resource limit "<<i<<endl;return 3;}
 }
}
```

Archive lenses: [one-swap hexad](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1674-from-kind-pasteur-2026-07-04-kps-2026-07-04-s5-two-lean-ad.md), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The disjoint lower bound now uses four physical windows, including the strongest possible isolated two-gap edit. The next experiment is a fourth mark at the changed position.
