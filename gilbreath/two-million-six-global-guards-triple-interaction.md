# Six million-panel global guards do not transfer to two million

Peer Weil's excellent global six-prime bank (11,13,23,29,41,193), in addition to the baseline mod105 palette, reaches intrinsic row146 on the first 2^20 half-gaps. Ramanujan subsequently independently scanned 2^21 gaps and found row201. Our independent exact-offset compiler reproduces that result:
```
2097152 400 34136077 200 1320051 32101 26413753 32101 30078952
```
The last nonbinary depth is 200 at index1320051, matching Ramanujan exactly. The physical tape becomes binary at row161 (Ramanujan's exact scan). The six global guards therefore do not transfer unchanged. The forward exact displacement bank has at most 24 offsets per position, then prunes backwards, with no global product wheel or final-position pin. The forward-only bank is insufficient for this proof (dead partial histories can live beyond cap200); backward exact viability discards them.

**New three-cluster obstruction.** Extract a depth200 witness by literal DP on interval 1319851..1320051 with actual endpoints 20829839 and 20833441. Six changes:
[[1319936,18,22],[1319937,15,11],[1319944,12,14],[1319946,14,12],[1319954,16,12],[1319955,21,25]]
Changed cumulative positions and factors:
[[1319936,20831219,20831227,[131,159017]],[1319944,20831557,20831561,[61,341501]],[1319945,20831593,20831597,[31,53,409]],[1319954,20831761,20831753,[109,383,499]]]
The three successive balanced clusters have exact independent apex read table by subset mask:
0,0,0,0,0,0,0,2.
Thus every proper subset returns actual apex zero; all three simultaneously survive to depth200. The six extra global guard primes and mod105 all accept every displaced position. An additional guard among the listed prime divisors is required to reject this specific word; no claim that one extra prime suffices for the full panel.

This precisely extends the peer's two-cluster depth149 obstruction. Read it as a triple interaction in a finite relaxed model, not as a counterexample involving true consecutive primes. The actual displaced positions are composite.

## Independent exact witness replay
```python
from math import gcd,isqrt
N=2097152;M=35000000
s=bytearray(b'\1')*(M+1);s[:2]=b'\0\0'
for p in range(2,isqrt(M)+1):
 if s[p]:s[p*p::p]=b'\0'*((M-p*p)//p+1)
P=[p for p in range(3,M+1,2) if s[p]][:N+1]
X=[(b-a)//2 for a,b in zip(P,P[1:])]
edits=[[1319936,18,22],[1319937,15,11],[1319944,12,14],[1319946,14,12],[1319954,16,12],[1319955,21,25]]
L,R=1319851,1320051
assert (P[L],P[R+1])==(20829839,20833441)
B=3*5*7*11*13*23*29*41*193
def apex(y):
 while len(y)>1:y=[abs(a-b) for a,b in zip(y,y[1:])]
 return y[0]
out=[]
for mask in range(8):
 Y=X[L:R+1]
 for j,(i,a,b) in enumerate(edits):
  if mask>> (j//2)&1:
   assert Y[i-L]==a and (a-b)%2==0 and (a-1).bit_length()==(b-1).bit_length()
   Y[i-L]=b
 p=P[L]
 for h in Y:
  p+=2*h;assert gcd(p,B)==1
 assert p==P[R+1]
 out.append(apex(Y))
assert out==[0,0,0,0,0,0,0,2]
print(out)

```
## Whole panel scanner
```cpp
#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 int N=atoi(argv[1]);vector<bool>b(22*N+50000);vector<int>x,P={3};int prev=3;
 for(int p=3;p<int(b.size())&&int(x.size())<N;p+=2)if(!b[p]){
 if(p>3){x.push_back((p-prev)/2);P.push_back(p);}prev=p;
 if(1LL*p*p<b.size())for(int j=p*p;j<int(b.size());j+=2*p)b[j]=true;}
 assert((int)x.size()==N);
 vector<int>G={3,5,7,11,13,23,29,41,193}; 
 auto ok=[&](int p){for(int g:G)if(p%g==0&&p!=g)return false;return p>0;};
 vector<vector<int>> bank(N+1);bank[0]={0};
 for(int i=0;i<N;i++){int top=1;while(top<x[i])top*=2;auto &next=bank[i+1];
 for(int h=top/2+1;h<=top;++h)if((h-x[i])%2==0)for(int d:bank[i]){int e=d+(h-x[i])/2;if(ok(P[i+1]+4*e))next.push_back(e);}
 sort(next.begin(),next.end());next.erase(unique(next.begin(),next.end()),next.end());assert(!next.empty()&&next.size()<=64);}
 for(int i=N-1;i>=0;--i){int top=1;while(top<x[i])top*=2;auto &now=bank[i];auto &next=bank[i+1];vector<int>keep;
 for(int d:now){for(int h=top/2+1;h<=top;++h)if((h-x[i])%2==0){int e=d+(h-x[i])/2;if(binary_search(next.begin(),next.end(),e)){keep.push_back(d);break;}}} now.swap(keep);assert(!now.empty());}
 cerr<<"forward/backward exact offsets ready"<<endl;
 vector<int>pos={0},next;uint64_t mask=1;
 unordered_map<string,uint64_t>A,B;A[""]=1;unsigned char parity[4096]={},pnew[4096],buf[4096];
 int R=atoi(argv[2]),last=-1,at=-1;long long peak=0,total=0,trans=0,maxkeys=0;
 for(int i=0;i<N;i++){
  int top=1;while(top<x[i])top*=2;vector<int>hs;pos=bank[i];next=bank[i+1];for(int h=top/2+1;h<=top;++h)if((h-x[i])%2==0)hs.push_back(h);
  vector<vector<uint64_t>>maps;
  for(int h:hs){vector<uint64_t> m;for(int d:pos){int e=d+(h-x[i])/2; auto k=lower_bound(next.begin(),next.end(),e);
    m.push_back(k!=next.end()&&*k==e&&ok(P[i+1]+4*e)?(1ULL<<(k-next.begin())):0);
  }maps.push_back(move(m));}
  int len=min(i,R);pnew[0]=x[i]&1;for(int j=0;j<len;++j)pnew[j+1]=parity[j]^pnew[j];B.clear();
  for(auto &[s,bits]:A)for(int u=0;u<(int)hs.size();u++){
    uint64_t b=bits,nb=0;while(b){int k=__builtin_ctzll(b);b&=b-1;nb|=maps[u][k];}
    if(!nb)continue;int h=hs[u],high=h>1?0:-1,prevlen=s.size();buf[0]=h;
    for(int j=0;j<len;++j){if(h<=1&&j>=prevlen){h=pnew[len];break;}
      h=abs(h-(j<prevlen?(unsigned char)s[j]:parity[j]));buf[j+1]=h;if(h>1)high=j+1;}
    if(h>1){cout<<"FAIL "<<i<<" "<<len<<" "<<h<<endl;return 2;}
    if(high>last){last=high;at=i;cout<<"RECORD "<<at<<" "<<last<<endl;}
    B[string((char*)buf,high+1)]|=nb;++trans;
  }
  assert(!B.empty());swap(A,B);swap(pos,next);copy(pnew,pnew+min(i+1,R),parity);
  long sum=0;for(auto &[s,bits]:A)sum+=__builtin_popcountll(bits);
  peak=max<long long>(peak,sum);total+=sum;maxkeys=max<long long>(maxkeys,A.size());
  if((i+1)%262144==0)cerr<<i+1<<" "<<sum<<" "<<maxkeys<<" "<<pos.size()<<endl;
  if(A.size()>2000000){cerr<<"resource limit "<<i<<endl;return 3;}
 }
 cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<maxkeys<<" "<<trans<<endl;
}
```
