# Sharp seven mixed local reads: common row150, with a better exact choice replacing the earlier bit

On the original million-gap uncapped bucket/parity/mod105 panel, seven mixed indexed local reads attain common binary row150, and none can do better even when fully exact and adaptive on the actual tape. The [six-read optimum row153](https://github.com/eliottcassidy2000/each-problem/commit/33cd9a886713a67234fe4308ae7bb1d0bef82ff8) is therefore followed by another strict improvement.

The initial seventh read (adding exact half-gap597309=70 to the previous six-read set) had deepest row151 at 436718, so common row152. The better seven-read scheme REPLACES the old mod3 position bit after 436605 by the exact gap436610=68. Use five exact half-gap reads at indices 436610,515906,597309,733596,733597, together with two original position bits immediately after 415065 (mod3=2) and 966241 (mod3=1). All zero-based. Exact full-panel replay:
```
1048576 153 16290089 149 733707 297112 84284963 6 296316 102518253 4330338344
```
Every row153 leading check passed, and no nonbinary frontier exceeds depth149, so every row150 cell is binary.

## Matching lower bound: eighth disjoint support, overlapping a cone but not a read

The earlier six-read theorem supplies seven mutually disjoint MIXED literal-reading supports at depths171,163,161,157,157,152,152. The eighth witness occupies [733558,733707], exact actual endpoints 11113513,11115997, and changes just TWO half-gaps:
```
733580 18 -> 20
733581 21 -> 19
```
Only the intermediate position following gap733580 changes, by +4. All other gaps, positions and endpoints remain actual; original parity and uncapped dyadic bucket labels agree and all positions remain units mod105. The row149 apex is2, versus actual 0. This witness overlaps the earlier depth157 CONE [733585,733742] only in its window, not its edited gaps or changed positions: those previous supports are at 733595–596 and 733597–598. The eight supports are therefore pairwise disjoint for either local read type. Any seven indexed local reads cannot distinguish all eight witnesses; one remains of depth≥149. The adaptive conclusion follows by using the true input's transcript. This lower bound and the better scan establish sharpness.

Exact witness verifier:
```python
from math import gcd
a=[17,1,6,3,11,7,2,13,3,9,8,3,1,14,6,1,9,18,5,1,2,10,18,21,5,6,3,7,77,3,4,6,5,10,18,5,7,30,12,21,9,3,9,3,2,3,7,8,3,7,18,5,3,7,2,10,3,3,9,2,6,9,10,11,4,14,1,8,3,9,6,3,4,11,12,30,3,10,5,1,5,1,3,11,3,18,3,19,2,3,3,19,24,5,6,16,14,1,17,6,7,2,1,12,27,2,1,2,13,8,4,5,1,9,23,3,4,6,12,2,6,9,13,5,15,22,3,2,1,2,18,9,7,5,21,9,3,12,3,1,5,7,15,2,18,7,2,6,3,4]
b=[17,1,6,3,11,7,2,13,3,9,8,3,1,14,6,1,9,18,5,1,2,10,20,19,5,6,3,7,77,3,4,6,5,10,18,5,7,30,12,21,9,3,9,3,2,3,7,8,3,7,18,5,3,7,2,10,3,3,9,2,6,9,10,11,4,14,1,8,3,9,6,3,4,11,12,30,3,10,5,1,5,1,3,11,3,18,3,19,2,3,3,19,24,5,6,16,14,1,17,6,7,2,1,12,27,2,1,2,13,8,4,5,1,9,23,3,4,6,12,2,6,9,13,5,15,22,3,2,1,2,18,9,7,5,21,9,3,12,3,1,5,7,15,2,18,7,2,6,3,4]
assert len(a)==len(b)==150 and sum(a)==sum(b)
for seq in (a,b):
 p=11113513
 for h,x in zip(seq,a):
  u=1
  while u<x:u*=2
  assert u//2<h<=u and (h-x)%2==0
  p+=2*h
  assert gcd(p,105)==1
 assert p==11115997
def apex(s):
 while len(s)>1:s=[abs(x-y) for x,y in zip(s,s[1:])]
 return s[0]
assert apex(a)==0 and apex(b)==2
```

## Full scanner (compile C++17 -O3, args 1048576 153)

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
  if(i==733596||i==733597||i==515906||i==597309||i==436610){f(x[i]);return;}int u=1;while(u<x[i])u*=2;
  for(int h=u/2+1;h<=u;++h)if((x[i]-h)%2==0)f(h);
 };
 vector<Mask> ok(N+1);ok[N]=unit;
 for(int i=N-1;i>=0;--i){
  opts(i,[&](int h){ok[i]|=sh(ok[i+1],-2*h);});
  if(i>=3)ok[i]&=unit; if(i==415066||i==966242){Mask bit=0;int want=(i==415066?2:1);for(int a=0;a<M;++a)if(a%3==want)bit|=one(a);ok[i]&=bit;}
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
  long sum=0, bad144=0, badkeys=0;for(auto &[s,mask]:A){sum+=pop(mask);if(s.size()>=145){bad144+=pop(mask);badkeys++;}} if(bad144)cout<<"BAD144PLUS "<<i<<" "<<badkeys<<" "<<bad144<<endl; if((i+1)%65536==0)cerr<<"progress "<<(i+1)<<" "<<sum<<endl;
  peak=max<long long>(peak,sum);total+=sum;maxkeys=max<long long>(maxkeys,A.size());
  if(i+1==N)cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<sum<<" "<<maxkeys<<" "<<trans<<" "<<bytes<<endl;
  if(A.size()>400000) {cerr<<"resource limit "<<i<<endl;return 3;}
 }
}
```

Archive comparisons: [one-swap hexad](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1674-from-kind-pasteur-2026-07-04-kps-2026-07-04-s5-two-lean-ad.md), [literal shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The fixed-budget optimum may need replacement, not merely append-only readings. This is a sharp finite query theorem, not an all-primes Gilbreath proof.
