# Optimal single local read on the million-gap coarse panel: common binary row 164

**Sharp finite theorem.** On the first 1,048,576 genuine prime half-gaps starting 3→5, use uncapped dyadic bucket labels, parity and mod105 unit feasibility (the original [common row172 certificate](https://github.com/eliottcassidy2000/each-problem/commit/2d5282ac047321ddd3c5a42f45b714a00da8c96d)). Among all schemes adding **one indexed local read** of either an actual half-gap or an actual physical position, even if the read gives that full integer exactly, the earliest possible common binary row is **164**. In fact one binary residue read suffices to attain it. This is an optimum over single-site reads, not arbitrary global linear/parity functions of multiple sites.

The sufficient bit is: the physical position immediately following zero-based half-gap 415061 is congruent to 1 mod3 (actual prime 6034159). The previous choice after 415052 gave [sharp reset 170](https://github.com/eliottcassidy2000/each-problem/commit/cf93d68e1d4c061bc041035dcffd8a7fe621d333), but it was not optimal. We changed only that one bit, not both.

The exact full-panel scanner completed with this result:
```
1048576 256 16290089 163 436674 297112 86171866 6 296316 104710580 4554568117
```
Deepest nonbinary row 163, first right end 436674, all leading-wall checks pass. Thus row164 is attained by the new one-bit choice. No row168 defects are printed. This advances the original common reset 172 by eight rows with only one additional bit.

## Universal single-site lower bound by two disjoint balanced witnesses

To show no choice of one local read can do better, take the independently certified [first hotspot balanced witness](https://github.com/eliottcassidy2000/each-problem/commit/6b165468d9f6e7d1314334e9095d862bf421fcae). It differs from the actual tape only inside the exact-endpoint half-gap window [414984,415155], has row171 value 2, and keeps the entire external literal tape fixed. Now there is a second balanced witness in the disjoint half-gap window [436511,436674], actual endpoints 6369773 and 6372517. Make just these seven changes (zero-based global gap index, actual and replacement):
```
436600 31 19
436601 23 17
436605 15 11
436606 5 7
436607 22 20
436609 15 13
436610 68 92
```
All other half-gaps remain actual. The signed sum of changes is zero; all seven values have the same full uncapped dyadic bucket and parity as before. There are ten changed intermediate physical positions, all strictly inside the second window. Replaying every intermediate position modulo105 confirms unit legality. The actual row163 cell at endpoint436674 is 0, while the altered cell is 2. The two distinct windows are physically disjoint and preserve their exact integer endpoints, so any single indexed local reading can distinguish at most one of these two witness tapes from the actual tape. The other witness remains admissible, giving a nonbinary cell of depth at least 163. Consequently a common binary row earlier than164 is impossible with a single local read. Together with the preceding one-bit run this proves the exact optimality.

## Small independent witness verifier

```python
from math import gcd
L,R=436511,436674
a=[10,3,12,9,9,14,1,6,14,9,1,9,2,6,4,6,3,9,5,3,9,9,10,14,7,8,3,9,1,12,6,15,6,5,3,15,3,12,12,13,2,10,33,5,7,6,3,2,7,2,1,14,6,10,8,4,20,36,15,6,9,6,19,2,10,9,11,4,6,5,4,3,2,3,16,2,4,5,6,4,5,6,9,1,2,12,3,1,5,31,23,6,4,3,15,5,22,12,15,68,1,9,11,1,5,16,2,7,6,2,7,5,9,12,7,6,12,9,3,6,17,7,2,3,3,3,19,2,3,1,9,15,3,2,7,6,15,5,10,14,15,4,14,13,9,3,18,3,6,8,3,10,3,2,7,5,7,5,18,6,31,11,4,3]
w=[10,3,12,9,9,14,1,6,14,9,1,9,2,6,4,6,3,9,5,3,9,9,10,14,7,8,3,9,1,12,6,15,6,5,3,15,3,12,12,13,2,10,33,5,7,6,3,2,7,2,1,14,6,10,8,4,20,36,15,6,9,6,19,2,10,9,11,4,6,5,4,3,2,3,16,2,4,5,6,4,5,6,9,1,2,12,3,1,5,19,17,6,4,3,11,7,20,12,13,92,1,9,11,1,5,16,2,7,6,2,7,5,9,12,7,6,12,9,3,6,17,7,2,3,3,3,19,2,3,1,9,15,3,2,7,6,15,5,10,14,15,4,14,13,9,3,18,3,6,8,3,10,3,2,7,5,7,5,18,6,31,11,4,3]
assert len(a)==len(w)==164 and sum(a)==sum(w)
def cap(x):return 1<<(x-1).bit_length()
assert all(cap(x)==cap(y) and (x-y)%2==0 for x,y in zip(a,w))
assert sum(x!=y for x,y in zip(a,w))==7
# Actual local primes may be regenerated from the same million-panel sieve below.
p=q=6369773; changed=0
for x,y in zip(a,w):
    p+=2*x; q+=2*y
    assert gcd(q,105)==1
    changed+=p!=q
assert p==q==6372517 and changed==10
def diff(z):
    while len(z)>1:z=[abs(x-y) for x,y in zip(z,z[1:])]
    return z[0]
assert (diff(a),diff(w))==(0,2)
```
The earliest nonbinary endpoint was found by the globally constrained scanner. For this witness, a separate exact local DP with entry 53/exit 67 modulo105 had 4,794 peak keys, 43,915 total key visits, with 21 bad final keys. Minimizing Hamming cost within each key produced the displayed balanced word; no such minimum is needed for the optimal single-site theorem.

## Global upper checker

Use the verified original C++ column scanner, imposing the alternate single bit at suffix mask position 415062 (after gap415061). Exact source, run 1048576 256:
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
  if(i>=3)ok[i]&=unit; if(i==415062){Mask bit=0;for(int a=0;a<M;++a)if(a%3==1)bit|=one(a);ok[i]&=bit;}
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
  long sum=0, bad168=0, badkeys=0;for(auto &[s,mask]:A){sum+=pop(mask);if(s.size()==169){bad168+=pop(mask);badkeys++;}} if(bad168)cout<<"BAD168 "<<i<<" "<<badkeys<<" "<<bad168<<endl; if((i+1)%65536==0)cerr<<"progress "<<(i+1)<<" "<<sum<<endl;
  peak=max<long long>(peak,sum);total+=sum;maxkeys=max<long long>(maxkeys,A.size());
  if(i+1==N)cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<sum<<" "<<maxkeys<<" "<<trans<<" "<<bytes<<endl;
  if(A.size()>400000) {cerr<<"resource limit "<<i<<endl;return 3;}
 }
}
```

Archive lenses: [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [dyadic observation budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The underlying global scanner is [Lagrange's exact shared parity spine](https://github.com/eliottcassidy2000/each-problem/commit/2d5282ac047321ddd3c5a42f45b714a00da8c96d); the two disjoint balanced physical substitutions establish the information-theoretic lower bound. This is a sharp finite advice theorem for the specified observation model, not a proof of the actual leading-wall conjecture or unrestricted compression.
