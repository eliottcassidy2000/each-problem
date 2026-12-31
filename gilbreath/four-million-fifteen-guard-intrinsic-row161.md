# Fifteen extra global primes suffice for the four-million physical plateau

Extends [four-million three-guard trajectory](https://github.com/eliottcassidy2000/each-problem/commit/c948023323b4530b3631b44ea93a68a4a7a00ed1) and the [two-million ten-prime inclusion-minimal bank](https://github.com/eliottcassidy2000/each-problem/commit/0836e50446ae2a0cb155e9f25d2d2a33cf182d4d). On the complete 2^22=4194304 half-gap panel, in addition to the baseline mod105 palette, the following fifteen extra global primes attain the true intrinsic first binary row161:
```
11,13,17,23,29,31,47,53,83,97,131,157,401,463,827
```
The ordinary actual-prime scan gives last nonbinary at row160. The complete forward/backward exact displacement replay, no indexed reads or final endpoint pin, gives:
```
4194304 400 71378621 160 1094423 152103 37405449 152103 41736393
```
Thus all compatible tapes are binary at row161, and no truthful guard set can enforce the earlier global binary row because the actual tape itself remains nonbinary at 160. No claim of optimal or inclusion-minimal guard cardinality at this scale.

Here is the tail of the full-panel trajectory after the preceding 12-guard row170:
|Extra additions to ten|First universal binary row|Peak states|
|---|---:|---:|
|29,13|170|220205|
|29,13,53|162|220205|
|29,13,53,463|162|220205|
|29,13,53,463,83|161|152103|

The 13-guard bad depth161 at right index2220022 has exact balanced two-gap witness, endpoints 36271289..36274181, edits
[[2219890,9,15],[2219891,16,10]].
The only displaced prime-index value is [[2219890,36271871,36271883,[463,78341]]]. After adding463 the remaining depth161 at2886687 has a different three-gap balanced witness, endpoints 47970971..47973763, edits
[[2886670,8,6],[2886671,82,90],[2886672,15,9]].
Displaced sites and factor sets [[2886670,47973257,47973253,[83,179,3229]],[2886671,47973421,47973433,[3301,14533]]].
Both are rejected by the later guards; both have true apex0 and alternative apex2, with exact endpoint agreement and previous guards satisfied. The last guard83 closes the full panel, not just these two examples. The actual four-million binary plateau now admits a finite global-arithmetic certificate, but the infinite prime wall remains open.

```python
from math import gcd,isqrt,prod
M=75000000
s=bytearray(b'\1')*(M+1);s[:2]=b'\0\0'
for p in range(2,isqrt(M)+1):
 if s[p]:s[p*p::p]=b'\0'*((M-p*p)//p+1)
P=[p for p in range(3,M+1,2) if s[p]][:4194305]
assert P[-1]==71378621
X=[(v-u)//2 for u,v in zip(P,P[1:])]
def apex(y):
 while len(y)>1:y=[abs(a-b) for a,b in zip(y,y[1:])]
 return y[0]
for L,R,edits,G,start,end in [
(2219861,2220022,[[2219890,9,15],[2219891,16,10]],[3,5,7,11,13,17,23,29,31,47,53,97,131,157,401,827],36271289,36274181),
(2886526,2886687,[[2886670,8,6],[2886671,82,90],[2886672,15,9]],[3,5,7,11,13,17,23,29,31,47,53,97,131,157,401,827,463],47970971,47973763)]:
 assert (P[L],P[R+1])==(start,end)
 Y=X[L:R+1]
 for i,o,h in edits:
  assert Y[i-L]==o and (o-h)%2==0 and (o-1).bit_length()==(h-1).bit_length()
  Y[i-L]=h
 p=start
 for h in Y:
  p+=2*h;assert gcd(p,prod(G))==1
 assert p==end
 assert (apex(X[L:R+1]),apex(Y))==(0,2)
print('both depth161 witnesses exact')

```
Full scanner, identical state invariant to earlier proofs:
```cpp
#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 int N=atoi(argv[1]);vector<bool>b(22*N+50000);vector<int>x,P={3};int prev=3;
 for(int p=3;p<int(b.size())&&int(x.size())<N;p+=2)if(!b[p]){
 if(p>3){x.push_back((p-prev)/2);P.push_back(p);}prev=p;
 if(1LL*p*p<b.size())for(int j=p*p;j<int(b.size());j+=2*p)b[j]=true;}
 assert((int)x.size()==N);
 vector<int>G={3,5,7,11,13,17,23,29,31,47,53,83,97,157,131,401,463,827}; 
 if(argc>3){int omit=atoi(argv[3]);G.erase(remove(G.begin(),G.end(),omit),G.end());} auto ok=[&](int p){for(int g:G)if(p%g==0&&p!=g)return false;return p>0;};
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
