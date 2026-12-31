# Nine mixed reads reach the actual binary threshold, row 146

In the fixed 1,048,576-half-gap relaxation (true starting prime 3, actual gap parity and dyadic bucket, mod105 units for subsequent cumulative positions), previous [seven-read certificate](https://github.com/eliottcassidy2000/each-problem/commit/4dcf30e084b23d3b8c1cce55950a3cfdd2a23b92) and [eight-read plateau](https://github.com/eliottcassidy2000/each-problem/commit/9c1deee801e97db21ca412f59032d836eaf1be7e) give exact row150 with seven or eight reads. Add the ninth exact half-gap at index 983013 (=77), retaining all eight previous reads. The full scan through cap150 reports:

```
1048576 150 16290089 145 733720 297112 84259782 6 296316 102489933 4327686120
```

Thus every compatible tape is binary in row146. Crucially, this is the **actual tape's own first globally binary row**: the real interval indices 733575..733720 has endpoint primes 11113741 and 11116219, and its exact depth145 apex is 2. Its apex was independently checked by ordinary difference triangles. Since all allowed observations agree on the actual tape, no number of truthful gap or position reads can force binary closure at row145 (or earlier, since absolute difference preserves binary rows). Nine is therefore the least number of mixed reads attaining the intrinsic threshold row146, and further reads cannot improve it. This is stronger than obtaining another upper bound for an artificial palette.

Independent witness replay:
```python
from math import isqrt
M=17000000
s=bytearray(b'\1')*(M+1);s[:2]=b'\0\0'
for p in range(2,isqrt(M)+1):
 if s[p]:s[p*p::p]=b'\0'*((M-p*p)//p+1)
P=[p for p in range(3,M+1,2) if s[p]]
assert (P[733575],P[733721])==(11113741,11116219)
x=[(P[i+1]-P[i])//2 for i in range(733575,733721)]
while len(x)>1:x=[abs(a-b) for a,b in zip(x,x[1:])]
assert x==[2]
```

The full scanner below preserves all possible parity-completed diagonals and reachable residue classes, truncating only after the last nonbinary coordinate. As in the preceding proofs, once every entry on row146 is binary, the subsequent rows remain binary. The actual finite tape is always an admissible path. No infinite prime-gap wall assertion follows; it is exact finite data certification for one panel.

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
  if(i==733596||i==733597||i==515906||i==597309||i==436610||i==733580||i==983013){f(x[i]);return;}int u=1;while(u<x[i])u*=2;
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
  long sum=0, bad142=0, badkeys=0;for(auto &[s,mask]:A){sum+=pop(mask);if(s.size()>=143){bad142+=pop(mask);badkeys++;}} if(bad142)cout<<"BAD142PLUS "<<i<<" "<<badkeys<<" "<<bad142<<endl; if((i+1)%65536==0)cerr<<"progress "<<(i+1)<<" "<<sum<<endl;
  peak=max<long long>(peak,sum);total+=sum;maxkeys=max<long long>(maxkeys,A.size());
  if(i+1==N)cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<sum<<" "<<maxkeys<<" "<<trans<<" "<<bytes<<endl;
  if(A.size()>400000) {cerr<<"resource limit "<<i<<endl;return 3;}
 }
}
```
