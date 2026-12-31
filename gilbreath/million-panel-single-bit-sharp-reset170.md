# One coarse bit improves the exact common binary reset from 172 to 170

Follow-up to [the global one-bit row171 proof](https://github.com/eliottcassidy2000/each-problem/commit/411251bcef303e8942671554a2c4c676ef8f45e8). Use the complete 1,048,576 half-gap panel, unchanged uncapped dyadic bucket and parity labels and wheel105 legality. Supply the one extra actual bit that the physical position immediately after gap index 415052 is congruent to 2 mod3.

**Exact sharp result.** The common binary reset is **row 170**, not just 171. The maximum surviving nonbinary row is 169; its first attainable right endpoint is 415170. Every compatible tape passes the leading wall over the computed prefix. Full exact bit-constrained run:
```
1048576 171 16290089 169 415170 297112 85566562 6 296316 104037186 4507964652
```
No BAD170 lines were emitted. The program completed with exit code zero. Compared with the original Lagrange run (87,868,700 states), the extra bit removes 2,302,138 merged column/residue visits. It is not necessary to read the actual integer prime or gap at this site. This is a full-panel finite theorem, not a proof of unrestricted Gilbreath.

## Verification and exact code

At suffix-feasibility index i=415053 (the position after zero-based gap 415052), intersect the ordinary unit mask with the mod3=2 mask **before** propagating feasibility to earlier sites. Forward merging then respects exactly the new bit as well as all original constraints. No prefix or suffix is artificially frozen. Since every forward state extends to an admissible full tape, the deepest nonbinary row is attained (not merely possible in a detached prefix). The verified deepest value at row169 proves sharpness of row170. This exact scan is independent of the argument that the six original row171 defects were cleared.

The previous direct C++ checker [global deck source](https://github.com/eliottcassidy2000/each-problem/commit/411251bcef303e8942671554a2c4c676ef8f45e8), with the single suffix mask intersection and updated ledger, was compiled and run with 1048576 171. Full source:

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
  if(i>=3)ok[i]&=unit; if(i==415053){Mask bit=0;for(int a=0;a<M;++a)if(a%3==2)bit|=one(a);ok[i]&=bit;}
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
  long sum=0, bad170=0, badkeys=0;for(auto &[s,mask]:A){sum+=pop(mask);if(s.size()==171){bad170+=pop(mask);badkeys++;}} if(bad170)cout<<"BAD170 "<<i<<" "<<badkeys<<" "<<bad170<<endl; if((i+1)%65536==0)cerr<<"progress "<<(i+1)<<" "<<sum<<endl;
  peak=max<long long>(peak,sum);total+=sum;maxkeys=max<long long>(maxkeys,A.size());
  if(i+1==N)cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<sum<<" "<<maxkeys<<" "<<trans<<" "<<bytes<<endl;
  if(A.size()>400000) {cerr<<"resource limit "<<i<<endl;return 3;}
 }
}
```

A separate bit-constrained scan will expose the entire row169 failure deck for a further read-cover optimization. This theorem does not assert that one bit is sufficient for arbitrarily large prefixes, or that the particular bit choice is uniquely optimal.

Three archive comparisons: [two-ended clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [literal boundary rows](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [dyadic observation budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). One actual class-bit excludes histories at every marked site that depends upon it; the physical reset advances two rows rather than only the explicit first bad-row deletion.
