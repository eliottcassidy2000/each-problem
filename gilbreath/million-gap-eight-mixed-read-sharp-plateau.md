# Eight mixed reads have the same sharp row-150 threshold as seven

The previous [seven-read certificate and eight-support packing](https://github.com/eliottcassidy2000/each-problem/commit/4dcf30e084b23d3b8c1cce55950a3cfdd2a23b92) proves the optimum row 150 in the fixed million-half-gap relaxation: actual parity, dyadic bucket, all displaced odd-prime positions mod105 units, with fixed actual prefix start. A read is one exact gap or one indexed position residue (even full position). This note adds a ninth support-disjoint witness, proving the sharp threshold remains 150 with eight such reads.

## Full scan

Append the exact gap read at index 733580 (=18) to the prior seven (two position bits at after 415065 and 966241; exact gaps 436610, 515906, 597309, 733596, 733597). The full million scan with cap150 reports:
```
1048576 150 16290089 149 983054 297112 84276756 6 296316 102509003 4329497842
```
Maximum nonbinary depth is 149, now at right index 983054. An actual ninth isolated support-disjoint failure lives on indices 982905..983054, endpoint primes 15202387 and 15204887. Changes:
[[983013,77,81],[983014,19,17],[983017,8,6],[983042,36,44],[983044,12,10],[983046,25,19]]
The only changed cumulative positions after these indices are:
[[983013,15204131,15204139],[983014,15204169,15204173],[983015,15204187,15204191],[983016,15204193,15204197],[983042,15204661,15204677],[983043,15204667,15204683],[983044,15204691,15204703],[983045,15204701,15204713]]
The two clusters of edits each balance exactly. Actual apex 0, alternative apex 2 (depth 149).
The new gap/position supports lie beyond 982905 and hence are disjoint from all eight supports of the previous proof (last previously considered index <=966391). Consequently every set of eight mixed reads leaves at least one of nine bad witnesses indistinguishable from the actual tape. This lower bound applies even to adaptive reads on the actual response branch. The previous seven-read upper bound already suffices at row150; the eight-read replay independently verifies that adding this read does not lower the threshold.

This is a finite-prefix relaxed-model statement. The displaced positions include composites; the actual prime sequence remains unique and the result is not a proof or counterexample to the original Gilbreath conjecture.

## Independent literal witness replay
```python
from math import gcd
N=1048576; M=17000000
s=bytearray(b'\1')*(M+1);s[:2]=b'\0\0'
for p in range(2,int(M**.5)+1):
 if s[p]:s[p*p::p]=b'\0'*((M-p*p)//p+1)
P=[p for p in range(3,M+1,2) if s[p]][:N+1]
assert len(P)==N+1
X=[(b-a)//2 for a,b in zip(P,P[1:])]
edits=[[983013,77,81],[983014,19,17],[983017,8,6],[983042,36,44],[983044,12,10],[983046,25,19]]
L,R=982905,983054
Y=X[L:R+1]
for i,a,b in edits:
 assert Y[i-L]==a and (a-b)%2==0 and (a-1).bit_length()==(b-1).bit_length()
 Y[i-L]=b
p=P[L]; changed=[]
for i,h in enumerate(Y,L):
 p+=2*h;assert gcd(p,105)==1
 if p!=P[i+1]:changed.append((i,P[i+1],p))
assert p==P[R+1]
def apex(y):
 while len(y)>1:y=[abs(a-b) for a,b in zip(y,y[1:])]
 return y[0]
assert (apex(X[L:R+1]),apex(Y))==(0,2)
print(P[L],p,changed)

```

## Full scanner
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
  if(i==733596||i==733597||i==515906||i==597309||i==436610||i==733580){f(x[i]);return;}int u=1;while(u<x[i])u*=2;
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

The compressed frontier retains every suffix diagonal up to its last nonbinary value, exact parity beyond that, and the current cumulative residue. Every transition enforces the actual bucket/parity, possible mod105 suffix paths and indexed reads. If a value exceeds 1 at cap150, the scanner stops with FAIL rather than extrapolate. For the correctness of binary closure and the packed-support lower bound see the previous proof. Peer [complete protected cone](https://github.com/eliottcassidy2000/each-problem/commit/d1e8e387dc0d4f7dd9f644395f2c263e2b36856e) excludes an adjacent ninth witness in the earlier cone; the new support lies far away. Novelty: exact 8-read plateau, new 6-edit disjoint failure, full scanner with 8th exact read.
