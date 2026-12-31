# Two optimal local reads on the million-gap Gilbreath panel: row 162

**Sharp finite theorem.** On the uncapped dyadic-bucket, parity, mod105-unit million-half-gap panel beginning at prime 3, two indexed local reads suffice for common binary row 162, and no choice of two indexed local half-gap or physical-position readings (even full exact integers, including adaptive choices along the true tape) can force any earlier common binary row. This is a result about this finite coarse panel, not the all-primes conjecture or arbitrary global bit functions.

Use the actual residue mod3 of the physical positions immediately after zero-based half-gaps 415065 (2) and 436605 (1). The complete exact forward/backward wheel-and-wall scan below returned:

```
1048576 162 16290089 161 966391 297112 85505022 6 296316 103946479 4475257362
```

The third integer is the final actual prime, 161 the deepest nonbinary row, and 966391 its first endpoint. Every row162 leading-wall check passes. The scanner branches over every bucket/parity value, tracks residues in a 105-bit bitset and merges only identical complete nonbinary frontiers; the omitted binary tail is determined by the common input parity tape. Backward feasibility intersects the actual wheel unit set and the two read constraints, retaining exactly the residue sequences admitting a completion. No cap on half-gap values beyond the prescribed dyadic bucket was imposed. This is the same invariant as the [one-read proof](https://github.com/eliottcassidy2000/each-problem/commit/1e48f7d4ec3113d2fcba6fabbd6c1bda91dfe8de).

## Matching lower bound

The earlier two disjoint balanced witnesses occupy [414984,415155] and [436511,436674] and have nonbinary apex 2 at rows 171 and 163, respectively. Their exact changes and verifiers are in the linked one-read proof (the first witness is linked there). A third witness has inclusive half-gap window [966230,966391], exact actual endpoints 14925809 and 14928619, and these eleven changes:

```
966236 23 21
966237 66 92
966239 10 12
966240 15 9
966241 15 9
966242 14 10
966243 10 12
966244 32 18
966246 10 12
966281 9 15
966283 48 42
```

The signed gap sum is zero; all changed values obey the original bucket and parity; each intermediate position is a unit mod105. The actual apex at row161 is 0, the altered apex is 2. Each witness differs from the true entire tape only on its own disjoint half-gap window and strictly interior positions. Each indexed reading can therefore distinguish the true tape from at most one of the three witnesses. Even adaptive reads along the true transcript meet this bound: an untouched witness follows the same path of the decision tree. At least one witness remains, of depth at least161. This rules out any earlier common binary row with two reads. Together with the scan this proves sharp optimality.

Independent exact third-witness verifier:

```python
from math import gcd
L,R=966230,966391
a=[6,4,5,6,6,4,23,66,6,10,15,15,14,10,32,12,10,8,4,20,1,2,15,7,5,10,6,5,22,6,9,8,3,4,3,9,6,9,11,9,6,7,12,8,3,3,7,2,1,2,4,9,6,48,12,9,5,4,3,8,1,3,30,3,32,1,9,5,10,12,3,2,1,8,30,12,12,1,2,9,3,15,1,29,1,5,9,16,9,8,7,6,2,13,35,6,19,5,6,6,19,3,15,2,4,14,6,16,3,6,2,7,6,24,3,12,5,1,6,5,4,9,5,3,3,15,7,17,6,1,3,6,12,2,1,6,6,5,3,4,8,9,4,11,1,2,1,11,4,2,12,3,4,8,12,1,5,7,2,1,23,25]
b=[6,4,5,6,6,4,21,92,6,12,9,9,10,12,18,12,12,8,4,20,1,2,15,7,5,10,6,5,22,6,9,8,3,4,3,9,6,9,11,9,6,7,12,8,3,3,7,2,1,2,4,15,6,42,12,9,5,4,3,8,1,3,30,3,32,1,9,5,10,12,3,2,1,8,30,12,12,1,2,9,3,15,1,29,1,5,9,16,9,8,7,6,2,13,35,6,19,5,6,6,19,3,15,2,4,14,6,16,3,6,2,7,6,24,3,12,5,1,6,5,4,9,5,3,3,15,7,17,6,1,3,6,12,2,1,6,6,5,3,4,8,9,4,11,1,2,1,11,4,2,12,3,4,8,12,1,5,7,2,1,23,25]
assert len(a)==len(b)==R-L+1
assert sum(a)==sum(b)
for seq in (a,b):
 p=14925809
 for h,x in zip(seq,a):
  u=1
  while u<x:u*=2
  assert u//2<h<=u and (h-x)%2==0
  p+=2*h
  assert gcd(p,105)==1
 assert p==14928619
def apex(seq):
 while len(seq)>1:seq=[abs(x-y) for x,y in zip(seq,seq[1:])]
 return seq[0]
assert apex(a)==0 and apex(b)==2
```

## Full exact replay

Compile with C++17 -O3 and run with arguments 1048576 162. The last line gives the complete summary. The BAD158PLUS lines are diagnostic only.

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
  if(i>=3)ok[i]&=unit; if(i==415066||i==436606){Mask bit=0;int want=(i==415066?2:1);for(int a=0;a<M;++a)if(a%3==want)bit|=one(a);ok[i]&=bit;}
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
  long sum=0, bad158=0, badkeys=0;for(auto &[s,mask]:A){sum+=pop(mask);if(s.size()>=159){bad158+=pop(mask);badkeys++;}} if(bad158)cout<<"BAD158PLUS "<<i<<" "<<badkeys<<" "<<bad158<<endl; if((i+1)%65536==0)cerr<<"progress "<<(i+1)<<" "<<sum<<endl;
  peak=max<long long>(peak,sum);total+=sum;maxkeys=max<long long>(maxkeys,A.size());
  if(i+1==N)cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<sum<<" "<<maxkeys<<" "<<trans<<" "<<bytes<<endl;
  if(A.size()>400000) {cerr<<"resource limit "<<i<<endl;return 3;}
 }
}
```

Archive lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [marked modular occupancy](https://github.com/eliottcassidy2000/math/commit/ea81c64e80d9e9a5d7d9a0952f03bb1b27da5b0e). The disjoint-support argument is an exact physical hitting-set lower bound, not a counting estimate.
