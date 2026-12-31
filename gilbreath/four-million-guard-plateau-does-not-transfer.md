# Four-million actual plateau is not inherited by the ten-prime bank

The complete [two-million ten-prime inclusion-minimal bank](https://github.com/eliottcassidy2000/each-problem/commit/0836e50446ae2a0cb155e9f25d2d2a33cf182d4d) is 11,17,23,31,47,97,131,157,401,827 in addition to 3,5,7. The actual 2^22 physical panel still has first globally binary row161. Independent ordinary difference replay:
```
158 4 1319789
159 4 1319788
160 2 1094263
161 1 4
71378621
```
Here columns are depth, maximum, first maximum index; final value is the last true prime.

But the same arithmetic guard bank does **not** transfer. The full exact offset+diagonal scans, with no indexed reads or final endpoint pin, give:
|Extra bank relative to ten|Last bad depth|Right index|First guaranteed binary row|Peak frontier states|
|---|---:|---:|---:|---:|
|none|180|2850184|181|483927|
|29|177|2858119|178|468201|
|29,13|169|2797236|170|220205|

Total visited states / transitions respectively 101489229/117717287, 78069113/89677956, 45706074/51428802. The original physical plateau does not mean the finite guard bank also plateaus.

## Literal new witnesses with independently verified exact endpoints

10-guard depth180, indices 2850004..2850184, endpoints 47323867..47327129:
[[2850165,28,22],[2850172,110,116]]
Changed positions and complete factors:
[[2850165,47326633,47326621,[223,212227]],[2850166,47326639,47326627,[271,174637]],[2850167,47326649,47326637,[29,479,3407]],[2850168,47326651,47326639,[47326639]],[2850169,47326661,47326649,[47326649]],[2850170,47326679,47326667,[61,211,3677]],[2850171,47326693,47326681,[101,468581]]]
A two-gap separated balance changes seven cumulative positions. Two displaced positions are actual prime numbers (different indices), distinguishing this from replacing each physical prime by a composite.

11-guard depth177, indices 2857942..2858119, endpoints 47465029..47468413:
[[2857957,14,12],[2857958,88,98],[2857959,14,12],[2857960,15,9],[2857965,10,12],[2857966,20,18],[2857968,15,11],[2857969,5,7],[2857970,9,11]]
Changed positions and complete factors:
[[2857957,47465267,47465263,[53,895571]],[2857958,47465443,47465459,[83,571873]],[2857959,47465471,47465483,[13,3651191]],[2857965,47465563,47465567,[4051,11717]],[2857968,47465641,47465633,[2011,23603]],[2857969,47465651,47465647,[1459,32533]]]

12-guard depth169, indices 2797067..2797236, endpoints 46389479..46392559:
[[2797203,9,15],[2797204,15,9],[2797217,16,10],[2797219,81,87]]
Changed positions and complete factors:
[[2797203,46391911,46391923,[2087,22229]],[2797217,46392109,46392097,[107,433571]],[2797218,46392131,46392119,[53,875323]]]

All three alternative words preserve per-gap parity, original dyadic bucket, both exact endpoint primes, and every corresponding global guard. Each true apex is 0 and alternative apex 2. None is the actual consecutive prime sequence. The next experiment adds 53 to hit the 12-guard witness; no guarantee it closes all others.

## Direct replay for all three witnesses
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
(2850004,2850184,[[2850165,28,22],[2850172,110,116]],[3,5,7,11,17,23,31,47,97,131,157,401,827],47323867,47327129),
(2857942,2858119,[[2857957,14,12],[2857958,88,98],[2857959,14,12],[2857960,15,9],[2857965,10,12],[2857966,20,18],[2857968,15,11],[2857969,5,7],[2857970,9,11]],[3,5,7,11,17,23,31,47,97,131,157,401,827,29],47465029,47468413),
(2797067,2797236,[[2797203,9,15],[2797204,15,9],[2797217,16,10],[2797219,81,87]],[3,5,7,11,13,17,23,29,31,47,97,131,157,401,827],46389479,46392559)]:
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
print('all three witnesses exact')

```
## Full offset scanner with 12 extra primes
```cpp
#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 int N=atoi(argv[1]);vector<bool>b(22*N+50000);vector<int>x,P={3};int prev=3;
 for(int p=3;p<int(b.size())&&int(x.size())<N;p+=2)if(!b[p]){
 if(p>3){x.push_back((p-prev)/2);P.push_back(p);}prev=p;
 if(1LL*p*p<b.size())for(int j=p*p;j<int(b.size());j+=2*p)b[j]=true;}
 assert((int)x.size()==N);
 vector<int>G={3,5,7,11,13,17,23,29,31,47,97,157,131,401,827}; 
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
For 10 remove 13 and29; for 11 remove only13. Use N=4194304,R=400. The offset bank is computed exactly forward/backward, then each diagonal is compressed through the last nonbinary coordinate, with parity tail determined by the actual raw parity. The scanner fails loudly if its cap is reached nonbinary. This is finite relaxation arithmetic, not a proof of Gilbreath for all primes.
